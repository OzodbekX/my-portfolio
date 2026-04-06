import SiteHeader from "@/components/SiteHeader";
import { isLocale } from "@/i18n/getMessages";
import { notFound } from "next/navigation";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { lng } = await params;

  if (!isLocale(lng)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_30%),linear-gradient(135deg,#08111f_0%,#0f172a_48%,#111827_100%)] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <SiteHeader lng={lng} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
