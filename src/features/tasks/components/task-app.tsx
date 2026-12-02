"use client";

import { ClipboardList, Plus, SearchX } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { Toast } from "@/components/ui/toast";
import { todayISO } from "@/lib/date";
import { useKeyboardShortcuts } from "../hooks/use-keyboard-shortcuts";
import { useTasks } from "../hooks/use-tasks";
import { createTask } from "../lib/create-task";
import type { Task, TaskFormValues } from "../lib/schema";
import {
  DEFAULT_FILTERS,
  filterTasks,
  getStats,
  hasActiveFilters,
  sortTasks,
  type SortKey,
  type TaskFilters,
} from "../lib/selectors";
import { StatsBar } from "./stats-bar";
import { TaskFilterBar } from "./task-filters";
import { TaskForm } from "./task-form";
import { TaskList } from "./task-list";

/** Dialog ki teen halat: band, naya task, ya kisi task ki editing */
type DialogState = { mode: "closed" } | { mode: "create" } | { mode: "edit"; task: Task };

interface ToastState {
  id: number;
  message: string;
  onUndo: () => void;
}

export function TaskApp() {
  const { tasks, isHydrated, dispatch } = useTasks();
  const [dialog, setDialog] = useState<DialogState>({ mode: "closed" });
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortKey>("created");
  const [toast, setToast] = useState<ToastState | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcuts({
    n: () => setDialog({ mode: "create" }),
    "/": () => searchRef.current?.focus(),
  });

  // Aaj ki tareekh sirf browser mein pooch'te hain (server par "" rehta hai)
  const today = isHydrated ? todayISO() : "";

  // Pehle filter, phir sort. (Chhoti list hai, isliye useMemo ki zaroorat nahi: pehle naapo, phir optimize karo)
  const visibleTasks = sortTasks(filterTasks(tasks, filters), sort);
  const stats = getStats(tasks, today);
  const filtersActive = hasActiveFilters(filters);

  const closeDialog = () => setDialog({ mode: "closed" });
  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  function showToast(message: string, onUndo: () => void) {
    setToast({ id: Date.now(), message, onUndo });
  }

  function handleSubmit(values: TaskFormValues) {
    if (dialog.mode === "edit") {
      dispatch({ type: "update", id: dialog.task.id, changes: values });
    } else {
      dispatch({ type: "add", task: createTask(values) });
    }
    closeDialog();
  }

  function handleDelete(id: string) {
    const index = tasks.findIndex((t) => t.id === id);
    const task = tasks[index];
    if (!task) return;

    dispatch({ type: "delete", id });
    // Undo: task ko usi jagah wapas rakho jahan se gaya tha
    showToast(`Task deleted: ${task.title}`, () => dispatch({ type: "restore", task, index }));
  }

  function handleClearCompleted() {
    const removed = tasks
      .map((task, index) => ({ task, index }))
      .filter(({ task }) => task.completed);
    if (removed.length === 0) return;

    dispatch({ type: "clearCompleted" });
    showToast(`Cleared ${removed.length} completed task${removed.length === 1 ? "" : "s"}`, () => {
      // Chhote index pehle wapas rakho, taake sab apni purani jagah par aayein
      removed.forEach(({ task, index }) => dispatch({ type: "restore", task, index }));
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Your tasks</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isHydrated ? "Stay on top of what matters." : "Loading…"}
          </p>
        </div>
        <Button onClick={() => setDialog({ mode: "create" })}>
          <Plus className="size-4" /> New task
        </Button>
      </div>

      <div className="mt-8 space-y-6">
        {!isHydrated ? (
          <div className="space-y-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
            <ClipboardList className="size-10 text-muted-foreground" />
            <h2 className="mt-4 font-medium">No tasks yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Add your first task to get started.
            </p>
            <Button className="mt-6" onClick={() => setDialog({ mode: "create" })}>
              <Plus className="size-4" /> New task
            </Button>
          </div>
        ) : (
          <>
            <StatsBar stats={stats} onClearCompleted={handleClearCompleted} />

            <TaskFilterBar
              filters={filters}
              sort={sort}
              showReset={filtersActive}
              searchInputRef={searchRef}
              onFiltersChange={setFilters}
              onSortChange={setSort}
              onReset={resetFilters}
            />

            {/* aria-live: screen reader filter badalne par nayi ginti bata deta hai */}
            <p aria-live="polite" className="text-xs text-muted-foreground">
              Showing {visibleTasks.length} of {tasks.length} tasks
            </p>

            {visibleTasks.length === 0 ? (
              <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-12 text-center">
                <SearchX className="size-8 text-muted-foreground" />
                <h2 className="mt-3 font-medium">No matching tasks</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search or clear your filters.
                </p>
                <Button variant="outline" className="mt-5" onClick={resetFilters}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <TaskList
                tasks={visibleTasks}
                today={today}
                onToggle={(id) => dispatch({ type: "toggle", id })}
                onEdit={(task) => setDialog({ mode: "edit", task })}
                onDelete={handleDelete}
              />
            )}
          </>
        )}
      </div>

      {isHydrated && (
        <p className="mt-10 hidden items-center justify-center gap-2 text-xs text-muted-foreground sm:flex">
          Shortcuts: <Kbd>N</Kbd> new task <span aria-hidden="true">·</span> <Kbd>/</Kbd> search
        </p>
      )}

      <Dialog
        open={dialog.mode !== "closed"}
        onClose={closeDialog}
        title={dialog.mode === "edit" ? "Edit task" : "New task"}
      >
        {/* Dialog band hone par form hat jata hai, is liye har baar taaza form milta hai */}
        {dialog.mode !== "closed" && (
          <TaskForm
            key={dialog.mode === "edit" ? dialog.task.id : "new"}
            task={dialog.mode === "edit" ? dialog.task : undefined}
            onSubmit={handleSubmit}
            onCancel={closeDialog}
          />
        )}
      </Dialog>

      {/* Ye dabba hamesha maujood rehta hai, taake screen reader naya message announce kar sake */}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md"
      >
        {toast && (
          <Toast
            key={toast.id}
            message={toast.message}
            actionLabel="Undo"
            onAction={() => {
              toast.onUndo();
              setToast(null);
            }}
            onDismiss={() => setToast(null)}
          />
        )}
      </div>
    </div>
  );
}