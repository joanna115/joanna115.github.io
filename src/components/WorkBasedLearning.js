import { shadowing } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Accordion from "./Accordion";
import Em from "./Em";
import { Flower, Star } from "./Shapes";

export default function WorkBasedLearning() {
  const facts = [
    { k: "Company", v: shadowing.company },
    { k: "Date", v: shadowing.date },
    { k: "Duration", v: shadowing.duration },
    { k: "Departments", v: shadowing.departments },
    { k: "Shadowed", v: `${shadowing.host}, ${shadowing.hostTitle}` },
  ];
  return (
    <section id="work-based-learning" aria-label="Work-Based Learning" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="05"
          tone="mint"
          kicker="Work-based learning · Job shadowing"
          title={<>A day inside a <Em className="text-cherry">paid media</Em> agency</>}
          intro={`${shadowing.companyNote} I shadowed the founder to see how campaigns are planned, run and measured.`}
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          {/* record card */}
          <Reveal>
            <div className="sticker relative h-full overflow-hidden rounded-[2rem] bg-mint p-7 md:p-9">
              <Flower className="absolute -bottom-10 -right-10 h-40 w-40 animate-spin-slow text-paper/60" />
              <p className="font-display text-xs font-bold uppercase tracking-[0.22em]">Record of job shadowing</p>
              <dl className="relative mt-6 space-y-5">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">{f.k}</dt>
                    <dd className="mt-1 font-display text-lg font-bold leading-snug">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="relative mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">Tools observed</p>
              <ul className="relative mt-3 flex flex-wrap gap-2">
                {shadowing.tools.map((t) => (
                  <li key={t} className="rounded-full bg-paper px-3 py-1.5 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* activity log */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-[2rem] border-2 border-ink bg-paper p-3 md:p-4">
              <div className="grid grid-cols-[2rem_1fr] gap-x-4 px-4 pb-3 pt-4 md:grid-cols-[2rem_1fr_1.2fr]">
                <span aria-hidden="true" />
                <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">Activity observed</p>
                <p className="hidden font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft md:block">What I learned</p>
              </div>
              <ol>
                {shadowing.log.map((row, i) => (
                  <li
                    key={row.activity}
                    className="group grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 rounded-2xl px-4 py-4 transition-colors duration-300 hover:bg-butter md:grid-cols-[2rem_1fr_1.2fr]"
                  >
                    <span className="font-serif text-2xl italic leading-none text-cherry">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-display font-bold leading-snug">{row.activity}</p>
                    <p className="col-start-2 text-ink-soft md:col-start-3">{row.learned}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* informational interview */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold leading-tight tracking-tight">
              The <Em className="text-cherry">informational</Em> interview
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              Questions I asked {shadowing.host}, who studied Finance at LAU and spent 8 years at Publicis Dubai before founding House of Performance.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={shadowing.interview} />
          </Reveal>
        </div>

        {/* supervisor recommendation */}
        <Reveal y={40} className="mt-16">
          <figure className="relative overflow-hidden rounded-[2.5rem] bg-ink px-7 py-14 text-paper md:px-16 md:py-20">
            <Star className="absolute right-10 top-10 h-12 w-12 animate-wiggle text-butter" />
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-bubble/30 blur-3xl" aria-hidden="true" />
            <p className="relative font-display text-xs font-bold uppercase tracking-[0.22em] text-bubble">
              Letter of recommendation · Supervisor comments
            </p>
            <blockquote className="relative mt-8 max-w-4xl font-serif text-[clamp(1.6rem,3.4vw,2.9rem)] leading-[1.18] text-balance">
              “{shadowing.supervisorQuote}”
            </blockquote>
            <figcaption className="relative mt-10 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-butter font-display font-extrabold text-ink" aria-hidden="true">BA</span>
              <span>
                <span className="block font-display text-lg font-bold">{shadowing.host}</span>
                <span className="block text-sm text-paper/70">{shadowing.hostTitle}, House of Performance</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
