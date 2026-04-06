import MainPage from "@/views/main-page";
import { locales, type Locale } from "@/i18n/getMessages";

type PageProps = {
  params: Promise<{ lng: string }>;
};

export async function generateStaticParams() {
  return locales.map((lng) => ({ lng }));
}

export default async function Home({ params }: PageProps) {
  const { lng } = await params;

  return <MainPage lng={lng as Locale} />;
}
