import { profile, references } from "@/content/profile";
import Reveal from "./Reveal";
import Em from "./Em";
import Marquee from "./Marquee";
import { Flower, Heart } from "./Shapes";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, tone: "bg-bubble" },
    { label: "Phone", value: profile.phone, href: profile.phoneHref, tone: "bg-butter" },
    { label: "LinkedIn", value: "joanna-geara", href: profile.linkedinHref, tone: "bg-sky", ext: true },
    { label: "Location", value: profile.location, tone: "bg-mint" },
  ];
  return (
    <section id="contact" aria-label="Contact and References" className="relative overflow-hidden bg-ink pb-10 pt-24 text-paper md:pt-32">
      <Flower className="absolute -right-16 top-20 h-56 w-56 animate-spin-slow text-bubble/25" />
      <Heart className="absolute right-[30%] top-40 hidden h-10 w-10 animate-float text-peach md:block" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border-[1.5px] border-paper bg-bubble px-2 font-display text-sm font-bold text-ink">
              10
            </span>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-paper/60">Contact &amp; references</span>
          </div>
          <h2 className="mt-6 font-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.05em]">
            Let&apos;s make <br />
            <Em className="text-bubble">something</Em> great.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-4 rounded-full bg-paper py-3 pl-7 pr-3 font-display text-lg font-bold text-ink transition-transform duration-500 ease-spring hover:-rotate-2 hover:scale-105 md:text-2xl"
          >
            Say hello to Joanna
            <span className="grid h-12 w-12 place-items-center rounded-full bg-bubble transition-transform duration-500 ease-out-quint group-hover:-rotate-45 md:h-14 md:w-14" aria-hidden="true">
              →
            </span>
          </a>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
          {links.map((l, i) => {
            const El = l.href ? "a" : "div";
            return (
              <Reveal key={l.label} delay={i * 0.06}>
                <El
                  {...(l.href ? { href: l.href } : {})}
                  {...(l.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group block rounded-3xl border border-paper/15 p-5 transition-colors duration-300 hover:border-paper/40 hover:bg-paper/5"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
                    <span className={`h-2.5 w-2.5 rounded-full ${l.tone}`} />
                    {l.label}
                  </span>
                  <span className="mt-3 block break-words font-display text-lg font-semibold">
                    {l.value}
                    {l.href && <span className="ml-1 inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>}
                  </span>
                </El>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.22em] text-butter">Professional references</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {references.map((r) => (
              <li key={r.name} className="rounded-3xl bg-paper p-6 text-ink">
                <p className="font-display text-2xl font-extrabold tracking-tight">{r.name}</p>
                <p className="mt-1 font-serif text-lg italic text-cherry">
                  {r.title} · {r.company}
                </p>
                <a href={`mailto:${r.email}`} className="mt-4 inline-block text-sm font-medium underline decoration-bubble decoration-2 underline-offset-4">
                  {r.email}
                </a>
                <p className="mt-2 text-sm text-ink-soft">{r.note}</p>
              </li>
            ))}
            <li className="grid place-items-center rounded-3xl border-2 border-dashed border-paper/25 p-6 text-center text-paper/60">
              Additional references available on request.
            </li>
          </ul>
        </Reveal>
      </div>

      <div className="mt-24 text-ink">
        <Marquee
          tone="bg-butter"
          tilt="rotate-1"
          items={["Open to internships", "Marketing", "Media planning", "Client servicing", "Content creation", "Jbeil, Lebanon"]}
        />
      </div>

      <footer className="relative mx-auto mt-16 flex max-w-7xl flex-col items-start justify-between gap-4 px-5 text-sm text-paper/50 md:flex-row md:items-center md:px-10">
        <p>© 2026 {profile.firstName} {profile.middleName} {profile.lastName}. Made with ✿ in Lebanon.</p>
        <a href="#top" className="rounded-full border border-paper/20 px-4 py-2 transition-colors hover:bg-paper hover:text-ink">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
