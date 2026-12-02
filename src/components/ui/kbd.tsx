/** Keyboard ki key dikhane wala chhota dabba, e.g. <Kbd>N</Kbd> */
export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
      {children}
    </kbd>
  );
}