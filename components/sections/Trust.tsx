export default function Trust() {
  const logos = ["Vanderstraeten & Co", "Elite Logistics", "NordTech Solutions", "Fresh & Co", "Ardenne Digital"];
  return (
    <section className="trust">
      <div className="container">
        <p className="trust__label">Des PME nous font confiance</p>
        <div className="trust__logos">
          {logos.map((name) => (
            <span key={name} className="trust__logo">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
