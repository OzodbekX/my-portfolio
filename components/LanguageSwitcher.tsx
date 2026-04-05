"use client";

import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const locales = ["en", "uz", "ru"] as const;

  const changeLanguage = (lng: string) => {
    const segments = pathname.split("/");
    segments[1] = lng;
    router.push(segments.join("/"));
  };

  return (
    <div className="inline-flex rounded-full border border-white/15 bg-white/8 p-1 text-xs font-semibold tracking-[0.3em] text-white/70 uppercase backdrop-blur">
      {locales.map((locale) => {
        const active = pathname.startsWith(`/${locale}`);

        return (
          <button
            key={locale}
            className={`rounded-full px-4 py-2 transition ${
              active
                ? "bg-white text-slate-900"
                : "hover:bg-white/10 hover:text-white"
            }`}
            onClick={() => changeLanguage(locale)}
            type="button"
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
}
