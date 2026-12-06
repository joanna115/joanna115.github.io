"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { profile, reflection } from "@/content/profile";
import SectionHead from "./SectionHead";
import Em from "./Em";

export default function Reflection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="reflection" aria-label="Work-Based Learning Self-Reflection" className="relative bg-paper px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="06"
          tone="sky"
          kicker="Work-based learning self-reflection"
          title={<>What work <Em className="text-cherry">taught</Em> me</>}
          intro="A two-page reflection on how my jobs, job shadowing and conversations with professionals shaped my skills and my career choices."
        />

        <div ref={ref} className="grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Reading progress</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-blush">
                <motion.div className="h-full origin-left rounded-full bg-cherry" style={{ scaleX: progress }} />
              </div>
              <ol className="mt-8 space-y-4 border-l-2 border-ink/10 pl-5">
                {reflection.parts.map((p, i) => (
                  <li key={p.heading}>
                    <a href={`#reflection-${i}`} className="block text-sm leading-snug text-ink-soft transition-colors hover:text-cherry">
                      <span className="font-serif italic text-cherry">{["i", "ii", "iii", "iv", "v"][i]}.</span> {p.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="max-w-3xl">
            <h3 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-[1.05] tracking-tight">
              {reflection.title}
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              By {profile.firstName} {profile.middleName} {profile.lastName} · {profile.program}
            </p>
            <p className="mt-8 text-xl leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-cherry">
              {reflection.intro}
            </p>
            {reflection.parts.map((p, i) => (
              <div key={p.heading} id={`reflection-${i}`} className="mt-12 scroll-mt-28">
                <h4 className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-tight">
                  <span className="font-serif text-3xl font-normal italic text-cherry">{["i", "ii", "iii", "iv", "v"][i]}.</span>
                  {p.heading}
                </h4>
                {p.text.map((t, j) => (
                  <p key={j} className="mt-4 text-[1.075rem] leading-[1.8] text-ink/85 text-pretty">
                    {t}
                  </p>
                ))}
              </div>
            ))}
            <div className="mt-14 rounded-[2rem] bg-butter p-7 md:p-9">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em]">In conclusion</p>
              <p className="mt-3 font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-snug">{reflection.conclusion}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
