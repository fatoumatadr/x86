import type { Metadata } from "next";
import HeroSmall from "@/components/sections/HeroSmall";
import ServicesGrid from "@/components/sections/ServicesGrid";
import BentoProcess from "@/components/sections/BentoProcess";
import CTA from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services — x84",
  description:
    "De l'audit initial au déploiement, nous couvrons l'ensemble de vos besoins IA avec des solutions adaptées à votre taille et votre budget.",
};

export default function ServicesPage() {
  return (
    <>
      <HeroSmall
        label="Services"
        title={
          <>
            Des solutions IA <em className="serif-accent">concrètes</em><br />pour chaque métier de votre PME.
          </>
        }
        subtitle="De l'audit initial au déploiement, nous couvrons l'ensemble de vos besoins IA avec des solutions adaptées à votre taille et votre budget."
        image="/images/vr-portrait.png"
        imageAlt="Vision futuriste de l'intelligence artificielle"
      />
      <ServicesGrid variant="services" />
      <BentoProcess />
      <CTA
        heading={
          <>
            Un projet en tête ?<br /><em className="serif-accent">Parlons</em>-en.
          </>
        }
      />
    </>
  );
}
