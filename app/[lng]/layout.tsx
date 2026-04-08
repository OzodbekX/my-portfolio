import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {setRequestLocale} from 'next-intl/server';
import SiteHeader from "@/components/SiteHeader";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lng: string }>;
};

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const {lng} = await params;
  setRequestLocale(lng);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={lng} messages={messages}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_30%),linear-gradient(135deg,#08111f_0%,#0f172a_48%,#111827_100%)] text-white">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
          <SiteHeader />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </NextIntlClientProvider>
  );
}
