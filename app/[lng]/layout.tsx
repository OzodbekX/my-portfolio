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
      <div className="locale-shell">
        <div className="locale-shell__inner">
          <SiteHeader />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </NextIntlClientProvider>
  );
}
