import SafeImage from "@/components/SafeImage";
import {
  IconArrowLeft,
  IconBriefcase,
  IconCash,
  IconCheck,
  IconClock,
  IconMapPin,
  IconUsers,
} from "@tabler/icons-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getJobById } from "@/services/jobsService";

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const { data: job, loading, error, refetch } = useAsyncResource(
    signal => getJobById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${job?.hint}!`, "success");
    } else {
      showToast("Please register or log in to apply for this job.", "info");
      navigate("/register");
    }
  }

  return (
    <div className="ns-container" style={{ paddingTop: 28 }}>
      <Link
        to="/jobs"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ns-text-muted)", fontSize: 14, marginBottom: 18 }}>
        <IconArrowLeft size={16} /> Back to jobs
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !job) && (
        <ErrorState
          message={error || "Job details could not be loaded."}
          onRetry={refetch}
        />
      )}

      {!loading && !error && job && (
        <div className="ns-detail-layout">
          <div className="ns-card" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
              <div>
                <span className="ns-badge ns-badge--primary" style={{ marginBottom: 10 }}>
                  <IconBriefcase size={13} /> Fresher Job
                </span>
                <h1 style={{ fontSize: 28, margin: "4px 0" }}>{job.hint}</h1>
                <div style={{ fontSize: 16, color: "var(--ns-text-muted)", fontWeight: 500 }}>
                  {job.title}
                </div>
              </div>
              <SafeImage
                src={job.img}
                alt={job.title}
                width={64}
                height={64}
                style={{ borderRadius: 10, objectFit: "contain", background: "#fff", padding: 6, border: "1px solid var(--ns-border)" }}
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, padding: "16px 0", borderTop: "1px solid var(--ns-border)", borderBottom: "1px solid var(--ns-border)", marginBottom: 20, fontSize: 14 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconMapPin size={16} style={{ color: "var(--ns-text-muted)" }} /> {job.country}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconBriefcase size={16} style={{ color: "var(--ns-text-muted)" }} /> {job.experience}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
                <IconCash size={16} style={{ color: "var(--ns-primary)" }} /> ${job.minSalary} - ${job.maxSalary} /month
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <IconClock size={16} style={{ color: "var(--ns-text-muted)" }} /> {job.publication}
              </span>
            </div>

            <h3 style={{ fontSize: 17, marginBottom: 8 }}>About the job</h3>
            <ul style={{ color: "var(--ns-text-secondary)", fontSize: 14, paddingLeft: 20 }}>
              <li>Work with backend engineers to integrate frontend UI with RESTful APIs.</li>
              <li>Collaborate with designers and product leads to deliver accessible user experiences.</li>
              <li>Write clean, maintainable TypeScript and participate in code reviews.</li>
            </ul>

            <h3 style={{ fontSize: 17, marginTop: 22, marginBottom: 10 }}>Skills required</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
              {(job.skills ?? []).map(skill => (
                <span key={skill} className="ns-badge ns-badge--primary">{skill}</span>
              ))}
            </div>

            <h3 style={{ fontSize: 17, marginBottom: 10 }}>Compensation Breakdown</h3>
            <div className="ns-grid-2">
              <div className="ns-card" style={{ background: "var(--ns-surface-subtle)" }}>
                <div style={{ fontSize: 12, color: "var(--ns-text-muted)", fontWeight: 600 }}>PROBATION (3 MONTHS)</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>${job.minSalary} /month</div>
              </div>
              <div className="ns-card" style={{ background: "var(--ns-surface-subtle)" }}>
                <div style={{ fontSize: 12, color: "var(--ns-text-muted)", fontWeight: 600 }}>AFTER PROBATION</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>${job.maxSalary} /month</div>
              </div>
            </div>
          </div>

          <aside className="ns-card" style={{ position: "sticky", top: 84 }}>
            <h3 style={{ fontSize: 17, marginBottom: 14 }}>Job Overview</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "var(--ns-text-secondary)", marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Category</span>
                <strong>{job.category}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Experience</span>
                <strong>{job.experience}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Openings</span>
                <strong>20 positions</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Applicants</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <IconUsers size={14} /> 220+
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