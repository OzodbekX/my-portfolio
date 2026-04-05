import { notFound } from "next/navigation";
import MainPage from "@/views/MainPageAnimated";
import { isLocale, locales } from "@/i18n/getMessages";

type PageProps = {
  params: Promise<{ lng: string }>;
};

export async function generateStaticParams() {
  return locales.map((lng) => ({ lng }));
}

export default async function Home({ params }: PageProps) {
  const { lng } = await params;

  if (!isLocale(lng)) {
    notFound();
  }

  return <MainPage lng={lng} />;
}
