import type { Metadata } from "next";
import { inter, instrumentSerif, geistMono } from "@/lib/fonts";
import NoiseOverlay from "@/components/layout/NoiseOverlay";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "x84 — IA pour les PME",
  description:
    "Nous concevons et déployons des solutions IA sur mesure pour les PME. Stratégie, implémentation et résultats concrets.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <NoiseOverlay />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
