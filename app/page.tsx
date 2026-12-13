import { HeroHeader } from "@/components/hero-header";
import Hero from "@/components/home/hero";
import CardRing from "@/components/home/card-ring";
import CardWall from "@/components/home/card-wall";
import ServicesShowcase from "@/components/home/services-showcase";
import WhyMdlSection from "@/components/why-mdl-section";
import HowWeWorkSection from "@/components/how-we-work-section";
import ProjectsSection from "@/components/projects-section";
import FaqSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import SiteFooter from "@/components/site-footer";
import PageLoader from "@/components/home/page-loader";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-clip bg-canvas">
      <PageLoader />
      <HeroHeader />
      <main>
        <Hero />
        <CardRing />
        <CardWall />
        <ServicesShowcase />
        <WhyMdlSection />
        <HowWeWorkSection />
        <ProjectsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
