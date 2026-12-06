import ContactSection from "@/views/main-page/ContactSection";
import HeroSection from "@/views/main-page/HeroSection";
import ProjectsSection from "@/views/main-page/ProjectsSection";
import SiteFooter from "@/views/main-page/SiteFooter";
import StrengthsSection from "@/views/main-page/StrengthsSection";

export default function MainPage() {
  return (
    <>
      <HeroSection />
      {/* <AboutSection /> */}
      <ProjectsSection />
      <StrengthsSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
