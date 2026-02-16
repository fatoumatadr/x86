import { ReactNode } from "react";
import Link from "next/link";

interface CTAProps {
  heading: ReactNode;
}

export default function CTA({ heading }: CTAProps) {
  return (
    <section className="cta">
      <div className="cta__glow"></div>
      <div className="container cta__inner">
        <h2 className="heading-lg">{heading}</h2>
        <p className="text-body text-muted">Premier diagnostic gratuit. Nous vous répondons sous 24 heures.</p>
        <div className="cta__actions">
          <Link href="/contact" className="btn btn--primary btn--lg">
            Demander un diagnostic gratuit <span className="btn__arrow">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
