import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { SwapIcon, EASE } from "./motion";
import { NAV, SITE } from "../data/site";
import { cn } from "../utils/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = NAV.map((n) => n.href.replace(/^#/, ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Thin top rail from which the docked tab hangs */}
      <div className="pointer-events-auto h-1 w-full bg-black" />

      <div className="mx-auto flex justify-center px-3 sm:px-5">
        <div className="pointer-events-auto relative w-full max-w-[920px] rounded-b-[20px] bg-black text-paper shadow-[0_14px_32px_-12px_rgb(0_0_0/0.42)]">
          <div className="flex h-14 items-center justify-between gap-4 px-5 pb-1 md:grid md:h-14 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:px-7">
            {/* Zone 1: Brand */}
            <a
              href="#top"
              onClick={() => {
                setActive("");
                setOpen(false);
              }}
              aria-label="Eco Earth Projects — home"
              className="shrink-0 justify-self-start whitespace-nowrap rounded-md py-1 transition-opacity duration-200 hover:opacity-80"
            >
              <Logo light compact />
            </a>

            {/* Zone 2: Navigation links — mathematically centered */}
            <nav
              aria-label="Primary"
              className="hidden items-center justify-center gap-6 justify-self-center md:flex lg:gap-7"
            >
              {NAV.map((n) => {
                const isActive = active === n.href;
                return (
                  <a
                    key={n.href}
                    href={n.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative inline-flex h-9 shrink-0 items-center whitespace-nowrap text-[14px] font-normal tracking-[-0.005em] transition-colors duration-200",
                      isActive ? "text-paper" : "text-paper/70 hover:text-paper",
                    )}
                  >
                    {n.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-[4px] h-[1.5px] origin-left rounded-full bg-paper/80 transition-transform duration-200 ease-out",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Primary action + Mobile toggle */}
            <div className="flex shrink-0 items-center justify-self-end gap-2">
              <a
                href="#contact"
                className="group hidden h-9 shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-paper pl-3.5 pr-3 text-[13.5px] font-medium tracking-[-0.005em] text-ink transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97] md:inline-flex"
              >
                <span>Request a visit</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                  strokeWidth={1.85}
                />
              </a>

              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                onClick={() => setOpen((v) => !v)}
                className="grid size-11 -mr-2 place-items-center rounded-xl text-paper/85 transition-[transform,background-color,color] duration-200 hover:bg-white/10 hover:text-paper active:scale-[0.95] md:hidden"
              >
                <SwapIcon id={open ? "x" : "menu"}>
                  {open ? (
                    <X className="size-5" strokeWidth={1.75} />
                  ) : (
                    <Menu className="size-5" strokeWidth={1.75} />
                  )}
                </SwapIcon>
              </button>
            </div>
          </div>

          {/* Mobile dropdown panel */}
          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE } }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.14, ease: "easeOut" } }}
                className="border-t border-white/10 px-5 pb-5 pt-2 md:hidden"
              >
                <nav aria-label="Mobile" className="flex flex-col">
                  {NAV.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center justify-between border-b border-white/10 font-serif text-[1.25rem] tracking-[-0.01em] text-paper/85 transition-colors duration-150 hover:text-paper"
                    >
                      <span>{n.label}</span>
                      <ArrowUpRight className="size-4 text-paper/40" strokeWidth={1.6} />
                    </a>
                  ))}
                  <div className="mt-4 grid gap-2.5">
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-paper px-5 text-[14.5px] font-medium text-ink transition-[transform,background-color] duration-200 hover:bg-white active:scale-[0.98]"
                    >
                      <span>Request a visit</span>
                      <ArrowUpRight className="size-4" strokeWidth={1.85} />
                    </a>
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white/10 px-5 text-[14.5px] font-medium tabular-nums text-paper transition-[transform,background-color] duration-200 hover:bg-white/15 active:scale-[0.98]"
                    >
                      <Phone className="size-4" strokeWidth={1.75} />
                      <span>Call {SITE.phone}</span>
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
