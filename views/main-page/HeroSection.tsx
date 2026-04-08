import RevealCard from "@/components/RevealCard";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { PortfolioCopy } from "@/views/main-page/types";

export default function HeroSection() {
  const t = useTranslations();
  const stats = t.raw("stats") as PortfolioCopy["stats"];

  return (
    <section className="grid gap-6 lg:grid-cols-[2.2fr_0.85fr]">
      <RevealCard direction="left">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/7 p-8 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-10">
          <div className="absolute -top-24 right-[-5rem] h-52 w-52 rounded-full bg-cyan-400/18 blur-3xl" />
          <div className="absolute bottom-[-4rem] left-[-2rem] h-40 w-40 rounded-full bg-amber-300/12 blur-3xl" />
          <p className="mb-5 text-sm tracking-[0.4em] text-cyan-200 uppercase">
            {t("hero.eyebrow")}
          </p>
          <h2 className="max-w-2xl text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl lg:text-6xl">
            {t("hero.title")}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/2 sm:text-lg">
            {t("hero.description")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
            >
              {t("hero.primaryAction")}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t("hero.secondaryAction")}
            </a>
          </div>
        </div>
      </RevealCard>

      <div className="grid gap-4">
        <RevealCard direction="right">
          <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[2rem]  p-3 backdrop-blur-xl sm:max-w-[320px]">
            <Image
              src="/my-image.png"
              alt={t("brand.name")}
              width={900}
              height={1100}
              priority
              className="h-auto w-full rounded-[1.4rem] object-contain"
            />
          </div>
        </RevealCard>
        {stats.map((item, index) => (
          <RevealCard
            key={item.label}
            direction={index % 2 === 0 ? "left" : "right"}
            delayMs={index * 70}
            className="mx-auto w-full max-w-[280px] sm:max-w-[320px]"
          >
            <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl">
              <div className="text-3xl font-semibold text-white">{item.value}</div>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/65">
                {item.label}
              </p>
            </div>
          </RevealCard>
        ))}
      </div>
    </section>
  );
}
