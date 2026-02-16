import ScrollReveal from "@/components/interactive/ScrollReveal";

const values = [
  {
    title: "Proximité",
    desc: "Un interlocuteur unique, disponible et réactif. Nous parlons votre langue et comprenons votre marché.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 2L3 6v8l7 4 7-4V6l-7-4z"/>
        <path d="M3 6l7 4m0 0l7-4m-7 4v8"/>
      </svg>
    ),
  },
  {
    title: "Résultats rapides",
    desc: "Pas de projet qui s\u2019éternise. Nos solutions sont opérationnelles en quelques semaines, pas en quelques mois.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="10" cy="10" r="8"/>
        <path d="M10 6v4l3 3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Transparence totale",
    desc: "Prix clairs, calendrier précis, zéro surprise. Vous savez exactement où va votre investissement à chaque étape.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 10 L8 14 L16 6" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="10" r="8"/>
      </svg>
    ),
  },
  {
    title: "ROI mesurable",
    desc: "Chaque projet a des objectifs chiffrés dès le départ. Nous ne livrons pas de la technologie, nous livrons des gains concrets.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="3,15 7,10 11,12 17,5" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="14,5 17,5 17,8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ValuesGrid() {
  return (
    <section className="services">
      <div className="container">
        <div className="section-header">
          <span className="mono-label">Nos valeurs</span>
          <h2 className="heading-lg">Ce qui guide chacune de nos <em className="serif-accent">décisions</em>.</h2>
        </div>
        <div className="services__grid">
          {values.map((v) => (
            <ScrollReveal key={v.title} className="card">
              <div className="card__icon">{v.icon}</div>
              <h3 className="card__title">{v.title}</h3>
              <p className="card__desc">{v.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
