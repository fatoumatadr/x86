import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import AboutSection from "@/components/sections/AboutSection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import BentoProcess from "@/components/sections/BentoProcess";
import Stats from "@/components/sections/Stats";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "x84 — IA pour les PME",
  description:
    "Nous concevons et déployons des solutions IA sur mesure pour les PME. Stratégie, implémentation et résultats concrets.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <AboutSection
        heading={
          <>
            Votre partenaire IA,<br />ancré dans la <em className="serif-accent">réalité</em> des PME.
          </>
        }
        text="x84 accompagne les PME dans leur transformation IA. Pas de jargon inutile, pas de solutions surdimensionnées. Nous livrons des outils concrets qui s'intègrent à votre quotidien et génèrent des résultats mesurables dès les premières semaines."
        subtext="Pragmatique. Accessible. Conçu pour votre réalité."
        image="/images/vr-immersion.png"
        imageAlt="Immersion dans l'intelligence artificielle"
      />
      <ServicesGrid variant="home" />
      <BentoProcess />
      <Stats />
      <CTA
        heading={
          <>
            Prêt à faire entrer<br />votre PME dans l&apos;ère de l&apos;<em className="serif-accent">IA</em>&nbsp;?
          </>
        }
      />
    </>
  );
}
