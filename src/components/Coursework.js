import { enl231 } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Gallery from "./Gallery";
import Bar from "./Bar";
import Em from "./Em";
import { Star } from "./Shapes";

const barTones = ["bg-bubble", "bg-lilac", "bg-mint", "bg-butter", "bg-peach"];

export default function Coursework() {
  const { observation: obs, bigFive, learningStyle: ls } = enl231;
  return (
    <section id="coursework" aria-label="ENL 231 Sample Coursework" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="07"
          tone="lilac"
          kicker="Coursework"
          title={<>{enl231.course} · Sample <Em className="text-cherry">Coursework</Em></>}
        />

        {/* course reflection */}
        <Reveal>
          <div className="grid gap-8 rounded-[2rem] bg-lilac/50 p-7 md:grid-cols-[1.5fr_1fr] md:p-10">
            <blockquote className="font-serif text-[clamp(1.4rem,2.5vw,2rem)] italic leading-snug text-pretty">
              “{enl231.intro}”
            </blockquote>
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Also built in ENL 231</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {enl231.builtHere.map((b) => (
                  <li key={b.href}>
                    <a
                      href={b.href}
                      className="sticker-sm inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-sm font-semibold transition-transform duration-300 ease-spring hover:-rotate-2 hover:bg-butter"
                    >
                      {b.label} <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Assignment 2.16 */}
        <Reveal className="mt-8">
          <article className="relative grid gap-10 overflow-hidden rounded-[2rem] border-2 border-ink bg-paper p-7 md:p-10 lg:grid-cols-[1.4fr_1fr]">
            <div
              className="sticker absolute right-4 top-4 z-10 grid h-20 w-20 rotate-12 md:h-24 md:w-24 place-items-center rounded-full bg-butter text-center md:right-8 md:top-8"
              aria-label={`Grade: ${obs.grade} out of 100, Excellent`}
            >
              <span>
                <span className="block font-display text-2xl font-extrabold leading-none md:text-3xl">{obs.grade}</span>
                <span className="block font-serif text-sm italic">Excellent ☺</span>
              </span>
            </div>
            <div>
              <p className="pr-20 font-display text-xs font-bold uppercase tracking-[0.2em] text-cherry md:pr-0">{obs.assignment}</p>
              <h3 className="mt-8 max-w-md font-display md:mt-2 md:pr-24 text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.05] tracking-tight">
                {obs.title}
              </h3>
              <p className="mt-3 text-ink-soft">
                {obs.place} · {obs.date}
                <br />
                {obs.team}
              </p>
              <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                {obs.facts.map((f, i) => (
                  <div key={f.k} className={`rounded-2xl p-4 ${["bg-mint", "bg-blush", "bg-sky"][i]}`}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">{f.k}</dt>
                    <dd className="mt-1 font-display text-lg font-bold leading-tight">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">From our report</p>
              <ul className="mt-3 space-y-4">
                {obs.quotes.map((t) => (
                  <li key={t.q} className="flex gap-3 leading-relaxed">
                    <Star className="mt-1 h-4 w-4 shrink-0 text-cherry" />
                    <span>
                      <span className="font-semibold">{t.q}: </span>“{t.a}”
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Skills observed</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {obs.skills.map((s) => (
                  <li key={s} className="rounded-full border border-ink/15 px-3 py-1.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-auto w-full max-w-xs self-center px-4 pb-2 pt-6 lg:pt-16">
              <Gallery images={obs.pages} variant="fan" label="Read the report" />
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Big Five */}
          <Reveal>
            <article className="rounded-[2rem] bg-ink p-7 text-paper md:p-10 lg:sticky lg:top-28">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-butter">Self-assessment</p>
              <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold tracking-tight">{bigFive.title}</h3>
              <ul className="mt-8 space-y-5">
                {bigFive.traits.map((t, i) => (
                  <li key={t.name}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-4">
                      <span className="font-display text-lg font-bold">
                        {t.name}
                        {t.top && (
                          <span className="ml-2 rounded-full bg-bubble px-2 py-0.5 align-middle text-[0.65rem] font-bold uppercase tracking-wider text-ink">
                            Highest
                          </span>
                        )}
                      </span>
                      <span className="font-display text-2xl font-extrabold tabular-nums">{t.score}</span>
                    </div>
                    <Bar pct={Math.round((t.score / bigFive.max) * 100)} delay={i * 0.08} className={barTones[i]} />
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-xs text-paper/50">
                Scale 0–{bigFive.max} · Source: {bigFive.source}
              </p>
            </article>
          </Reveal>

          {/* Learning style */}
          <Reveal delay={0.1}>
            <article className="rounded-[2rem] border-2 border-ink bg-mint/60 p-7 md:p-10">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Learning style</p>
              <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold tracking-tight">
                I am a <Em className="text-cherry">Kinesthetic</Em> Learner
              </h3>
              <p className="mt-3 font-serif text-xl italic">“{ls.quote}”</p>
              <div className="mx-auto mt-6 max-w-sm rotate-[-1.5deg]">
                <Gallery images={[{ src: ls.image, alt: ls.alt }]} variant="single" label="Enlarge learning style poster" />
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {ls.skills.map((s) => (
                  <li key={s} className="rounded-full bg-paper px-3 py-1.5 text-sm font-medium">
                    {s}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 space-y-2">
                {ls.notes.map((n) => (
                  <li key={n} className="flex gap-3 leading-relaxed">
                    <span className="text-cherry" aria-hidden="true">✿</span>
                    {n}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
