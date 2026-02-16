"use client";

import ScrollReveal from "@/components/interactive/ScrollReveal";

export default function ContactForm() {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact__grid">
          <ScrollReveal className="contact__form-wrap">
            <form className="contact-form" action="#" method="POST">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Nom</label>
                <input type="text" id="name" name="name" className="form-input" placeholder="Votre nom" required />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" id="email" name="email" className="form-input" placeholder="vous@entreprise.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="company" className="form-label">Entreprise</label>
                <input type="text" id="company" name="company" className="form-input" placeholder="Nom de votre PME" />
              </div>
              <div className="form-group">
                <label htmlFor="employees" className="form-label">Taille de l&apos;équipe</label>
                <select id="employees" name="employees" className="form-input" defaultValue="">
                  <option value="" disabled>Nombre d&apos;employés</option>
                  <option value="1-10">1 - 10 employés</option>
                  <option value="10-50">10 - 50 employés</option>
                  <option value="50-150">50 - 150 employés</option>
                  <option value="150+">150+ employés</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="budget" className="form-label">Budget estimatif</label>
                <select id="budget" name="budget" className="form-input" defaultValue="">
                  <option value="" disabled>Sélectionnez une fourchette</option>
                  <option value="5-10k">5k - 10k €</option>
                  <option value="10-25k">10k - 25k €</option>
                  <option value="25-50k">25k - 50k €</option>
                  <option value="50k+">50k+ €</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" name="message" className="form-input form-textarea" rows={5} placeholder="Décrivez votre besoin ou les défis de votre PME..." required></textarea>
              </div>
              <button type="submit" className="btn btn--primary btn--lg form-submit">
                Envoyer le message <span className="btn__arrow">&rarr;</span>
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal className="contact__info">
            <div className="contact__info-block">
              <h3 className="mono-label mono-label--green">Email</h3>
              <a href="mailto:hello@x84.ai" className="contact__link">hello@x84.ai</a>
            </div>
            <div className="contact__info-block">
              <h3 className="mono-label mono-label--green">Téléphone</h3>
              <a href="tel:+32000000000" className="contact__link">+32 (0) 00 000 000</a>
            </div>
            <div className="contact__info-block">
              <h3 className="mono-label mono-label--green">Localisation</h3>
              <p className="text-body text-muted">Nous intervenons auprès de PME de tous secteurs.</p>
            </div>
            <div className="contact__info-block">
              <h3 className="mono-label mono-label--green">Langues</h3>
              <p className="text-body text-muted">Français, Nederlands, English</p>
            </div>
            <div className="contact__info-block">
              <h3 className="mono-label mono-label--green">Disponibilité</h3>
              <p className="text-body">
                <span className="badge">
                  <span className="badge__dot"></span>
                  Nouveaux projets ouverts pour Q2 2026
                </span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
