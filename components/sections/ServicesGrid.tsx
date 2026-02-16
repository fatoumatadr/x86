import ScrollReveal from "@/components/interactive/ScrollReveal";
import Link from "next/link";

const homeDescs = [
  "Nous analysons vos processus et identifions les opportunités IA les plus rentables pour votre PME. Un plan d\u2019action clair et budgétisé.",
  "Libérez vos équipes des tâches répétitives. Facturation, saisie, tri de mails, relances clients... l\u2019IA s\u2019en charge.",
  "Anticipez la demande, optimisez vos stocks et prévoyez votre trésorerie grâce à des modèles adaptés à votre volume.",
  "Structurez et exploitez vos données clients, produits et opérations. Conforme RGPD, hébergé en Europe.",
  "Générez vos contenus, personnalisez vos campagnes emailing et optimisez votre visibilité grâce à l\u2019IA.",
  "Déployez un assistant IA pour répondre à vos clients 24h/24, en français et en néerlandais, sur votre site ou WhatsApp.",
  "Automatisez la saisie comptable, le rapprochement bancaire et la détection d\u2019anomalies. Compatible avec vos outils existants.",
  "Optimisez vos plannings, votre logistique et vos achats. Des workflows intelligents adaptés aux équipes de 5 à 250 personnes.",
];

const servicesDescs = [
  "Nous analysons vos processus et identifions les opportunités IA les plus rentables pour votre PME. Vous recevez un plan d\u2019action clair, budgétisé et priorisé.",
  "Facturation, saisie de données, tri de mails, relances clients, génération de documents... Libérez vos équipes des tâches répétitives.",
  "Anticipez la demande, optimisez vos stocks, prévoyez votre trésorerie. Des modèles prédictifs calibrés sur vos données réelles.",
  "Structurez et exploitez vos données clients, produits et opérations. Solutions conformes RGPD, hébergées en Europe.",
  "Génération de contenus, campagnes emailing personnalisées, SEO local, analyse de vos performances. L\u2019IA au service de votre visibilité.",
  "Assistant IA bilingue FR/NL pour votre site ou WhatsApp. Vos clients obtiennent des réponses instantanées, 24h/24.",
  "Saisie comptable automatique, rapprochement bancaire, détection d\u2019anomalies. Compatible Horus, Exact, BOB et autres logiciels courants.",
  "Plannings, logistique, achats, gestion RH. Des workflows intelligents adaptés aux équipes de 5 à 250 personnes.",
];

const icons = [
  // Audit & Stratégie IA
  <svg key="i1" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="7" height="7" rx="1.5"/>
    <rect x="11" y="2" width="7" height="7" rx="1.5"/>
    <rect x="2" y="11" width="7" height="7" rx="1.5"/>
    <rect x="11" y="11" width="7" height="7" rx="1.5"/>
  </svg>,
  // Automatisation des tâches
  <svg key="i2" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 10 L8 14 L16 6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="10" cy="10" r="8"/>
  </svg>,
  // Analyse prédictive
  <svg key="i3" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polyline points="3,15 7,10 11,12 17,5" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="14,5 17,5 17,8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  // Gestion des données
  <svg key="i4" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <ellipse cx="10" cy="6" rx="7" ry="3"/>
    <path d="M3 6v4c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/>
    <path d="M3 10v4c0 1.66 3.13 3 7 3s7-1.34 7-3v-4"/>
  </svg>,
  // IA & Marketing
  <svg key="i5" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 2L3 6v8l7 4 7-4V6l-7-4z"/>
    <path d="M3 6l7 4m0 0l7-4m-7 4v8"/>
  </svg>,
  // IA & Relation client
  <svg key="i6" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="4" width="16" height="12" rx="2"/>
    <path d="M2 8h16"/>
    <path d="M6 12h4"/>
  </svg>,
  // IA & Comptabilité
  <svg key="i7" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 2v16M2 10h16" strokeLinecap="round"/>
    <circle cx="10" cy="10" r="8"/>
    <path d="M14 6l-4 4-2-2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  // IA & Opérations
  <svg key="i8" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 4h12v12H4z" rx="1"/>
    <path d="M8 4v12M4 8h12M4 12h12"/>
  </svg>,
];

const titles = [
  "Audit & Stratégie IA",
  "Automatisation des tâches",
  "Analyse prédictive",
  "Gestion des données",
  "IA & Marketing",
  "IA & Relation client",
  "IA & Comptabilité",
  "IA & Opérations",
];

interface ServicesGridProps {
  variant?: "home" | "services";
}

export default function ServicesGrid({ variant = "home" }: ServicesGridProps) {
  const descs = variant === "services" ? servicesDescs : homeDescs;
  const showLinks = variant === "home";

  return (
    <section className="services">
      <div className="container">
        <div className="section-header">
          <span className="mono-label">Services</span>
          <h2 className="heading-lg">
            Des solutions IA <em className="serif-accent">concrètes</em> pour chaque besoin.
          </h2>
        </div>
        <div className="services__grid">
          {titles.map((title, i) => (
            <ScrollReveal key={title} className="card">
              <div className="card__icon">{icons[i]}</div>
              <h3 className="card__title">{title}</h3>
              <p className="card__desc">{descs[i]}</p>
              {showLinks && (
                <Link href="/services" className="card__link">
                  En savoir plus <span>&rarr;</span>
                </Link>
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
