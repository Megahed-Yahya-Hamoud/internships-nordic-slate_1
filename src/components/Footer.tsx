import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--ns-surface)",
        borderTop: "1px solid var(--ns-border)",
        marginTop: 64,
        padding: "48px 0 28px",
      }}>
      <div className="ns-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: 28,
            marginBottom: 32,
          }}>
          <div>
            <Link to="/" className="ns-brand" style={{ marginBottom: 10 }}>
              <span className="ns-brand-dot" aria-hidden="true">I</span>
              <span>Internships</span>
            </Link>
            <p style={{ fontSize: 13, color: "var(--ns-text-muted)", margin: "10px 0 0" }}>
              Modern career discovery for verified internships, fresher roles, and industry-certified training programs.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: 13, textTransform: "uppercase", color: "var(--ns-text-muted)", marginBottom: 12 }}>
              Opportunities
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/internships" style={{ color: "var(--ns-text-secondary)" }}>All Internships</Link></li>
              <li><Link to="/jobs" style={{ color: "var(--ns-text-secondary)" }}>Fresher Jobs</Link></li>
              <li><Link to="/internships?country=Egypt" style={{ color: "var(--ns-text-secondary)" }}>Internships in Egypt</Link></li>
              <li><Link to="/internships?country=India" style={{ color: "var(--ns-text-secondary)" }}>Internships in India</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 13, textTransform: "uppercase", color: "var(--ns-text-muted)", marginBottom: 12 }}>
              Learning
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/courses" style={{ color: "var(--ns-text-secondary)" }}>Certification Courses</Link></li>
              <li><Link to="/big-courses" style={{ color: "var(--ns-text-secondary)" }}>Placement Guarantee</Link></li>
              <li><Link to="/courses/1" style={{ color: "var(--ns-text-secondary)" }}>Web Development</Link></li>
              <li><Link to="/courses/2" style={{ color: "var(--ns-text-secondary)" }}>Python Programming</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 13, textTransform: "uppercase", color: "var(--ns-text-muted)", marginBottom: 12 }}>
              Account
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><Link to="/login" style={{ color: "var(--ns-text-secondary)" }}>Log in</Link></li>
              <li><Link to="/register" style={{ color: "var(--ns-text-secondary)" }}>Create free account</Link></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid var(--ns-border)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 13,
            color: "var(--ns-text-muted)",
          }}>
          <span>&copy; {new Date().getFullYear()} Internships — Nordic Slate Edition</span>
          <span>Connected to verified career API</span>
        </div>
      </div>
    </footer>
  );
}
