import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getTranslations } from "next-intl/server";

export default async function SiteHeader() {
  const t = await getTranslations();

  return (
    <header className="sticky top-4 z-20 mb-8 rounded-[1.75rem] border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl sm:rounded-full sm:px-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        
        <div>
          <p className="text-sm tracking-[0.35em] text-white/45 uppercase">
            {t("brand.role")}
          </p>
          <h1 className="text-lg font-semibold tracking-[0.06em] text-white">
            {t("brand.name")}
          </h1>
        </div>

        <nav className="hidden gap-6 text-sm text-white/70 md:flex">
          <a href="#about" className="transition hover:text-white">
            {t("nav.about")}
          </a>
          <a href="#projects" className="transition hover:text-white">
            {t("nav.projects")}
          </a>
          <a href="#strengths" className="transition hover:text-white">
            {t("nav.strengths")}
          </a>
          <a href="#contact" className="transition hover:text-white">
            {t("nav.contact")}
          </a>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}