// Letter-by-letter reveal of the hero name (pure CSS; skipped under reduced motion).
export function TypedName({ text, startDelayMs = 150, stepMs = 55 }: { text: string; startDelayMs?: number; stepMs?: number }) {
  const letters = Array.from(text);
  return (
    <span aria-label={text} className="inline">
      {letters.map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block motion-safe:animate-letter-in"
          style={{ animationDelay: `${startDelayMs + i * stepMs}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
      <span aria-hidden="true" className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-primary motion-safe:animate-caret" />
    </span>
  );
}
