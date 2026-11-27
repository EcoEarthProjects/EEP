import { Accordion } from "../components/Accordion";
import { Container } from "../components/ui";
import { Reveal, SplitText } from "../components/motion";
import { SITE } from "../data/site";

const FAQS = [
  {
    title: "Do you fell protected trees?",
    body: "Only where removal has been properly permitted and justified, and always with the right consent in place first. More often our work is beside protected trees, and then our job is to keep them completely safe.",
  },
  {
    title: "What happens if there are nesting birds or bats?",
    body: "Work stops. We check every tree for nests and roosts before cutting, and if we find any, the job is re-timed or re-planned around them. We will always tell you plainly if that affects your schedule.",
  },
  {
    title: "Can you tell me whether my tree is protected?",
    body: "Give us the address when you enquire and we will help you find out what applies before anything is quoted or planned. It is the first thing we check on every site.",
  },
  {
    title: "Can you work where machinery can’t reach?",
    body: "Yes. We choose the method from the access: ground-based felling in open sites, or climbing and sectional dismantling where space is tight or there are buildings, lines or retained trees nearby.",
  },
  {
    title: "What happens to the timber and brash?",
    body: "However you prefer. We can clear it all, or leave logs and brash on site as habitat piles, which is good for wildlife and saves on removal.",
  },
  {
    title: "How do I get a quote?",
    body: "Send us a few details and photos through the form, or call. We will arrange a site visit, look at the trees properly, and follow up with a written quote and plan.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="pb-20 md:pb-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SplitText
                text="Things people ask us first."
                className="mt-5 font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.04] tracking-[-0.03em]"
              />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-[34ch] text-[15.5px] leading-[1.7] text-ink/68">
                  Something else on your mind? Call{" "}
                  <a
                    href={SITE.phoneHref}
                    className="whitespace-nowrap font-medium tabular-nums text-forest underline decoration-forest/25 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-forest"
                  >
                    {SITE.phone}
                  </a>{" "}
                  and we will talk it through.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <Accordion items={FAQS} defaultOpen={0} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
