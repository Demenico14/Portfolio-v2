import type { Metadata } from "next";
import { HeroHeader } from "@/components/hero-header";
import SiteFooter from "@/components/site-footer";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import StudioLoader from "@/components/studio/loader";
import FillText from "@/components/studio/fill-text";
import AboutHero from "@/components/about/about-hero";
import { Award, Education, Experience, Projects, Skills } from "@/components/about/cv-sections";
import { PERSON, PROFILE } from "@/lib/cv";

export const metadata: Metadata = {
  title: "About Dominic Mushayi",
  description:
    "Dominic Mushayi, founder of Modern Digital Labs: first-class AI & Machine Learning graduate (University of Zimbabwe), full-stack and fintech developer, and winner of Best Prototype at the 2026 POTRAZ-NUST ICT Research Symposium.",
  alternates: { canonical: "/about" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: "Founder",
  worksFor: { "@id": "https://moderndigitallabs.co.zw/#organization" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Zimbabwe" },
  award: "First Prize, Best Prototype, POTRAZ-NUST ICT Research Symposium 2026",
  sameAs: [PERSON.linkedin, PERSON.github],
  url: "https://moderndigitallabs.co.zw/about",
};

export default function AboutPage() {
  return (
    <SmoothScrollProvider>
      <div className="font-body relative w-full overflow-x-clip bg-cream text-char">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <StudioLoader />
        <HeroHeader />
        <main>
          <AboutHero />
          <FillText
            label="Profile"
            text={PROFILE}
            pills={[
              { text: "Full-stack", at: 0.25, className: "right-[4%] top-[6%]", rotate: -5 },
              { text: "Fintech & ATMs", at: 0.5, className: "left-[0%] top-[42%]", rotate: 4, tone: "dark" },
              { text: "AI that ships", at: 0.75, className: "right-[8%] top-[78%]", rotate: -3 },
            ]}
          />
          <Award />
          <Experience />
          <Skills />
          <Education />
          <Projects />
        </main>
        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  );
}
