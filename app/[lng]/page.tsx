import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import MainPage from '@/views/main-page';

type PageProps = {
  params: Promise<{lng: string}>;
};

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {lng} = await params;
  if (!hasLocale(routing.locales, lng)) {
    return {};
  }
  const t = await getTranslations({locale: lng});
  return {
    title: t('seo.main.title'),
    description: t('seo.main.description'),
    keywords: t('seo.main.keywords'),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function Home({params}: PageProps) {
  const {lng} = await params;
  if (!hasLocale(routing.locales, lng)) {
    notFound();
  }
  setRequestLocale(lng);
  return <MainPage />;
}
