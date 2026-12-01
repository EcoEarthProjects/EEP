/** Clean growth rings — no notch, just precision. */
export function LogoMark({ className = "size-7 sm:size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6">
        <circle cx="16" cy="16" r="13.5" />
        <circle cx="16" cy="16" r="9" />
        <circle cx="16" cy="16" r="4.5" />
      </g>
      <circle cx="16" cy="16" r="1.5" fill="var(--color-ember)" />
    </svg>
  );
}

export function Logo({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap ${
        compact ? "gap-2.5" : "gap-2.5 sm:gap-3"
      } ${light ? "text-paper" : "text-forest"}`}
    >
      <LogoMark className={compact ? "size-6" : "size-7 sm:size-8"} />
      <span
        className={`font-serif font-medium leading-tight tracking-[-0.02em] ${
          compact ? "text-[1.125rem]" : "text-[1.2rem] sm:text-[1.35rem]"
        }`}
      >
        Eco Earth Projects
      </span>
    </span>
  );
}
