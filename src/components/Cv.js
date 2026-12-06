import { education, experience, profile, technicalSkills } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Em from "./Em";

const tone = { mint: "bg-mint", butter: "bg-butter", lilac: "bg-lilac", bubble: "bg-bubble" };

export default function Cv() {
  return (
    <section id="cv" aria-label="Curriculum Vitae" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            num="02"
            tone="lilac"
            kicker="Curriculum Vitae"
            title={<>Where I&apos;ve <Em className="text-cherry">learned</Em> &amp; worked</>}
          />
          <Reveal className="mb-12 shrink-0 md:mb-16">
            <a
              href={profile.cvHref}
              download
              className="sticker group inline-flex items-center gap-3 rounded-full bg-butter px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:-rotate-2"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper transition-transform group-hover:translate-y-0.5" aria-hidden="true">↓</span>
              Download full CV (.docx)
            </a>
          </Reveal>
        </div>

        {/* Experience */}
        <h3 className="mb-6 font-display text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">Work experience</h3>
        <div className="grid gap-6 lg:grid-cols-2">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-[2rem] border-2 border-ink bg-paper p-7 transition-all duration-500 ease-out-quint hover:shadow-[8px_8px_0_0_var(--color-ink)] md:p-9">
                <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full ${tone[job.color]} transition-transform duration-700 ease-out-quint group-hover:scale-[1.6]`} aria-hidden="true" />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-paper">{job.dates}</span>
                    {job.current && (
                      <span className="sticker-sm rounded-full bg-mint px-3 py-1 text-xs font-bold">Current</span>
                    )}
                  </div>
                  <h4 className="mt-6 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{job.role}</h4>
                  <p className="mt-1 font-serif text-2xl italic text-cherry">{job.company}</p>
                  <ul className="mt-6 space-y-3">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bubble" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Education */}
        <h3 className="mb-6 mt-16 font-display text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">Education</h3>
        <ol className="relative border-l-2 border-dashed border-ink/25 pl-8 md:pl-12">
          {education.map((ed, i) => (
            <Reveal as="li" key={ed.degree} delay={i * 0.1} className="relative pb-10 last:pb-0">
              <span
                className={`sticker-sm absolute -left-[2.6rem] top-1 h-5 w-5 rounded-full md:-left-[3.6rem] ${i === 0 ? "bg-bubble" : "bg-lilac"}`}
                aria-hidden="true"
              />
              <div className="grid gap-2 md:grid-cols-[1fr_auto] md:items-baseline md:gap-8">
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight md:text-3xl">{ed.degree}</p>
                  <p className="mt-1 text-lg text-ink-soft">
                    {ed.school} · {ed.place}
                  </p>
                  {ed.note && <p className="mt-2 font-serif text-xl italic">{ed.note}</p>}
                </div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-cherry">{ed.dates}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Toolbox strip */}
        <Reveal className="mt-16 rounded-[2rem] bg-ink p-7 text-paper md:p-9">
          <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-butter">Technical toolbox</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {technicalSkills.map((s) => (
              <li key={s} className="rounded-full border border-paper/20 px-4 py-2 text-sm transition-colors hover:bg-paper hover:text-ink">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
