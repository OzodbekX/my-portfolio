import RevealCard from "@/components/RevealCard";
import type { PortfolioCopy } from "@/views/main-page/types";

type SiteFooterProps = {
  copy: PortfolioCopy;
};

export default function SiteFooter({ copy }: SiteFooterProps) {
  return (
    <footer className="mt-6">
      <RevealCard className="border-t border-white/10 px-2 py-8" direction="right">
        <div className="flex flex-col gap-4 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium text-white/75">{copy.brand.name}</p>
            <p className="mt-1">{copy.brand.role}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:ozodnx@gmail.com" className="transition hover:text-white">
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
  );
}
