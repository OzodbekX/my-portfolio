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
          <h2 className="max-w-2xl text-3xl leading-tight font-semibold text-balance text-white ">
            {t("hero.title")}
          </h2>
          {/* <p className="mt-6 max-w-xl text-base leading-8 text-white/2 sm:text-lg">
            {t("hero.description")}
          </p> */}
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
            <a
              href="/OZODBEK.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              {t("hero.resumeAction")}
            </a>
          </div>
        </div>
      </RevealCard>

      <div className="grid gap-4">
        <RevealCard direction="right">
          <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[2rem]  p-2 backdrop-blur-xl sm:max-w-[320px]">
            <Image
              src="/my-image.png"
              alt={t("brand.name")}
              width={800}
              height={800}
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
            <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
              <div className="text-3xl font-semibold text-white">{item.value}</div>
              <p className="max-w-xs text-sm leading-6 text-white/65">
                {item.label}
              </p>
            </div>
          </RevealCard>
        ))}
      </div>
    </section>
  );
}
