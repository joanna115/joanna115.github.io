import { devPlan } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Gallery from "./Gallery";
import Em from "./Em";

const tones = ["bg-bubble", "bg-butter", "bg-mint"];

export default function DevPlan() {
  return (
    <section id="development-plan" aria-label="Professional Development Plan" className="relative overflow-hidden bg-lilac/40 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="08"
          tone="bubble"
          kicker="Professional development plan"
          title={<>Where I&apos;m <Em className="text-cherry">headed</Em> next</>}
        />

        {/* long-term goal */}
        <Reveal>
          <div className="sticker relative overflow-hidden rounded-[2rem] bg-paper p-7 md:p-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blush blur-2xl" aria-hidden="true" />
            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-cherry">Long-term goal</p>
              <p className="text-sm text-ink-soft">
                {devPlan.assignment} · {devPlan.date}
              </p>
            </div>
            <p className="relative mt-5 max-w-4xl font-display text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-tight text-balance">
              {devPlan.goal}
            </p>
            <div className="relative mt-8">
              <Gallery images={devPlan.worksheet} variant="button" label="View original worksheet" />
            </div>
          </div>
        </Reveal>

        {/* short-term goals */}
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {devPlan.goals.map((g, i) => (
            <Reveal as="li" key={g.title} delay={i * 0.1}>
              <article className="flex h-full flex-col rounded-[2rem] border-2 border-ink bg-paper transition-shadow duration-500 hover:shadow-[6px_6px_0_0_var(--color-ink)]">
                <header className={`rounded-t-[1.85rem] border-b-2 border-ink p-6 ${tones[i]}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.18em]">{g.label}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display font-extrabold text-paper">{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">{g.title}</h3>
                  <p className="mt-1 text-sm font-semibold">⏱ {g.when}</p>
                </header>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">Steps</p>
                  <ol className="mt-3 space-y-3">
                    {g.steps.map((s, j) => (
                      <li key={s} className="flex gap-3 leading-relaxed">
                        <span className="font-serif text-lg italic text-cherry">{j + 1}.</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">Resources</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.resources.map((r) => (
                      <li key={r} className="rounded-full bg-lilac/50 px-3 py-1.5 text-sm">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        {/* progress */}
        <Reveal className="mt-10">
          <div className="rounded-[2rem] bg-ink p-7 text-paper md:p-10">
            <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-tight">
              Progress <Em className="text-bubble">so far</Em>
            </h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {devPlan.progress.map((p) => (
                <li key={p} className="flex gap-4 rounded-2xl border border-paper/15 p-4 leading-relaxed">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint text-sm font-bold text-ink" aria-hidden="true">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
