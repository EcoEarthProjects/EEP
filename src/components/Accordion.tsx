import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { EASE, SwapIcon } from "./motion";
import { cn } from "../utils/cn";

export type AccordionItem = { title: string; body: string };

export function Accordion({
  items,
  dark = false,
  numbered = false,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  dark?: boolean;
  numbered?: boolean;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();

  return (
    <div className="flex flex-col">
      {items.map((it, i) => {
        const isOpen = open === i;
        const panelId = `${uid}-panel-${i}`;
        const btnId = `${uid}-btn-${i}`;
        return (
          <div
            key={it.title}
            className={cn(dark ? "shadow-hairline-top-dark" : "shadow-hairline-top")}
          >
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start gap-4 py-5 text-left md:gap-6 md:py-6"
              >
                {numbered && (
                  <span
                    className={cn(
                      "w-6 shrink-0 pt-[0.55rem] font-mono text-[11px] tabular-nums tracking-wider md:w-8",
                      dark ? "text-sage" : "text-ink/45",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <span
                  className={cn(
                    "flex-1 font-serif text-[1.375rem] leading-[1.25] tracking-[-0.015em] transition-colors duration-200 md:text-[1.6rem]",
                    dark
                      ? "text-paper/90 group-hover:text-paper"
                      : "text-ink/90 group-hover:text-ink",
                  )}
                >
                  {it.title}
                </span>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,box-shadow] duration-200",
                    dark
                      ? "text-paper shadow-dark-ring group-hover:bg-white/10"
                      : "text-ink shadow-ring group-hover:bg-white group-hover:shadow-ring-lg",
                  )}
                >
                  <SwapIcon id={isOpen ? "minus" : "plus"} className="size-[18px]">
                    {isOpen ? (
                      <Minus className="size-[18px]" strokeWidth={1.75} />
                    ) : (
                      <Plus className="size-[18px]" strokeWidth={1.75} />
                    )}
                  </SwapIcon>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: { duration: 0.35, ease: EASE },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      "pb-7 text-[15.5px] leading-[1.7] md:text-base",
                      numbered ? "pl-10 md:pl-14" : "",
                      "max-w-[60ch] pr-14",
                      dark ? "text-paper/70" : "text-ink/68",
                    )}
                  >
                    {it.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <div className={cn(dark ? "shadow-hairline-top-dark" : "shadow-hairline-top", "h-px")} />
    </div>
  );
}
