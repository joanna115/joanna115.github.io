import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Contents from "@/components/Contents";
import Summary from "@/components/Summary";
import Cv from "@/components/Cv";
import Skills from "@/components/Skills";
import CoverLetter from "@/components/CoverLetter";
import WorkBasedLearning from "@/components/WorkBasedLearning";
import Reflection from "@/components/Reflection";
import Coursework from "@/components/Coursework";
import DevPlan from "@/components/DevPlan";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#summary"
        className="sr-only z-[80] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <div className="overflow-hidden py-6">
          <Marquee
            items={["Market Research", "Competitor Analysis", "Content Creation", "Marketing Campaign Planning", "Sales Reporting", "Customer Service"]}
          />
        </div>
        <Contents />
        <Summary />
        <Cv />
        <Skills />
        <CoverLetter />
        <WorkBasedLearning />
        <Reflection />
        <Coursework />
        <DevPlan />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
