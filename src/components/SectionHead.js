import Reveal from "./Reveal";
import { Star } from "./Shapes";

export default function SectionHead({ num, kicker, title, intro, tone = "bubble" }) {
  const tones = {
    bubble: "bg-bubble",
    lilac: "bg-lilac",
    butter: "bg-butter",
    mint: "bg-mint",
    peach: "bg-peach",
    sky: "bg-sky",
  };
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        <span
          className={`sticker-sm inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 font-display text-sm font-bold ${tones[tone]}`}
        >
          {num}
        </span>
        <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-ink-soft">
          {kicker}
        </span>
        <Star className="h-4 w-4 text-cherry" />
      </div>
      <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft text-pretty">{intro}</p>
      )}
    </Reveal>
  );
}
