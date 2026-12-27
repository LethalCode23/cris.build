import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { PERSON } from "@/constants/profile";
import { getContent } from "@/lib/getContent";
import { INTRO_INLINE_SCRIPT } from "@/lib/heroIntro";
import { isLocale, locales } from "@/lib/i18n";
import { THEME_INLINE_SCRIPT } from "@/lib/theme";
import "@/styles/globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
});

// Dominio de producción que pone Vercel al publicar. Los `hreflang` tienen que salir con la dirección completa.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = getContent(lang);
  return {
    metadataBase: productionHost ? new URL(`https://${productionHost}`) : undefined,
    title: `${PERSON.fullName} · ${content.profile.role}`,
    description: content.headline,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // suppressHydrationWarning: los scripts del modo y de la entrada agregan data-theme y data-intro a <html> antes de hidratar.
    <html lang={lang} className={hostGrotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INLINE_SCRIPT + INTRO_INLINE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
