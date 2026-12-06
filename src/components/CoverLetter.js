import { coverLetter, profile } from "@/content/profile";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import Em from "./Em";
import { Heart, Star } from "./Shapes";

export default function CoverLetter() {
  return (
    <section id="cover-letter" aria-label="Sample Cover Letter" className="relative overflow-hidden bg-blush/60 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          num="04"
          tone="peach"
          kicker="Sample cover letter"
          title={<>A letter, <Em className="text-cherry">from me</Em> to you</>}
          intro={`Written for the ${coverLetter.role} position at ${coverLetter.company}.`}
        />

        <Reveal y={50} className="relative mx-auto max-w-3xl">
          <Star className="absolute -left-10 -top-8 h-14 w-14 animate-wiggle text-cherry md:-left-16" />
          <Heart className="absolute -bottom-8 -right-6 h-12 w-12 animate-float text-bubble md:-right-12" />
          {/* back sheet */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[1.5rem] border-2 border-ink bg-lilac" aria-hidden="true" />
          <article className="relative rounded-[1.5rem] border-2 border-ink bg-paper px-7 py-10 md:px-14 md:py-14">
            <header className="flex flex-col justify-between gap-6 border-b-2 border-dashed border-ink/20 pb-8 sm:flex-row">
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight">
                  {profile.firstName} {profile.middleName} {profile.lastName}
                </p>
                <p className="mt-1 text-sm text-ink-soft">{profile.location}</p>
              </div>
              <address className="text-sm not-italic leading-relaxed text-ink-soft sm:text-right">
                {profile.email}
                <br />
                {profile.phone}
                <br />
                {profile.linkedin}
              </address>
            </header>
            <div className="mt-8 text-[1.05rem] leading-[1.75]">
              <p className="font-semibold">To: {coverLetter.to}, {coverLetter.company}</p>
              <p className="font-semibold">Re: {coverLetter.role} position</p>
              <p className="mt-5">Dear {coverLetter.to},</p>
              {coverLetter.paragraphs.map((p, i) => (
                <p key={i} className="mt-5 text-pretty">
                  {p}
                </p>
              ))}
              <p className="mt-5">{coverLetter.signoff}</p>
              <p className="font-serif text-4xl italic mt-2 leading-tight text-cherry">
                {profile.firstName} {profile.lastName}
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
