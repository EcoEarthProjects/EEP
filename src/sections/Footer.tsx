import { Logo } from "../components/Logo";
import { TreeRings } from "../components/TreeRings";
import { Container } from "../components/ui";
import { NAV, SITE } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="p-3 md:p-6">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-forest text-paper md:rounded-[36px]">
        <TreeRings
          seed={5}
          rings={32}
          className="absolute -right-[40%] -top-[60%] w-[900px] text-white/[0.05] md:-right-[10%] md:-top-[90%] md:w-[1200px]"
        />
        <Container className="relative pb-8 pt-16 md:pt-24">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="max-w-[14ch] font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.03] tracking-[-0.03em]">
                Trees down safely. Everything else <em className="text-sage">left standing.</em>
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[0.8fr_1.5fr_1.1fr] lg:col-span-7 lg:pl-10"
            >
              <div>
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-sage">
                  Explore
                </h4>
                <ul className="mt-4 flex flex-col">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <a
                        href={n.href}
                        className="inline-flex h-10 items-center text-[15.5px] text-paper/75 transition-colors duration-200 hover:text-paper"
                      >
                        {n.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-sage">
                  Contact
                </h4>
                <ul className="mt-4 flex flex-col">
                  <li>
                    <a
                      href={SITE.phoneHref}
                      className="inline-flex h-10 items-center text-[15.5px] tabular-nums text-paper/75 transition-colors duration-200 hover:text-paper"
                    >
                      {SITE.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="inline-flex min-h-10 items-center break-words text-[15.5px] text-paper/75 transition-colors duration-200 hover:text-paper"
                    >
                      {SITE.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="inline-flex h-10 items-center text-[15.5px] text-paper/75 transition-colors duration-200 hover:text-paper"
                    >
                      Request a site visit
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-sage">
                  The promise
                </h4>
                <p className="mt-4 max-w-[26ch] text-[15.5px] leading-[1.6] text-paper/75">
                  Protected trees and wildlife kept safe, on every site.
                </p>
              </div>
            </nav>
          </div>

          <div className="mt-20 flex flex-col gap-6 pt-6 shadow-hairline-top-dark sm:flex-row sm:items-center sm:justify-between">
            <a href="#top" aria-label="Back to top">
              <Logo light />
            </a>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">
              <span className="tabular-nums">© {year}</span> {SITE.name}. All rights reserved.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
