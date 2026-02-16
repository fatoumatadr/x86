import type { Metadata } from "next";
import HeroSmall from "@/components/sections/HeroSmall";
import AboutSection from "@/components/sections/AboutSection";
import ValuesGrid from "@/components/sections/ValuesGrid";
import Stats from "@/components/sections/Stats";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "À propos — x84",
  description:
    "x84 est né de la conviction que l'IA ne devrait pas être réservée aux grandes entreprises.",
};

export default function AboutPage() {
  return (
    <>
      <HeroSmall
        label="À propos"
        title={
          <>
            Construits pour<br />les <em className="serif-accent">PME</em>.
          </>
        }
        subtitle="x84 est né de la conviction que l'IA ne devrait pas être réservée aux grandes entreprises. Les PME méritent des solutions à leur mesure."
      />
      <AboutSection
        heading={
          <>
            Rendre l&apos;IA <em className="serif-accent">accessible</em><br />à toutes les PME.
          </>
        }
        text="Nous sommes une équipe d'ingénieurs et de consultants. Nous connaissons les réalités des PME : budgets maîtrisés, équipes polyvalentes, besoin de résultats rapides. C'est pour cela que nous concevons des solutions IA pragmatiques, qui s'intègrent à vos outils existants et génèrent un ROI mesurable."
        subtext="Pragmatique. Accessible. Conçu pour votre réalité."
        image="/images/work-desk.jpg"
        imageAlt="Professionnel travaillant avec des outils IA"
      />
      <ValuesGrid />
      <Stats />
      <CTA
        heading={
          <>
            Envie d&apos;en savoir plus ?<br /><em className="serif-accent">Discutons</em>.
          </>
        }
      />
    </>
  );
}
