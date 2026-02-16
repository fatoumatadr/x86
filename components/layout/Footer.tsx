import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" className="logo">
              <Image
                src="/x86/logo-x86.svg"
                alt="x84"
                width={90}
                height={30}
                className="logo__img"
              />
            </Link>
            <p className="footer__tagline">
              L&apos;IA qui fait grandir les PME.
            </p>
          </div>
          <div className="footer__cols">
            <div className="footer__col">
              <h5>Navigation</h5>
              <Link href="/services">Services</Link>
              <Link href="/about">À propos</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="footer__col">
              <h5>Contact</h5>
              <a href="mailto:hello@x84.ai">hello@x84.ai</a>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter / X</a>
            </div>
            <div className="footer__col">
              <h5>Légal</h5>
              <a href="#">Confidentialité</a>
              <a href="#">Mentions légales</a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; 2026 x84. Tous droits réservés.</p>
          <p className="footer__status">
            <span className="badge__dot badge__dot--green"></span>
            Disponible pour nouveaux projets
          </p>
        </div>
      </div>
    </footer>
  );
}
