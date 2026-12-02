import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TaskStats } from "../lib/selectors";

interface StatsBarProps {
  stats: TaskStats;
  onClearCompleted: () => void;
}

export function StatsBar({ stats, onClearCompleted }: StatsBarProps) {
  return (
    <section aria-label="Progress" className="rounded-xl border border-border p-4">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{stats.percent}% complete</span>
        <span className="text-muted-foreground">
          {stats.completed} of {stats.total} done
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={stats.percent}
        className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${stats.percent}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          <li>
            Active: <span className="font-medium text-foreground">{stats.active}</span>
          </li>
          <li>
            Done: <span className="font-medium text-foreground">{stats.completed}</span>
          </li>
          <li className={cn(stats.overdue > 0 && "text-red-600 dark:text-red-400")}>
            Overdue: <span className="font-medium">{stats.overdue}</span>
          </li>
        </ul>

        {stats.completed > 0 && (
          <Button variant="ghost" size="sm" onClick={onClearCompleted}>
            Clear completed ({stats.completed})
          </Button>
        )}
      </div>
    </section>
  );
}