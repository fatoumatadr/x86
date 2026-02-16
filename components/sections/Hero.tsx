import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__grid-bg"></div>
      <div className="hero__glow"></div>
      <div className="container hero__content">
        <div className="hero__badge">
          <span className="badge">
            <span className="badge__dot"></span>
            Nouveaux projets ouverts pour Q2 2026
          </span>
        </div>
        <h1 className="hero__title">
          L&apos;IA qui fait <em className="serif-accent">grandir</em>
          <br />
          les PME.
        </h1>
        <p className="hero__sub">
          Nous concevons et déployons des solutions IA sur mesure pour les PME.
          Stratégie, implémentation et résultats concrets, avec précision.
        </p>
        <div className="hero__ctas">
          <Link href="/contact" className="btn btn--primary btn--lg">
            Démarrer un projet <span className="btn__arrow">&rarr;</span>
          </Link>
          <Link href="/services" className="btn btn--glass btn--lg">
            Voir nos services
          </Link>
        </div>
        <div className="hero__proof">
          <div className="hero__proof-item">
            <strong>47+</strong> PME accompagnées
          </div>
          <div className="hero__proof-sep"></div>
          <div className="hero__proof-item">
            <strong>98%</strong> de rétention client
          </div>
          <div className="hero__proof-sep"></div>
          <div className="hero__proof-item">
            <strong>12</strong> secteurs d&apos;activité
          </div>
        </div>
      </div>
      <div className="hero__visual">
        <Image
          src="/images/code-laptop.jpg"
          alt="Environnement de développement IA"
          width={560}
          height={360}
          className="hero__visual-img"
          priority
        />
      </div>
    </section>
  );
}
