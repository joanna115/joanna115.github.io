import { summary } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import VideoIntro from "./VideoIntro";
import Em from "./Em";

const statTones = ["bg-blush", "bg-butter", "bg-mint", "bg-lilac"];

export default function Summary() {
  return (
    <section id="summary" aria-label="Professional Summary and Video Introduction" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="01"
          kicker="About me"
          title={<>Professional <Em className="text-cherry">Summary</Em></>}
        />
        <div className="grid items-start gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,2.8vw,2.3rem)] font-semibold leading-[1.2] tracking-tight text-pretty">
                {summary.lead}
              </p>
              {summary.body.map((p, i) => (
                <p key={i} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft text-pretty">
                  {p}
                </p>
              ))}
              <p className="mt-8 max-w-2xl rounded-2xl bg-blush/70 px-5 py-4 leading-relaxed">
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-cherry">Career goal · </span>
                {summary.goal}
              </p>
            </Reveal>
            <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {summary.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div
                    className={`sticker flex aspect-square flex-col-reverse justify-between rounded-[1.75rem] p-4 transition-transform duration-500 ease-spring hover:-rotate-3 hover:scale-[1.03] ${statTones[i]}`}
                  >
                    <dt className="text-sm font-medium leading-tight">{s.label}</dt>
                    <dd className="font-display text-[clamp(2.6rem,4.5vw,3.6rem)] font-extrabold leading-none tracking-tighter">
                      {s.value}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
          <Reveal delay={0.15} y={50}>
            <VideoIntro />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
