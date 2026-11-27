import { Fragment, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

const VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;

const item: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

/** Single element: fades, lifts and de-blurs into place. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Group: children enter one after another, ~100ms apart. */
export function Stagger({
  children,
  className,
  delay = 0,
  gap = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={item}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type Tag = "h1" | "h2" | "h3" | "p";

/**
 * Splits a heading into words that enter one by one (~70ms apart).
 * Wrap a word in *asterisks* to set it in italic.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.07,
}: {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  const plain = text.replace(/\*/g, "").replace(/ \| /g, " ");
  return (
    <Tag className={className} aria-label={plain}>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
      >
        {words.map((w, i) => {
          if (w === "|") return <br key={i} className="block" />;
          const em = w.startsWith("*") && w.endsWith("*");
          const label = em ? w.slice(1, -1) : w;
          return (
            <Fragment key={i}>
              <motion.span
                className="inline-block will-change-transform"
                variants={item}
                transition={{ duration: 0.75, ease: EASE }}
              >
                {em ? <em className="italic">{label}</em> : label}
              </motion.span>
              {i < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </motion.span>
    </Tag>
  );
}

/** Icon that cross-fades with scale + blur when its meaning changes. */
export function SwapIcon({
  id,
  children,
  className = "size-5",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-grid place-items-center ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={id}
          className="inline-grid place-items-center"
          initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
