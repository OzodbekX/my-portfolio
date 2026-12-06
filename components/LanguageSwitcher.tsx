"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const current = useLocale();

  return (
    <nav
      aria-label="Language"
      className="inline-flex w-[168px] shrink-0 rounded-full border border-white/15 bg-white/8 p-1 text-xs font-semibold tracking-[0.3em] text-white/70 uppercase backdrop-blur"
    >
      {routing.locales.map((locale) => {
        const active = locale === current;

        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            className={`min-w-0 flex-1 rounded-full px-0 py-2 text-center transition-colors ${
              active
                ? "bg-white text-slate-900"
                : "hover:bg-white/10 hover:text-white"
            }`}
          >
            {locale}
          </Link>
        );
      })}
    </nav>
  );
}
