import oak from "../assets/oak-moss.jpg";
import { Accordion } from "../components/Accordion";
import { TreeRings } from "../components/TreeRings";
import { Container, Eyebrow } from "../components/ui";
import { Reveal, SplitText } from "../components/motion";
import { TreeDeciduous } from "lucide-react";

const ITEMS = [
  {
    title: "Protected & veteran trees",
    body: "Before work is planned we check for protection orders, designations and veteran trees on and beside the site. Anything retained is fenced off, and its canopy and root zone are protected for the life of the job.",
  },
  {
    title: "Nesting birds, bats & wildlife",
    body: "Every tree is inspected for nests, roosts and other habitat before it is touched. If we find something, work stops, is re-timed or is re-planned. It is never forced, and nothing is cut on a hope that it will be fine.",
  },
  {
    title: "Ground, roots & surroundings",
    body: "Controlled drop zones, ground protection and careful rigging keep roots, hedgerows, neighbouring trees and structures undisturbed, and the site recovers well after we have gone.",
  },
  {
    title: "A plan you can put in writing",
    body: "A method statement and site plan are agreed before the first cut, and permissions are confirmed up front. You have a clear record of what was done and why, which protects the trees and protects you.",
  },
];

export function Protection() {
  return (
    <section id="protection" className="px-3 py-6 md:px-6 md:py-10">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-forest text-paper md:rounded-[36px]">
        <TreeRings
          seed={23}
          rings={34}
          className="absolute -bottom-[35%] -left-[30%] w-[1000px] text-white/[0.055] md:-bottom-[55%] md:-left-[12%] md:w-[1300px]"
        />

        <Container className="relative py-20 md:py-32">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Reveal>
                <Eyebrow dark>The guarantee</Eyebrow>
              </Reveal>
              <SplitText
                text="Protected trees and wildlife are safe on every site we work."
                className="mt-5 max-w-[18ch] font-serif text-[clamp(2.4rem,5.6vw,4.9rem)] leading-[1.02] tracking-[-0.03em] text-paper"
              />
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <figure className="relative lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-3xl bg-forest-2">
                  <img
                    src={oak}
                    alt="A veteran oak covered in moss on a woodland slope"
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-3xl object-cover"
                  />
                </div>
              </figure>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="mb-8 max-w-[52ch] text-[17px] leading-[1.65] text-paper/70">
                  This is not a line on a brochure. It is how every job is planned, and
                  what we are prepared to stop for. Here is what it covers.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <Accordion items={ITEMS} dark numbered />
              </Reveal>

              <Reveal delay={0.1}>
                <blockquote className="mt-14 flex gap-5">
                  <span className="mt-2 h-14 w-px shrink-0 bg-ember" aria-hidden="true" />
                  <p className="font-serif text-[1.75rem] leading-[1.18] tracking-[-0.02em] text-paper md:text-[2.15rem]">
                    If we can’t do it safely, we won’t do it. <em className="text-sage">That includes saying no.</em>
                  </p>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
