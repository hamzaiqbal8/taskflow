"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form-styles";
import { cn } from "@/lib/utils";
import { CATEGORY_LABELS, PRIORITY_LABELS, SORT_LABELS, STATUS_LABELS } from "../constants";
import { CATEGORIES, PRIORITIES, type Category, type Priority } from "../lib/schema";
import type { SortKey, StatusFilter, TaskFilters } from "../lib/selectors";

const STATUSES: StatusFilter[] = ["all", "active", "completed"];
const SORT_KEYS: SortKey[] = ["created", "due", "priority", "title"];

const selectClass = cn(inputClass, "w-auto py-1.5 text-xs");

interface TaskFilterBarProps {
  filters: TaskFilters;
  sort: SortKey;
  showReset: boolean;
  onFiltersChange: (filters: TaskFilters) => void;
  onSortChange: (sort: SortKey) => void;
  onReset: () => void;
    /** Parent is input ko focus kar sake (shortcut "/" ke liye) */
  searchInputRef?: React.Ref<HTMLInputElement>;
}

export function TaskFilterBar({
  filters,
  sort,
  showReset,
  searchInputRef,
  onFiltersChange,
  onSortChange,
  onReset,
}: TaskFilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          ref={searchInputRef}
          aria-label="Search tasks"
          placeholder="Search tasks…"
          value={filters.query}
          onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
          className={cn(inputClass, "pl-9")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Filter by status"
          className="inline-flex rounded-lg border border-border p-0.5"
        >
          {STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filters.status === status}
              onClick={() => onFiltersChange({ ...filters, status })}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                filters.status === status
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {STATUS_LABELS[status]}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) =>
            onFiltersChange({ ...filters, category: e.target.value as Category | "all" })
          }
          className={selectClass}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) =>
            onFiltersChange({ ...filters, priority: e.target.value as Priority | "all" })
          }
          className={selectClass}
        >
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort tasks"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className={cn(selectClass, "sm:ml-auto")}
        >
          {SORT_KEYS.map((key) => (
            <option key={key} value={key}>
              {SORT_LABELS[key]}
            </option>
          ))}
        </select>

        {showReset && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <X className="size-3.5" /> Clear
          </Button>
        )}
      </div>
    </div>
  );
}