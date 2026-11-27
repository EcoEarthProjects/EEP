import { ArrowDown } from "lucide-react";
import { Container } from "../components/ui";
import { Reveal, SplitText } from "../components/motion";

export function Statement() {
  return (
    <section id="about" className="py-20 md:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3" />

          <div className="lg:col-span-9">
            <SplitText
              as="p"
              stagger={0.045}
              text="We only take down what has to come down, and we do it in a way that keeps the trees beside it, the ground beneath it and everything living in it *safe.*"
              className="font-serif text-[clamp(1.85rem,3.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em] text-ink"
            />

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <Reveal delay={0.1}>
                <p className="max-w-[44ch] text-base leading-[1.7] text-ink/68">
                  Felling is the work we do, and we have spent many years getting it right.
                  We would rather do one thing properly than a dozen things adequately.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <a
                  href="#protection"
                  className="group mt-5 inline-flex h-10 items-center gap-2 rounded-lg text-[15px] font-medium text-forest underline decoration-forest/25 decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-forest"
                >
                  See what the guarantee covers
                  <ArrowDown
                    className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
