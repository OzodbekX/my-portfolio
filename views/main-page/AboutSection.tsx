import RevealCard from "@/components/RevealCard";
import { useTranslations } from "next-intl";

export default function AboutSection() {
  const t = useTranslations();
  return (
    <section id="about" className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <RevealCard direction="left">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/40 p-8 backdrop-blur-xl">
          <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
            {t("about.title")}
          </p>
          <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
            {t("about.lead")}
          </h3>
        </div>
      </RevealCard>
      <RevealCard direction="right">
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl">
          <p className="text-base leading-8 text-white/74">{t("about.description")}</p>
        </div>
      </RevealCard>
    </section>
  );
}
