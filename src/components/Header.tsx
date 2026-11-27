import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { SwapIcon, EASE } from "./motion";
import { NAV, SITE } from "../data/site";

/**
 * Docked, top-anchored capsule navigation bar.
 * Asymmetrical tab-style container: sharp top corners, heavy bottom rounding.
 * Pure black fill, zero transparency — high-contrast editorial minimalism.
 */
export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Black capsule tab — docked to viewport top */}
      <div className="mx-auto max-w-[1240px] px-4 md:px-6">
        <div className="relative rounded-b-[24px] bg-black">
          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="flex items-center justify-between h-16 md:h-18"
          >
            <a
              href="#top"
              aria-label="Eco Earth Projects — home"
              className="flex-shrink-0 transition-opacity duration-200 hover:opacity-70"
            >
              <Logo light />
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="relative h-10 px-4 text-[14.5px] font-medium text-paper/70 transition-colors duration-200 hover:text-paper after:absolute after:bottom-[10px] after:left-1/2 after:w-0 after:h-[2px] after:bg-ember after:transition-all after:duration-300 hover:after:w-full hover:after:left-0"
                >
                  {n.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <a
                href={SITE.phoneHref}
                className="hidden items-center gap-2 px-3 font-mono text-[13px] tabular-nums text-paper/60 transition-colors duration-200 hover:text-paper lg:inline-flex"
              >
                <Phone className="size-3.5" strokeWidth={1.75} />
                {SITE.phone}
              </a>
              <a
                href="#contact"
                className="group inline-flex h-10 items-center gap-1.5 rounded-lg bg-ember px-4 text-[14.5px] font-medium text-paper transition-[transform,background-color] duration-200 hover:bg-ember/90 active:scale-[0.97]"
              >
                Request a visit
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px"
                  strokeWidth={1.75}
                />
              </a>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="grid size-10 place-items-center rounded-lg text-paper transition-[transform,background-color] duration-200 hover:bg-white/10 active:scale-[0.94] md:hidden"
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
          </nav>

          {/* Mobile drawer — slides down from capsule */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto", transition: { duration: 0.28, ease: EASE } }}
                exit={{ opacity: 0, height: 0, transition: { duration: 0.15, ease: "easeOut" } }}
                className="overflow-hidden bg-black border-t border-white/10 md:hidden"
              >
                <nav aria-label="Mobile" className="px-4 py-4 space-y-1">
                  {NAV.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 px-2 font-serif text-lg tracking-tight text-paper/80 transition-colors hover:text-paper"
                    >
                      {n.label}
                    </a>
                  ))}
                  <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/10 text-[15px] font-medium text-paper"
                    >
                      <Phone className="size-4" strokeWidth={1.75} />
                      Call
                    </a>
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center justify-center py-3 px-4 rounded-lg bg-ember text-[15px] font-medium text-paper"
                    >
                      Request a visit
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
