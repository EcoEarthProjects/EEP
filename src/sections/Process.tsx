import oakWide from "../assets/oak-wide.jpg";
import { Container } from "../components/ui";
import { Reveal, SplitText, Stagger, StaggerItem } from "../components/motion";

const STEPS = [
  {
    title: "Site visit & survey",
    body: "We walk the site with you, assess every tree, and note access, hazards and what is growing nearby.",
  },
  {
    title: "Protection check",
    body: "Protected status, nesting and roosting, root zones. We find out what must be safeguarded first.",
  },
  {
    title: "Written plan",
    body: "Method, drop zones and timing, agreed with you in writing. Permissions confirmed before we start.",
  },
  {
    title: "The felling",
    body: "A trained crew works to the plan, with retained trees fenced and the site controlled throughout.",
  },
  {
    title: "Clear & leave",
    body: "Timber and brash cleared or left as habitat logs, as you prefer. Ground tidied, and the site handed back.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SplitText
              text="Survey first. *Cut* second."
              className="mt-5 font-serif text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-[40ch] text-base leading-[1.7] text-ink/68 lg:ml-auto">
              Five steps, the same on every site, whether it is one tree in a back garden
              or a whole plot.
            </p>
          </Reveal>
        </div>

        <Stagger
          className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-5"
          gap={0.1}
        >
          {STEPS.map((s, i) => (
            <StaggerItem key={s.title} className="relative pt-9">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[5px] h-px bg-ink/[0.14]"
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 size-[11px] rounded-full bg-forest shadow-[0_0_0_4px_var(--color-paper)]"
              />
              <p className="font-mono text-[11px] tabular-nums tracking-[0.16em] text-ink/45">
                STEP {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-[1.55rem] leading-[1.12] tracking-[-0.02em]">
                {s.title}
              </h3>
              <p className="mt-3 max-w-[32ch] text-[15px] leading-[1.65] text-ink/68">
                {s.body}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 lg:mt-24">
          <figure className="relative overflow-hidden rounded-[28px] bg-forest-2">
            <img
              src={oakWide}
              alt="A broad old oak with spreading limbs standing in open parkland"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[28px] object-cover sm:aspect-[16/8] lg:aspect-[21/8]"
            />
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
