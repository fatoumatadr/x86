import { ReactNode } from "react";
import Image from "next/image";

interface AboutSectionProps {
  heading: ReactNode;
  text: string;
  subtext: string;
  image?: string;
  imageAlt?: string;
}

export default function AboutSection({
  heading,
  text,
  subtext,
  image,
  imageAlt = "",
}: AboutSectionProps) {
  return (
    <section className="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            {image && (
              <div className="about__image">
                <Image
                  src={image}
                  alt={imageAlt}
                  width={520}
                  height={600}
                  className="about__img"
                />
              </div>
            )}
            <h2 className="heading-lg">{heading}</h2>
          </div>
          <div className="about__right">
            <p className="text-body">{text}</p>
            <p className="text-body text-muted">{subtext}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
