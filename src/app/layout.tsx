import "./globals.css";
import { I18nProvider } from "@/i18n/I18nContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProsperAI } from "@/components/layout/ProsperAI";

export const metadata = {
  title: "ALAGBO Amour Prosper — Développeur & Créateur de produits numériques",
  description:
    "Découvrez les projets, réalisations et expérimentations d'ALAGBO Amour Prosper, développeur et créateur de solutions numériques.",
  openGraph: {
    title: "ALAGBO Amour Prosper — Développeur & Créateur de produits numériques",
    description:
      "Découvrez les projets, réalisations et expérimentations d'ALAGBO Amour Prosper, développeur et créateur de solutions numériques.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-void text-pearl font-body antialiased overflow-x-hidden">
        <I18nProvider>
          <Navbar />
          <main className="relative pt-20 md:pt-32">{children}</main>
          <Footer />
          <ProsperAI />
        </I18nProvider>
      </body>
    </html>
  );
}

