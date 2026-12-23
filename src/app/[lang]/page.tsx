import { notFound } from "next/navigation";
import { PERSON } from "@/constants/profile";
import { getContent } from "@/lib/getContent";
import { isLocale } from "@/lib/i18n";

// Página mínima: carga y valida el contenido. Las secciones se diseñan después.
export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  getContent(lang);

  return (
    <main>
      <h1>{PERSON.name}</h1>
    </main>
  );
}
