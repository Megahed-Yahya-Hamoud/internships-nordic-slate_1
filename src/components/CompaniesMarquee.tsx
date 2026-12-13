import SafeImage from "./SafeImage";
import { PARTNER_COMPANIES } from "@/data/staticContent";

export default function CompaniesMarquee({
  title = "Trusted by leading hiring partners",
}: {
  title?: string;
}) {
  // Two identical groups; the track slides by exactly one group's width,
  // so the second group takes the first one's place and the loop never shows a gap.
  // Each group repeats the logos if needed so it is always wider than the screen.
  const groups = [0, 1];
  const copies = Math.max(1, Math.ceil(24 / PARTNER_COMPANIES.length));
  const logos = Array.from({ length: copies }, () => PARTNER_COMPANIES).flat();

  return (
    <section aria-label={title} style={{ margin: "40px 0" }}>
      <div className="ns-container" style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, margin: 0, textAlign: "center", color: "var(--ns-text-secondary)" }}>
          {title}
        </h2>
      </div>
      <div className="ns-marquee-wrap">
        <div className="ns-marquee-track">
          {groups.map(g => (
            <div key={g} className="ns-marquee-group" aria-hidden={g === 1 ? true : undefined}>
              {logos.map((company, i) => (
                <SafeImage
                  key={`${g}-${i}-${company.name}`}
                  src={company.logo}
                  alt={g === 0 ? company.name : ""}
                  loading="eager"
                  className="ns-marquee-logo"
                  hideOnError
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}