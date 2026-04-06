import { getMessages, type Locale } from "@/i18n/getMessages";
import AboutSection from "@/views/main-page/AboutSection";
import ContactSection from "@/views/main-page/ContactSection";
import HeroSection from "@/views/main-page/HeroSection";
import ProjectsSection from "@/views/main-page/ProjectsSection";
import SiteFooter from "@/views/main-page/SiteFooter";
import StrengthsSection from "@/views/main-page/StrengthsSection";
import type { PortfolioCopy } from "@/views/main-page/types";

type MainPageProps = {
  lng: Locale;
};

export default function MainPageAnimated({ lng }: MainPageProps) {
  const copy = getMessages(lng) as PortfolioCopy;

  return (
    <>
      <HeroSection copy={copy} />
      <AboutSection copy={copy} />
      <ProjectsSection copy={copy} />
      <StrengthsSection copy={copy} />
      <ContactSection copy={copy} />
      <SiteFooter copy={copy} />
    </>
  );
}
