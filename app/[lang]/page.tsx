import { notFound } from "next/navigation";
import Site from "@/components/site/Site";
import { isLocale } from "@/components/site/seo";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Site lang={lang} />;
}
