import birch from "../assets/birch.jpg";
import { Container } from "../components/ui";
import { Reveal, SplitText, Stagger, StaggerItem } from "../components/motion";

const SERVICES = [
  {
    title: "Straight felling",
    body: "Where there is room to bring a tree down whole, we plan the drop direction, set the hinge and wedge, and fell it exactly where we intend. Open plots, field edges and woodland.",
    tags: ["Open sites", "Woodland"],
  },
  {
    title: "Sectional dismantling",
    body: "In gardens, beside buildings and under lines, a tree comes down in controlled pieces that are roped and lowered, never dropped. Slow where it needs to be, and precise.",
    tags: ["Tight access", "Rigging"],
  },
  {
    title: "Hazardous & storm-damaged trees",
    body: "Leaning, split, diseased or storm-hit trees are assessed on site first, then removed with the method that best suits the risk, to people, property and whatever is nearby.",
    tags: ["Assessed on site"],
  },
  {
    title: "Plot & site clearance",
    body: "Selective felling ahead of building, access or land management, planned around what is protected on the site and not just what is in the way.",
    tags: ["Developers", "Landowners"],
  },
  {
    title: "Felling beside protected trees",
    body: "Works next to protected trees, hedgerows and habitat, with canopies and root zones safeguarded and nesting wildlife left undisturbed. This is where our care shows most.",
    tags: ["Protected sites", "Habitat"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitText
              text="Tree felling, for every kind of *site.*"
              className="mt-5 font-serif text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-[1.7] text-ink/68 lg:ml-auto">
              One discipline, done thoroughly. The method changes with the site, but the
              standard of care doesn’t.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-3xl bg-paper-2">
                <img
                  src={birch}
                  alt="A chainsaw cutting through a birch log in dappled woodland light"
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-3xl object-cover object-[35%_50%]"
                />
              </div>
            </figure>
          </Reveal>

          <Stagger className="dim-siblings flex flex-col lg:col-span-7" gap={0.09}>
            {SERVICES.map((s, i) => (
              <StaggerItem
                key={s.title}
                className="dim-item grid grid-cols-[2rem_1fr] gap-x-4 py-7 shadow-hairline-top md:grid-cols-[3rem_1fr] md:py-9"
              >
                <span className="pt-2 font-mono text-[11px] tabular-nums tracking-wider text-ink/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-[1.65rem] leading-[1.15] tracking-[-0.02em] md:text-[2rem]">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.7] text-ink/68">
                    {s.body}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Suited to">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md bg-paper-2 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/60"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
            <div className="h-px shadow-hairline-top" />
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
