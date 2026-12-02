"use client";

import { useEffect, useRef } from "react";

type Shortcuts = Record<string, () => void>;

const NON_TEXT_INPUTS = ["checkbox", "radio", "button", "submit", "reset"];

/** Kya user abhi kuch type kar raha hai? (to shortcuts band rehne chahiye) */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return true;
  if (target instanceof HTMLInputElement) return !NON_TEXT_INPUTS.includes(target.type);
  return false;
}

/**
 * Poore page ke liye keyboard shortcuts, e.g. { n: openForm, "/": focusSearch }.
 * Ye tab kaam nahi karte jab user input mein type kar raha ho ya koi dialog khula ho.
 */
export function useKeyboardShortcuts(shortcuts: Shortcuts) {
  // Latest shortcuts ko ref mein rakhte hain, taake listener bar bar na lagana/hatana pade
  const latest = useRef(shortcuts);
  useEffect(() => {
    latest.current = shortcuts;
  });

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return; // Ctrl+N waghera browser ka hai
      if (isTypingTarget(event.target)) return;
      if (document.querySelector("dialog[open]")) return;

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const handler = latest.current[key];
      if (!handler) return;

      event.preventDefault(); // "/" search box mein type na ho jaye
      handler();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}