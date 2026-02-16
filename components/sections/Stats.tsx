"use client";

import StatCounter from "@/components/interactive/StatCounter";

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <StatCounter target={47} suffix="+" label="PME accompagnées" />
          <StatCounter target={12} suffix="" label="Secteurs d'activité" />
          <StatCounter target={98} suffix="%" label="Rétention client" />
          <StatCounter target={35} suffix="%" label="Gain de productivité moyen" />
        </div>
      </div>
    </section>
  );
}
