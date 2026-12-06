import { Star } from "./Shapes";

export default function Marquee({ items, tone = "bg-bubble", tilt = "-rotate-2", reverse = false }) {
  const row = [...items, ...items];
  return (
    <div className={`relative z-10 -mx-4 ${tilt} border-y-2 border-ink ${tone} py-4`} aria-hidden="true">
      <div
        className="flex w-max animate-marquee gap-8 whitespace-nowrap"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
            {t}
            <Star className="h-5 w-5 text-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
