import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { PERSON } from "@/constants/profile";
import { getContent } from "@/lib/getContent";
import { INTRO_INLINE_SCRIPT } from "@/lib/heroIntro";
import { isLocale, locales } from "@/lib/i18n";
import "@/styles/globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = getContent(lang);
  return {
    title: `${PERSON.name} · ${content.profile.role}`,
    description: content.headline,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // suppressHydrationWarning: el script de la entrada agrega data-intro a <html> antes de hidratar.
    <html lang={lang} className={hostGrotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_INLINE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
