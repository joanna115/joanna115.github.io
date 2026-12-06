import Reveal from "./Reveal";
import { Star } from "./Shapes";

export default function SectionHead({ num, kicker, title, intro }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4">
        <span className="shrink-0 whitespace-nowrap font-serif text-2xl italic leading-none text-cherry md:text-3xl">No. {num}</span>
        <span className="h-px w-8 shrink-0 bg-gold md:w-16" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-ink-soft">{kicker}</span>
        <Star className="hidden h-3.5 w-3.5 shrink-0 text-gold sm:block" />
      </div>
      <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,6.4vw,5.2rem)] font-bold leading-[0.95] tracking-[-0.03em] text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft text-pretty">{intro}</p>
      )}
    </Reveal>
  );
}
