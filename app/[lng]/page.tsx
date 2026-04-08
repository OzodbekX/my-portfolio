import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import MainPage from "@/views/main-page";

type PageProps = {
  params: Promise<{ lng: string }>;
};

export async function generateMetadata({params}: PageProps) {
  const {lng} = await params;
  const t = await getTranslations({locale: lng});
  return {
    title: t("seo.main.title"),
    description: t("seo.main.description"),
    keywords: t("seo.main.keywords"),
  };
}

export default async function Home({params}: PageProps) {
  const {lng} = await params;
  setRequestLocale(lng);
  return <MainPage lng={lng} />;
}
