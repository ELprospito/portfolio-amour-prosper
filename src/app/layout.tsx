import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n/I18nContext";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { ProsperAI } from "@/components/layout/ProsperAI";
import { MotionProvider } from "@/components/common/MotionProvider";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://alagbo-amour-prosper.vercel.app";

const title =
  "ALAGBO Amour Prosper — Développeur & créateur de produits numériques";
const description =
  "Portfolio d'ALAGBO Amour Prosper (ELprospito), étudiant en Licence Intelligence Artificielle à IPNET, développeur et créateur de produits numériques. Developer and digital product builder.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · ALAGBO Amour Prosper",
  },
  description,
  applicationName: "ALAGBO Amour Prosper",
  authors: [{ name: "ALAGBO Amour Prosper" }],
  keywords: [
    "ALAGBO Amour Prosper",
    "ELprospito",
    "développeur web",
    "Next.js",
    "intelligence artificielle",
    "portfolio",
    "Togo",
  ],
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "ALAGBO Amour Prosper",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "ALAGBO Amour Prosper",
  alternateName: "ELprospito",
  jobTitle: "Développeur web & créateur de produits numériques",
  url: siteUrl,
  address: { "@type": "PostalAddress", addressCountry: "TG" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="bg-void text-pearl font-body antialiased overflow-x-hidden">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-void"
        >
          Aller au contenu · Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <I18nProvider><MotionProvider>
          <ScrollProgress />
          <Navbar />
          <main className="relative pt-20 md:pt-32">{children}</main>
          <Footer />
          <ProsperAI />
        </MotionProvider></I18nProvider>
      </body>
    </html>
  );
}