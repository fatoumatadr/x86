import ScrollReveal from "@/components/interactive/ScrollReveal";

export default function BentoProcess() {
  return (
    <section className="bento">
      <div className="container">
        <div className="section-header">
          <span className="mono-label">Processus</span>
          <h2 className="heading-lg">
            Construit comme un logiciel.<br />Livré comme par <em className="serif-accent">magie</em>.
          </h2>
        </div>
        <div className="bento__grid">
          <ScrollReveal className="bento__item bento__item--wide">
            <span className="mono-label mono-label--green">01</span>
            <h3>Diagnostic gratuit</h3>
            <p>Nous analysons vos processus, vos outils et vos données. En une semaine, vous recevez un rapport clair avec les opportunités IA les plus rentables pour votre PME.</p>
            <div className="bento__code">
              <code>$ x84 audit --scope=full --output=rapport.md</code>
            </div>
          </ScrollReveal>
          <ScrollReveal className="bento__item">
            <span className="mono-label mono-label--green">02</span>
            <h3>Solution sur mesure</h3>
            <p>Nous concevons une solution adaptée à votre budget et vos contraintes. Pas de superflu, uniquement ce qui crée de la valeur.</p>
          </ScrollReveal>
          <ScrollReveal className="bento__item">
            <span className="mono-label mono-label--green">03</span>
            <h3>Déploiement &amp; Formation</h3>
            <p>Nous déployons la solution et formons vos équipes. Vous restez autonomes, on reste disponibles.</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
