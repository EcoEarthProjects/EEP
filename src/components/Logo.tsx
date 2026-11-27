import { useId } from "react";

/** Clean growth rings — no notch, just precision. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  const id = useId();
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

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 ${light ? "text-paper" : "text-forest"}`}
    >
      <LogoMark />
      <span className="font-serif text-[1.4rem] font-medium tracking-[-0.02em] leading-tight">
        Eco Earth Projects
      </span>
    </span>
  );
}
