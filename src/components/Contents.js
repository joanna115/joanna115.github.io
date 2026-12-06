import { sections } from "@/content/profile";
import Reveal from "./Reveal";
import Em from "./Em";

const tones = ["bg-blush", "bg-lilac", "bg-butter", "bg-mint", "bg-peach", "bg-sky", "bg-blush", "bg-lilac", "bg-butter", "bg-mint"];
const tilts = ["hover:-rotate-2", "hover:rotate-2", "hover:-rotate-1", "hover:rotate-1"];

export default function Contents() {
  return (
    <section id="contents" aria-labelledby="contents-title" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="contents-title" className="font-display text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            What&apos;s <Em className="text-cherry">inside</Em>
          </h2>
          <p className="max-w-sm text-ink-soft">
            Ten chapters, in order. Jump straight to any section, or open the contents menu at any time from the top bar.
          </p>
        </Reveal>
        <ol className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {sections.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.04}>
              <a
                href={`#${s.id}`}
                className={`group relative flex h-full min-h-36 flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink p-4 md:min-h-40 md:p-5 transition-all duration-500 ease-out-quint hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-ink)] ${tones[i]} ${tilts[i % 4]}`}
              >
                <span className="font-serif text-4xl italic leading-none">{s.num}</span>
                <span className="mt-6 flex items-end justify-between gap-3">
                  <span className="font-display text-base font-bold leading-tight md:text-lg">{s.label}</span>
                  <span
                    className="hidden h-8 w-8 shrink-0 sm:grid place-items-center rounded-full bg-ink text-paper transition-transform duration-500 ease-out-quint group-hover:-rotate-45"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
