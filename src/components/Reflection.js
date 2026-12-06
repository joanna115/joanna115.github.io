import { reflection } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Em from "./Em";

const tones = ["bg-sky", "bg-mint"];

export default function Reflection() {
  return (
    <section id="reflection" aria-label="Work-Based Learning Reflection" className="relative bg-paper px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="06"
          tone="sky"
          kicker="Work-based learning"
          title={<>Work-Based Learning <Em className="text-cherry">Reflection</Em></>}
        />

        <div className="space-y-14">
          {reflection.groups.map((g, gi) => (
            <div key={g.title} className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <span className={`sticker-sm inline-block rounded-full px-4 py-1.5 font-display text-sm font-bold ${tones[gi % 2]}`}>
                    {g.title.split(" · ")[0]}
                  </span>
                  <p className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight">{g.title.split(" · ")[1]}</p>
                </div>
              </Reveal>
              <ol className="space-y-5">
                {g.items.map((it, i) => (
                  <Reveal as="li" key={it.q} delay={i * 0.05}>
                    <article className="rounded-[1.75rem] border-2 border-ink/10 bg-cream p-6 transition-colors duration-300 hover:border-ink/30 md:p-8">
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">{it.q}</h3>
                      <p className="mt-3 font-serif text-[clamp(1.25rem,2vw,1.6rem)] italic leading-snug text-pretty">“{it.a}”</p>
                    </article>
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
