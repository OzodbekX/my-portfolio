import LanguageSwitcher from "@/components/LanguageSwitcher";
import RevealCard from "@/components/RevealCard";
import { getMessages, type Locale } from "@/i18n/getMessages";
import Image from "next/image";

type PortfolioCopy = {
  brand: {
    name: string;
    role: string;
  };
  nav: {
    about: string;
    projects: string;
    strengths: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
  };
  stats: ReadonlyArray<{
    value: string;
    label: string;
  }>;
  about: {
    title: string;
    lead: string;
    description: string;
  };
  strengths: {
    title: string;
    items: ReadonlyArray<string>;
  };
  projects: {
    title: string;
    description: string;
    items: ReadonlyArray<{
      name: string;
      summary: string;
      href: string;
      type: string;
    }>;
  };
  recognition: {
    title: string;
    description: string;
    items: ReadonlyArray<string>;
  };
  contact: {
    title: string;
    description: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
  };
};

type MainPageProps = {
  lng: Locale;
};

export default function MainPageAnimated({ lng }: MainPageProps) {
  const copy = getMessages(lng) as PortfolioCopy;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_30%),linear-gradient(135deg,#08111f_0%,#0f172a_48%,#111827_100%)] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-20 mb-8 rounded-[1.75rem] border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl sm:rounded-full sm:px-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm tracking-[0.35em] text-white/45 uppercase">
                {copy.brand.role}
              </p>
              <h1 className="text-lg font-semibold tracking-[0.06em] text-white">
                {copy.brand.name}
              </h1>
            </div>
            <nav className="hidden gap-6 text-sm text-white/70 md:flex">
              <a href="#about" className="transition hover:text-white">
                {copy.nav.about}
              </a>
              <a href="#projects" className="transition hover:text-white">
                {copy.nav.projects}
              </a>
              <a href="#strengths" className="transition hover:text-white">
                {copy.nav.strengths}
              </a>
              <a href="#contact" className="transition hover:text-white">
                {copy.nav.contact}
              </a>
            </nav>
            <LanguageSwitcher />
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[2.2fr_0.85fr]">
          <RevealCard direction="left">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/7 p-8 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-10">
              <div className="absolute -top-24 right-[-5rem] h-52 w-52 rounded-full bg-cyan-400/18 blur-3xl" />
              <div className="absolute bottom-[-4rem] left-[-2rem] h-40 w-40 rounded-full bg-amber-300/12 blur-3xl" />
              <p className="mb-5 text-sm tracking-[0.4em] text-cyan-200 uppercase">
                {copy.hero.eyebrow}
              </p>
              <h2 className="max-w-2xl text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl lg:text-6xl">
                {copy.hero.title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/2 sm:text-lg">
                {copy.hero.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
                >
                  {copy.hero.primaryAction}
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {copy.hero.secondaryAction}
                </a>
              </div>
            </div>
          </RevealCard>

          <div className="grid gap-4">
            <RevealCard direction="right">
              <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/40 p-3 backdrop-blur-xl sm:max-w-[320px]">
                <Image
                  src="/my-image.jpg"
                  alt={copy.brand.name}
                  width={900}
                  height={1100}
                  priority
                  className="h-auto w-full rounded-[1.4rem] object-contain"
                />
              </div>
            </RevealCard>
            {copy.stats.map((item, index) => (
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

        <section
          id="about"
          className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
        >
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
              <p className="text-base leading-8 text-white/74">
                {copy.about.description}
              </p>
            </div>
          </RevealCard>
        </section>

        <section id="projects" className="mt-6">
          <RevealCard
            direction="left"
            className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
                  {copy.nav.projects}
                </p>
                <h3 className="mt-3 text-3xl font-semibold text-white">
                  {copy.projects.title}
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-white/65">
                {copy.projects.description}
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {copy.projects.items.map((project, index) => (
                <RevealCard
                  key={project.name}
                  direction={index % 2 === 0 ? "left" : "right"}
                  delayMs={index * 70}
                >
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-[1.75rem] border border-white/10 bg-slate-950/35 p-6 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-slate-900/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs tracking-[0.35em] text-cyan-200/80 uppercase">
                          {project.type}
                        </p>
                        <h4 className="mt-3 text-xl font-semibold text-white">
                          {project.name}
                        </h4>
                      </div>
                      <span className="text-white/35 transition group-hover:text-white/70">
                        →
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-white/68">
                      {project.summary}
                    </p>
                  </a>
                </RevealCard>
              ))}
            </div>
          </RevealCard>
        </section>

        <section
          id="strengths"
          className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]"
        >
          <RevealCard direction="left">
            <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-xl">
              <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
                {copy.nav.strengths}
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-white">
                {copy.strengths.title}
              </h3>
              <div className="mt-6 grid gap-3">
                {copy.strengths.items.map((item, index) => (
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
                {copy.recognition.title}
              </p>
              <p className="mt-4 text-base leading-8 text-white/70">
                {copy.recognition.description}
              </p>
              <div className="mt-6 grid gap-3">
                {copy.recognition.items.map((item, index) => (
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
                <h3 className="text-3xl font-semibold text-white">
                  {copy.contact.title}
                </h3>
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

        <footer className="mt-6">
          <RevealCard className="border-t border-white/10 px-2 py-8" direction="right">
            <div className="flex flex-col gap-4 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium text-white/75">{copy.brand.name}</p>
                <p className="mt-1">{copy.brand.role}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:ozodnx@gmail.com"
                  className="transition hover:text-white"
                >
                  ozodnx@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/ozodbek-xayrullayev-a61b0a162/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/OzodbekX/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub
                </a>
              </div>
              <p>© 2026 {copy.brand.name}</p>
            </div>
          </RevealCard>
        </footer>
      </div>
    </main>
  );
}
