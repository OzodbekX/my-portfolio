import AboutSection from "@/views/main-page/AboutSection";
import ContactSection from "@/views/main-page/ContactSection";
import HeroSection from "@/views/main-page/HeroSection";
import ProjectsSection from "@/views/main-page/ProjectsSection";
import SiteFooter from "@/views/main-page/SiteFooter";
import StrengthsSection from "@/views/main-page/StrengthsSection";
import type { PortfolioCopy } from "@/views/main-page/types";
import { Locale } from "next-intl";

type MainPageProps = {
  lng: Locale;
};

export default function MainPageAnimated({ lng }: MainPageProps) {

  return (
    <>
      <HeroSection/>
      <AboutSection/>
      <ProjectsSection />
      <StrengthsSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
