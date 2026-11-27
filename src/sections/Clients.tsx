import cleared from "../assets/cleared.jpg";
import { Container, Eyebrow } from "../components/ui";
import { Reveal, SplitText, Stagger, StaggerItem } from "../components/motion";

const CLIENTS = [
  {
    title: "Homeowners",
    body: "Trees that have outgrown a garden, been damaged by weather, or are simply too close to the house.",
  },
  {
    title: "Landowners & estates",
    body: "Selective felling and woodland management, planned around habitat and the long-term health of the land.",
  },
  {
    title: "Developers & builders",
    body: "Clearance ahead of construction, with protected trees fenced and surveys respected from day one.",
  },
  {
    title: "Councils & housing providers",
    body: "Reliable, well-documented works on public and managed land, with a clear record of every decision.",
  },
];

export function Clients() {
  return (
    <section id="clients" className="pb-20 md:pb-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-3xl bg-paper-2">
                <img
                  src={cleared}
                  alt="A tidy cleared plot with the surrounding woodland left standing behind it"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-3xl object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
                A cleared plot. The woodland around it, untouched.
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Who we work with</Eyebrow>
            </Reveal>
            <SplitText
              text="One tree or a whole *plot.*"
              className="mt-5 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.04] tracking-[-0.03em]"
            />
            <Stagger className="dim-siblings mt-10 flex flex-col" gap={0.09}>
              {CLIENTS.map((c) => (
                <StaggerItem key={c.title} className="dim-item py-6 shadow-hairline-top">
                  <h3 className="font-serif text-[1.5rem] leading-[1.15] tracking-[-0.02em]">
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-[15.5px] leading-[1.65] text-ink/68">
                    {c.body}
                  </p>
                </StaggerItem>
              ))}
              <div className="h-px shadow-hairline-top" />
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
