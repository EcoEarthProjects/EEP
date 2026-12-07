import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { Button, ButtonLink, Container, Eyebrow } from "../components/ui";
import { EASE, Reveal, SplitText } from "../components/motion";
import { SITE } from "../data/site";
import { cn } from "../utils/cn";

type Protected = "yes" | "no" | "unsure";

const OPTIONS: { value: Protected; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

const DETAILS = [
  { icon: Phone, k: "Call", v: SITE.phone, href: SITE.phoneHref, mono: true },
  { icon: Mail, k: "Email", v: SITE.email, href: `mailto:${SITE.email}`, mono: false },
  {
    icon: MapPin,
    k: "Where we work",
    v: "The South Coast",
    href: undefined,
    mono: false,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [gmailUrl, setGmailUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [prot, setProt] = useState<Protected>("unsure");
  const [draft, setDraft] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    details: "",
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const phone = get("phone");
    const email = get("email");
    const address = get("address");
    const details = get("details");

    setDraft({ name, phone, email, address, details });

    if (!phone && !email) {
      setError("Add a phone number or an email so we can get back to you.");
      return;
    }
    setError(null);

    const label = OPTIONS.find((o) => o.value === prot)?.label;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone || "-"}`,
      `Email: ${email || "-"}`,
      `Site address / postcode: ${address || "-"}`,
      `Protected trees or wildlife on or near the site: ${label}`,
      "",
      details,
    ].join("\n");

    const subject = `Site visit request from ${name}`;
    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      SITE.email,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const link = document.createElement("a");
    link.href = composeUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setGmailUrl(composeUrl);
    setSent(true);
  }

  return (
    <section id="contact" className="px-3 pb-3 md:px-6">
      <div className="rounded-[28px] bg-paper-2 py-20 md:rounded-[36px] md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Get in touch</Eyebrow>
              </Reveal>
              <SplitText
                text="Tell us about the *tree.*"
                className="mt-5 font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.02] tracking-[-0.03em]"
              />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-[40ch] text-[17px] leading-[1.65] text-ink/70">
                  A few details is all we need to start. We will arrange a visit, look at
                  the trees properly, and send a written quote.
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <dl className="mt-10 flex flex-col">
                  {DETAILS.map((d) => {
                    const Icon = d.icon;
                    const inner = (
                      <>
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-forest shadow-ring">
                          <Icon className="size-[18px]" strokeWidth={1.6} />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink/50">
                            {d.k}
                          </dt>
                          <dd
                            className={cn(
                              "text-[16px] leading-snug text-ink",
                              d.mono && "tabular-nums",
                              d.href && "break-words font-medium",
                            )}
                          >
                            {d.v}
                          </dd>
                        </span>
                      </>
                    );
                    return d.href ? (
                      <a
                        key={d.k}
                        href={d.href}
                        className="-mx-2 flex items-center gap-4 rounded-xl p-2 transition-colors duration-200 hover:bg-ink/[0.04]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div key={d.k} className="-mx-2 flex items-center gap-4 p-2">
                        {inner}
                      </div>
                    );
                  })}
                </dl>
              </Reveal>
            </div>

            {/* tray: outer radius 28 = inner radius 20 + padding 8 */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[28px] bg-paper p-2 shadow-ring">
                <div className="rounded-[20px] bg-white/55 p-5 shadow-ring sm:p-8">
                  <AnimatePresence mode="wait" initial={false}>
                    {!sent ? (
                      <motion.form
                        key="form"
                        onSubmit={onSubmit}
                        noValidate={false}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } }}
                        exit={{ opacity: 0, y: -8, transition: { duration: 0.16, ease: "easeOut" } }}
                        className="grid gap-5"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="Your name" htmlFor="name">
                            <input
                              id="name"
                              name="name"
                              required
                              autoComplete="name"
                              defaultValue={draft.name}
                              className="field"
                              placeholder="Full name"
                            />
                          </Field>
                          <Field label="Phone" htmlFor="phone">
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              inputMode="tel"
                              defaultValue={draft.phone}
                              className="field tabular-nums"
                              placeholder="Best number to reach you"
                            />
                          </Field>
                        </div>

                        <Field label="Email" htmlFor="email">
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            defaultValue={draft.email}
                            className="field"
                            placeholder="you@example.com"
                          />
                        </Field>

                        <Field label="Site address or postcode" htmlFor="address">
                          <input
                            id="address"
                            name="address"
                            autoComplete="street-address"
                            defaultValue={draft.address}
                            className="field"
                            placeholder="Where are the trees?"
                          />
                        </Field>

                        <fieldset className="grid gap-2">
                          <legend className="mb-2 text-[13.5px] font-medium text-ink/80">
                            Are there protected trees or wildlife on or near the site?
                          </legend>
                          <div
                            role="radiogroup"
                            className="grid grid-cols-3 gap-1 rounded-xl bg-paper-2 p-1 shadow-[inset_0_0_0_1px_rgb(20_26_21/0.06)]"
                          >
                            {OPTIONS.map((o) => {
                              const active = prot === o.value;
                              return (
                                <button
                                  key={o.value}
                                  type="button"
                                  role="radio"
                                  aria-checked={active}
                                  onClick={() => setProt(o.value)}
                                  className={cn(
                                    "relative h-11 rounded-lg text-[14.5px] font-medium transition-colors duration-200",
                                    active ? "text-paper" : "text-ink/65 hover:text-ink",
                                  )}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="prot-pill"
                                      className="absolute inset-0 rounded-lg bg-forest shadow-btn"
                                      transition={{ type: "spring", duration: 0.35, bounce: 0.12 }}
                                    />
                                  )}
                                  <span className="relative">{o.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>

                        <Field label="About the job" htmlFor="details">
                          <textarea
                            id="details"
                            name="details"
                            rows={4}
                            defaultValue={draft.details}
                            className="field resize-y"
                            placeholder="How many trees, roughly how tall, what is nearby, and anything we should know."
                          />
                        </Field>

                        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                          <AnimatePresence initial={false}>
                            {error && (
                              <motion.p
                                role="alert"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } }}
                                exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                                className="order-2 max-w-[34ch] text-[13.5px] leading-snug text-ember sm:order-1"
                              >
                                {error}
                              </motion.p>
                            )}
                          </AnimatePresence>
                          <Button
                            type="submit"
                            className="order-1 w-full sm:order-2 sm:ml-auto sm:w-auto"
                            icon={
                              <ArrowUpRight
                                className="size-[18px] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                                strokeWidth={1.75}
                              />
                            }
                          >
                            Request a site visit
                          </Button>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="sent"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
                        exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
                        className="flex min-h-[26rem] flex-col items-start justify-center gap-5"
                        role="status"
                      >
                        <motion.span
                          initial={{ scale: 0.4, opacity: 0, filter: "blur(4px)" }}
                          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                          transition={{ type: "spring", duration: 0.45, bounce: 0.2, delay: 0.1 }}
                          className="grid size-12 place-items-center rounded-xl bg-forest text-paper shadow-btn"
                        >
                          <Check className="size-6" strokeWidth={1.75} />
                        </motion.span>
                        <h3 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.02em]">
                          Your message is ready in Gmail.
                        </h3>
                        <p className="max-w-[44ch] text-base leading-[1.7] text-ink/70">
                          We have opened Gmail with everything filled in—just review and press
                          Send. If Gmail didn&apos;t open automatically, click below, email us at{" "}
                          <a
                            className="font-medium text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest"
                            href={`mailto:${SITE.email}`}
                          >
                            {SITE.email}
                          </a>{" "}
                          or call{" "}
                          <a
                            className="whitespace-nowrap font-medium tabular-nums text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest"
                            href={SITE.phoneHref}
                          >
                            {SITE.phone}
                          </a>
                          .
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <ButtonLink
                            href={gmailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            icon={
                              <ArrowUpRight
                                className="size-[18px] transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
                                strokeWidth={1.75}
                              />
                            }
                          >
                            Open in Gmail
                          </ButtonLink>
                          <Button variant="secondary" onClick={() => setSent(false)}>
                            Edit details
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="text-[13.5px] font-medium text-ink/80">
        {label}
      </label>
      {children}
    </div>
  );
}
