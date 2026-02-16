import { ReactNode } from "react";
import Image from "next/image";

interface HeroSmallProps {
  label: string;
  title: ReactNode;
  subtitle: string;
  image?: string;
  imageAlt?: string;
}

export default function HeroSmall({
  label,
  title,
  subtitle,
  image,
  imageAlt = "",
}: HeroSmallProps) {
  return (
    <section className="hero hero--sm">
      <div className="hero__glow"></div>
      <div className="container hero__content">
        <span className="mono-label">{label}</span>
        <h1 className="hero__title">{title}</h1>
        <p className="hero__sub">{subtitle}</p>
      </div>
      {image && (
        <div className="hero__visual">
          <Image
            src={image}
            alt={imageAlt}
            width={560}
            height={360}
            className="hero__visual-img"
            priority
          />
        </div>
      )}
    </section>
  );
}
