import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImg from "../assets/hero.jpg";
import { TreeRings } from "../components/TreeRings";
import { Container, ButtonLink } from "../components/ui";
import { EASE, SplitText, Stagger, StaggerItem } from "../components/motion";

const FACTS = [
  { k: "Specialism", v: "Tree felling: straight, sectional and hazard removal." },
  { k: "Guarantee", v: "Protected trees and wildlife kept safe, on every site." },
  { k: "Experience", v: "Many years in the field, on sites large and small." },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
      <TreeRings
        seed={11}
        className="absolute -right-[55%] -top-[8%] w-[900px] text-ink/[0.075] md:-right-[16%] md:-top-[26%] md:w-[1280px]"
      />

      <Container className="relative">
        <SplitText
          as="h1"
          text="Trees down safely. | Everything else *left* *standing.*"
          delay={0.1}
          className="mt-6 font-serif text-[clamp(2.7rem,6.1vw,6rem)] leading-[0.98] tracking-[-0.035em] text-ink"
        />

        <Stagger delay={0.55} className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <StaggerItem className="lg:col-span-6">
            <p className="max-w-[50ch] text-[17px] leading-[1.65] text-ink/70 md:text-lg">
              Eco Earth Projects is a specialist tree felling company with many years of
              hands-on experience. We guarantee the safety of protected trees and wildlife
              on every site we work.
            </p>
          </StaggerItem>
          <StaggerItem className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
            <ButtonLink
              href="#contact"
              icon={
                <ArrowUpRight
                  className="size-[18px] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                  strokeWidth={1.75}
                />
              }
            >
              Request a site visit
            </ButtonLink>
            <ButtonLink
              href="#protection"
              variant="secondary"
              icon={
                <ArrowDown
                  className="size-[18px] transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                />
              }
            >
              How we protect a site
            </ButtonLink>
          </StaggerItem>
        </Stagger>

        {/* Image: outer radius 28 = card inset 12 + card radius 16 */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          className="relative mt-14 aspect-[4/5] overflow-hidden rounded-[28px] bg-forest-2 sm:aspect-[16/9] lg:aspect-[2/1]"
        >
          <motion.img
            src={heroImg}
            alt="A climbing arborist sectioning a trunk with a chainsaw, sawdust filling the air"
            style={{ y }}
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.7 }}
            className="absolute inset-x-0 -top-[9%] h-[118%] w-full rounded-[28px] object-cover object-[27%_50%] sm:object-[55%_50%]"
            fetchPriority="high"
          />
        </motion.div>

        <Stagger className="mt-10 grid gap-x-8 gap-y-7 md:grid-cols-3" gap={0.1}>
          {FACTS.map((f) => (
            <StaggerItem key={f.k} className="pt-5 shadow-hairline-top">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                {f.k}
              </p>
              <p className="mt-2 max-w-[34ch] text-[15.5px] leading-snug text-ink/85">{f.v}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
