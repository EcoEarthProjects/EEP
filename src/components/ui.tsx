import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1240px] px-5 md:px-8", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]",
        dark ? "text-sage" : "text-ink/55",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-ember" />
      {children}
    </p>
  );
}

type Variant = "primary" | "secondary" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-paper shadow-btn hover:bg-forest-2",
  secondary: "bg-white/70 text-ink shadow-ring hover:bg-white hover:shadow-ring-lg",
  light: "bg-paper text-forest shadow-btn-light hover:bg-white",
};

const base =
  "group relative inline-flex h-12 shrink-0 select-none items-center justify-center gap-2 rounded-xl text-[15px] font-medium tracking-[-0.005em] whitespace-nowrap " +
  "transition-[transform,background-color,box-shadow] duration-200 ease-out active:scale-[0.97]";

type CommonProps = {
  variant?: Variant;
  /** Trailing icon. Padding on that side is reduced so the button looks optically centred. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  icon,
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(base, variants[variant], icon ? "pl-5 pr-4" : "px-5", className)}
      {...rest}
    >
      {children}
      {icon}
    </a>
  );
}

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], icon ? "pl-5 pr-4" : "px-5", className)}
      {...rest}
    >
      {children}
      {icon}
    </button>
  );
}
