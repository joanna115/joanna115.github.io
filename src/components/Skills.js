import { professionalSkills, skillStories } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Em from "./Em";

const tone = {
  bubble: "bg-bubble",
  butter: "bg-butter",
  lilac: "bg-lilac",
  mint: "bg-mint",
  peach: "bg-peach",
  blush: "bg-blush",
};
const tilt = ["md:-rotate-1", "md:rotate-1", "", "md:rotate-1", "md:-rotate-1", ""];

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="03"
          tone="butter"
          kicker="Skills list"
          title={<>Skills I&apos;ve <Em className="text-cherry">earned</Em>, not just listed</>}
          intro="Every skill below has a story: where I built it, and how I use it now."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillStories.map((s, i) => (
            <Reveal key={s.skill} delay={(i % 3) * 0.08}>
              <article
                className={`group flex h-full flex-col rounded-[2rem] border-2 border-ink bg-paper p-6 transition-all duration-500 ease-spring hover:rotate-0 hover:shadow-[6px_6px_0_0_var(--color-ink)] ${tilt[i]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight">{s.skill}</h3>
                  <span
                    className={`sticker-sm grid h-10 w-10 shrink-0 place-items-center rounded-full font-serif text-lg italic transition-transform duration-500 group-hover:rotate-[360deg] ${tone[s.color]}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${tone[s.color]}`}>
                  Built at · {s.developed}
                </p>
                <dl className="mt-5 space-y-4 text-[0.95rem] leading-relaxed">
                  <div>
                    <dt className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">How I developed it</dt>
                    <dd className="mt-1">{s.how}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">How I apply it</dt>
                    <dd className="mt-1">{s.applied}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.22em] text-ink-soft">Professional skills</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {professionalSkills.map((s, i) => (
              <li
                key={s}
                className={`sticker-sm cursor-default rounded-full px-5 py-2.5 font-display font-semibold transition-transform duration-300 ease-spring hover:-translate-y-1 ${
                  ["hover:-rotate-3", "hover:rotate-3"][i % 2]
                } ${["bg-blush", "bg-lilac", "bg-mint", "bg-butter", "bg-sky", "bg-peach"][i % 6]}`}
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
