import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import {routing} from '@/i18n/routing';
import '../globals.css';

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{lng: string}>;
};

export function generateStaticParams() {
  return routing.locales.map((lng) => ({lng}));
}

// Only the locales above exist; anything else is a 404 instead of a dynamic render.
export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const {lng} = await params;
  if (!hasLocale(routing.locales, lng)) {
    notFound();
  }
  setRequestLocale(lng);

  return (
    <html lang={lng} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {/* No client component reads translations, so don't ship the message catalog to the browser. */}
        <NextIntlClientProvider locale={lng} messages={null}>
          <div className="locale-shell">
            <div className="locale-shell__inner">
              <SiteHeader />
              <main className="flex-1">{children}</main>
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
