"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

interface ToastProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
  /** Kitni der baad khud band ho (milliseconds) */
  duration?: number;
}

export function Toast({ message, actionLabel, onAction, onDismiss, duration = 7000 }: ToastProps) {
  // Latest onDismiss ko ref mein rakhte hain, taake parent ke har re-render par timer dobara shuru na ho
  const dismissRef = useRef(onDismiss);
  useEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    const timer = setTimeout(() => dismissRef.current(), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-border bg-foreground px-4 py-3 text-sm text-background shadow-lg">
      <span className="min-w-0 flex-1 truncate">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
        >
          {actionLabel}
        </button>
      )}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="size-6 shrink-0 text-background hover:bg-background/20 hover:text-background"
      >
        <X className="size-3.5" />
      </Button>
    </div>
  );
}