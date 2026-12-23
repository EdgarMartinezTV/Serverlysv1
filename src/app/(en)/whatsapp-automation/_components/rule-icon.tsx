/** Line icons for the Meta rules band (24-unit box). */
const ICON_PATHS: Record<string, string> = {
  shield: "M12 21s7-3.2 7-9V5.6L12 3 5 5.6V12c0 5.8 7 9 7 9zM9.2 12l2 2 3.6-4",
  id: "M3.5 6h17v12h-17zM7 10.5a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 0 0-3.6 0M6 15.5c.6-1.4 1.6-2 2.8-2s2.2.6 2.8 2M14 10h4M14 13.5h3",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  doc: "M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 16h6",
  check: "M4 12.5 9 17.5 20 6.5",
  stop: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8",
  gauge: "M4 17a8 8 0 1 1 16 0M12 17l4-5M8 17h8",
  star: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z",
  person: "M16 20v-1.5a4 4 0 0 0-8 0V20M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 8.5l1.5 1.5 3-3",
  bot: "M4 8h16v11H4zM12 4v4M9 13h.01M15 13h.01M9.5 16.5h5",
  bag: "M5 8h14l-1 12.5H6zM9 8V6.5a3 3 0 0 1 6 0V8",
  card: "M3 6.5h18v11H3zM3 10h18M7 14.5h4",
  phone: "M7.5 3h9a1.5 1.5 0 0 1 1.5 1.5v15a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3zM11 18h2",
};

export function RuleIcon({ kind, className = "size-5" }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[kind] ?? ICON_PATHS.shield} />
    </svg>
  );
}

