import { HeroHeader } from "@/components/hero-header";
import SiteFooter from "@/components/site-footer";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import StudioLoader from "@/components/studio/loader";
import StudioHero from "@/components/studio/hero";
import Marquee from "@/components/studio/marquee";
import FillText from "@/components/studio/fill-text";
import Slider from "@/components/studio/slider";
import Works from "@/components/studio/works";
import ServicesPath from "@/components/studio/services-path";
import ProcessStack from "@/components/studio/process-stack";
import FaqChat from "@/components/studio/faq-chat";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="font-body relative w-full overflow-x-clip bg-cream text-char">
        <StudioLoader />
        <HeroHeader />
        <main>
          <StudioHero />
          <Marquee />
          <FillText
            label="A bit about us"
            text="We keep the studio small on purpose, so every project gets full attention, from the first WhatsApp message to launch day and the support after. We build websites and web apps from scratch, or make yours better."
            pills={[
              { text: "Obsessed with load times", at: 0.2, className: "right-[6%] top-[8%]", rotate: -4 },
              { text: "Allergic to templates", at: 0.45, className: "left-[2%] top-[38%]", rotate: 5, tone: "dark" },
              { text: "WhatsApp-first support", at: 0.7, className: "right-[10%] top-[66%]", rotate: -3 },
            ]}
          />
          <Slider />
          <Works />
          <ServicesPath />
          <ProcessStack />
          <FaqChat />
        </main>
        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  );
}
