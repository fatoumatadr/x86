import type { Metadata } from "next";
import HeroSmall from "@/components/sections/HeroSmall";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact — x84",
  description:
    "Un projet, une question, une idée ? Premier diagnostic gratuit. Nous vous répondons sous 24 heures.",
};

export default function ContactPage() {
  return (
    <>
      <HeroSmall
        label="Contact"
        title={
          <>
            Parlons de votre PME<br />et de ses <em className="serif-accent">opportunités</em> IA.
          </>
        }
        subtitle="Un projet, une question, une idée ? Premier diagnostic gratuit. Nous vous répondons sous 24 heures."
        image="/images/tech-data.avif"
        imageAlt="Technologies et données"
      />
      <ContactForm />
    </>
  );
}
