import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="ns-container" style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center" }}>
      <span className="ns-badge ns-badge--primary" style={{ marginBottom: 14 }}>404</span>
      <h1 style={{ fontSize: 34, marginBottom: 10 }}>Page not found</h1>
      <p style={{ color: "var(--ns-text-muted)", maxWidth: 440, margin: "0 auto 24px" }}>
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link to="/" className="ns-btn ns-btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
