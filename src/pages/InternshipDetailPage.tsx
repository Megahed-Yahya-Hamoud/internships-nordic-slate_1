import SafeImage from "@/components/SafeImage";
import {
  IconArrowLeft,
  IconCalendar,
  IconCash,
  IconCheck,
  IconClock,
  IconMapPin,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getInternshipById } from "@/services/internshipsService";

export default function InternshipDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const { data: intern, loading, error, refetch } = useAsyncResource(
    signal => getInternshipById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${intern?.hint}!`, "success");
    } else {
      showToast("Please register or log in to apply for this internship.", "info");
      navigate("/register");
    }
  }

  return (
    <div className="ns-container" style={{ paddingTop: 28 }}>
      <Link
        to="/internships"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ns-text-muted)", fontSize: 14, marginBottom: 18 }}>
        <IconArrowLeft size={16} /> Back to internships
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !intern) && (
        <ErrorState
          message={error || "Internship details could not be loaded."}
          onRetry={refetch}
        />
      )}

      {!loading && !error && intern && (
        <div className="ns-detail-layout">
          <div className="ns-card" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
              <div>
                <span className="ns-badge ns-badge--success" style={{ marginBottom: 10 }}>
                  <IconTrendingUp size={13} /> Actively hiring
                </span>
                <h1 style={{ fontSize: 28, margin: "4px 0" }}>{intern.hint}</h1>
                <div style={{ fontSize: 16, color: "var(--ns-text-muted)", fontWeight: 500 }}>
                  {intern.title}
                </div>
              </div>
              <SafeImage
                src={intern.img}
                alt={intern.title}
                width={64}
                height={64}
                style={{ borderRadius: 10, objectFit: "contain", background: "#fff", padding: 6, border: "1px solid var(--ns-border)" }}
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, padding: "16px 0", borderTop: "1px solid var(--ns-border)", borderBottom: "1px solid var(--ns-border)", marginBottom: 20, fontSize: 14 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconMapPin size={16} style={{ color: "var(--ns-text-muted)" }} /> {intern.country}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconCalendar size={16} style={{ color: "var(--ns-text-muted)" }} /> {intern.time}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
                <IconCash size={16} style={{ color: "var(--ns-primary)" }} /> ${intern.salary} /month
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconClock size={16} style={{ color: "var(--ns-text-muted)" }} /> {intern.publication}
              </span>
            </div>

            <h3 style={{ fontSize: 17, marginBottom: 8 }}>About the internship</h3>
            <p style={{ color: "var(--ns-text-secondary)", fontSize: 14, marginTop: 0 }}>
              Selected intern&apos;s day-to-day responsibilities include:
            </p>
            <ul style={{ color: "var(--ns-text-secondary)", fontSize: 14, paddingLeft: 20 }}>
              <li>Mentor projects of engineering students and assist with technical roadblocks.</li>
              <li>Debug and improve existing production web and mobile features.</li>
              <li>Collaborate with engineering leads to build and document modular components.</li>
            </ul>

            <h3 style={{ fontSize: 17, marginTop: 22, marginBottom: 10 }}>Skills required</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {(intern.skills ?? []).map(skill => (
                <span key={skill} className="ns-badge ns-badge--primary">{skill}</span>
              ))}
            </div>

            <h3 style={{ fontSize: 17, marginBottom: 8 }}>Who can apply</h3>
            <ul style={{ color: "var(--ns-text-secondary)", fontSize: 14, paddingLeft: 20, marginBottom: 0 }}>
              <li>Available for the full duration of {intern.time}.</li>
              <li>Have relevant foundational skills and portfolio interest.</li>
              <li>Candidates looking to start or restart their tech career are welcome.</li>
            </ul>
          </div>

          <aside className="ns-card" style={{ position: "sticky", top: 84 }}>
            <h3 style={{ fontSize: 17, marginBottom: 14 }}>Application Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "var(--ns-text-secondary)", marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Category</span>
                <strong>{intern.category}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Start Date</span>
                <strong>Immediately</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Openings</span>
                <strong>3 positions</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Applicants</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <IconUsers size={14} /> 120+
                </span>
              </div>
            </div>

            <button
              type="button"
              className="ns-btn ns-btn-primary"
              onClick={handleApply}
              style={{ width: "100%", padding: "11px 16px" }}>
              <IconCheck size={17} /> Apply Now
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}