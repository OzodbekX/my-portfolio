import MainPage from "@/views/main-page";

type PageProps = {
  params: Promise<{ lng: string }>;
};

import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: { lng: string };
}) {

  const t = await getTranslations({locale: params.lng});

  return {
    title: t("seo.main.title"),
    description: t("seo.main.description"),
    keywords: t("seo.main.keywords"),
  };
}


export default async function Home({ params }: PageProps) {
  const { lng } = await params;
  return null

  // return <MainPage lng={lng as Locale} />;
}
