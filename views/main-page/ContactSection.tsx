import RevealCard from "@/components/RevealCard";
import type { PortfolioCopy } from "@/views/main-page/types";

type ContactSectionProps = {
  copy: PortfolioCopy;
};

export default function ContactSection({ copy }: ContactSectionProps) {
  return (
    <section id="contact" className="mt-6">
      <RevealCard
        direction="left"
        className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(15,23,42,0.45),rgba(250,204,21,0.08))] p-8 backdrop-blur-xl"
      >
        <p className="text-sm tracking-[0.35em] text-white/45 uppercase">
          {copy.nav.contact}
        </p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-3xl font-semibold text-white">{copy.contact.title}</h3>
            <p className="mt-4 text-base leading-8 text-white/72">
              {copy.contact.description}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <RevealCard direction="left" delayMs={40}>
              <a
                href="mailto:ozodnx@gmail.com"
                className="block rounded-2xl border border-white/12 bg-slate-950/35 px-5 py-4 text-sm text-white/78 transition hover:bg-slate-950/60"
              >
                <span className="block text-xs tracking-[0.28em] text-white/40 uppercase">
                  {copy.contact.emailLabel}
                </span>
                <span className="mt-2 block font-medium">ozodnx@gmail.com</span>
              </a>
            </RevealCard>
            <RevealCard direction="right" delayMs={120}>
              <a
                href="https://www.linkedin.com/in/ozodbek-xayrullayev-a61b0a162/"
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-white/12 bg-slate-950/35 px-5 py-4 text-sm text-white/78 transition hover:bg-slate-950/60"
              >
                <span className="block text-xs tracking-[0.28em] text-white/40 uppercase">
                  {copy.contact.linkedinLabel}
                </span>
                <span className="mt-2 block font-medium">LinkedIn Profile</span>
              </a>
            </RevealCard>
            <RevealCard direction="left" delayMs={180}>
              <a
                href="https://github.com/OzodbekX/"
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-white/12 bg-slate-950/35 px-5 py-4 text-sm text-white/78 transition hover:bg-slate-950/60"
              >
                <span className="block text-xs tracking-[0.28em] text-white/40 uppercase">
                  {copy.contact.githubLabel}
                </span>
                <span className="mt-2 block font-medium">github.com/OzodbekX</span>
              </a>
            </RevealCard>
          </div>
        </div>
      </RevealCard>
    </section>
  );
}
