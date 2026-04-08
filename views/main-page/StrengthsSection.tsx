import RevealCard from "@/components/RevealCard";
import { useTranslations } from "next-intl";
import type { PortfolioCopy } from "@/views/main-page/types";

export default function StrengthsSection() {
  const t = useTranslations();
  const strengthItems = t.raw("strengths.items") as PortfolioCopy["strengths"]["items"];
  const recognitionItems = t.raw("recognition.items") as PortfolioCopy["recognition"]["items"];

  return (
    <section id="strengths" className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <RevealCard direction="left">
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl">
          <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
            {t("nav.strengths")}
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-white">
            {t("strengths.title")}
          </h3>
          <div className="mt-6 grid gap-3">
            {strengthItems.map((item, index) => (
              <RevealCard
                key={item}
                direction={index % 2 === 0 ? "left" : "right"}
                delayMs={index * 60}
              >
                <div className="rounded-2xl border border-white/8 bg-slate-950/35 px-4 py-4 text-sm leading-7 text-white/72">
                  {item}
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </RevealCard>

      <RevealCard direction="right">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/40 p-8 backdrop-blur-xl">
          <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
            {t("recognition.title")}
          </p>
          <p className="mt-4 text-base leading-8 text-white/70">
            {t("recognition.description")}
          </p>
          <div className="mt-6 grid gap-3">
            {recognitionItems.map((item, index) => (
              <RevealCard
                key={item}
                direction={index % 2 === 0 ? "right" : "left"}
                delayMs={index * 60}
              >
                <div className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-7 text-white/72">
                  {item}
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </RevealCard>
    </section>
  );
}
