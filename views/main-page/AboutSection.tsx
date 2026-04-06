import RevealCard from "@/components/RevealCard";
import type { PortfolioCopy } from "@/views/main-page/types";

type AboutSectionProps = {
  copy: PortfolioCopy;
};

export default function AboutSection({ copy }: AboutSectionProps) {
  return (
    <section id="about" className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <RevealCard direction="left">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/40 p-8 backdrop-blur-xl">
          <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
            {copy.about.title}
          </p>
          <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
            {copy.about.lead}
          </h3>
        </div>
      </RevealCard>
      <RevealCard direction="right">
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl">
          <p className="text-base leading-8 text-white/74">{copy.about.description}</p>
        </div>
      </RevealCard>
    </section>
  );
}
