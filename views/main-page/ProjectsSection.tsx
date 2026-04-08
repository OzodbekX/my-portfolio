import RevealCard from "@/components/RevealCard";
import { useTranslations } from "next-intl";
import type { PortfolioCopy } from "@/views/main-page/types";

export default function ProjectsSection() {
  const t = useTranslations();
  const items = t.raw("projects.items") as PortfolioCopy["projects"]["items"];

  return (
    <section id="projects" className="mt-6">
      <RevealCard
        direction="left"
        className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-xl sm:p-8"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm tracking-[0.35em] text-white/40 uppercase">
              {t("nav.projects")}
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {t("projects.title")}
            </h3>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/65">
            {t("projects.description")}
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((project, index) => (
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
  );
}
