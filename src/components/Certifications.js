import { certifications, languages } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Bar from "./Bar";
import Em from "./Em";
import { Star } from "./Shapes";

export default function Certifications() {
  return (
    <section id="certifications" aria-label="Certifications and Languages" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="09"
          tone="peach"
          kicker="Certifications · Professional development · Languages"
          title={<>Always <Em className="text-cherry">learning</Em></>}
        />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <article className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-ink p-7 transition-transform duration-500 ease-spring hover:-rotate-2 ${i % 2 ? "bg-sky" : "bg-peach"}`}>
                  <div className="absolute right-4 top-4 grid h-24 w-24 place-items-center" aria-hidden="true">
                    <Star className="absolute inset-0 h-full w-full text-paper transition-transform duration-700 group-hover:rotate-90" />
                    <span className="relative font-display text-[0.6rem] font-extrabold uppercase tracking-wider">Certified</span>
                  </div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em]">Certificate</p>
                  <div className="mt-16">
                    <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight">{c.title}</h3>
                    <p className="mt-3 text-sm font-medium text-ink/70">{c.issuer}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="h-full rounded-[2rem] bg-ink p-7 text-paper md:p-9">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-butter">Languages</p>
              <ul className="mt-8 space-y-7">
                {languages.map((l, i) => (
                  <li key={l.name}>
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="font-display text-2xl font-bold">{l.name}</span>
                      <span className="font-serif text-lg italic text-bubble">{l.level}</span>
                    </div>
                    <Bar pct={l.pct} delay={i * 0.1} className={["bg-bubble", "bg-butter", "bg-mint"][i]} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
