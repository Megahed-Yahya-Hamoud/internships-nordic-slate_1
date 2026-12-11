import { PARTNER_COMPANIES } from "@/data/staticContent";

export default function CompaniesMarquee({
  title = "Trusted by leading hiring partners",
}: {
  title?: string;
}) {
  const repeated = [...PARTNER_COMPANIES, ...PARTNER_COMPANIES];

  return (
    <section aria-label={title} style={{ margin: "40px 0" }}>
      <div className="ns-container" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, margin: 0, textAlign: "center", color: "var(--ns-text-secondary)" }}>
          {title}
        </h2>
      </div>
      <div className="ns-marquee-wrap">
        <div className="ns-marquee-track">
          {repeated.map((company, idx) => (
            <img
              key={`${company.name}-${idx}`}
              src={company.logo}
              alt={company.name}
              loading="lazy"
              className="ns-marquee-logo"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
