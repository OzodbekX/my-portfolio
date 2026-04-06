import MainPage from "@/views/main-page";

type PageProps = {
  params: Promise<{ lng: string }>;
};



export default async function Home({ params }: PageProps) {

  return <MainPage lng={'en'} />;
}
