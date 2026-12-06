import logoIconDark from "../assets/logo-icon-dark.png";
import logoIconLight from "../assets/logo-icon-light.png";
import { cn } from "../utils/cn";

/** Site brand emblem extracted from the Eco Earth Projects icon (no embedded text). */
export function LogoMark({
  light = false,
  className = "size-8 sm:size-9",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <img
      src={light ? logoIconLight : logoIconDark}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0 object-contain outline-none", className)}
    />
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
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap",
        compact ? "gap-2.5" : "gap-3 sm:gap-3.5",
        light ? "text-paper" : "text-forest",
      )}
    >
      <LogoMark
        light={light}
        className={compact ? "size-7" : "size-8 sm:size-9"}
      />
      <span
        className={cn(
          "font-serif font-medium leading-tight tracking-[-0.02em]",
          compact ? "text-[1.125rem]" : "text-[1.25rem] sm:text-[1.4rem]",
        )}
      >
        Eco Earth Projects
      </span>
    </span>
  );
}
