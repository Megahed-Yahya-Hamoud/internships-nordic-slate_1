import SafeImage from "@/components/SafeImage";
import { IconArrowLeft, IconCheck, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { BIG_COURSE_FAQS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourseById } from "@/services/coursesService";

export default function BigCourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<string | null>(BIG_COURSE_FAQS[0].id);

  const { data: track, loading, error, refetch } = useAsyncResource(
    signal => getBigCourseById(id || "", signal),
    [id],
  );

  function handleApply() {
    if (isAuthenticated) {
      showToast(`Application submitted for ${track?.title}!`, "success");
    } else {
      showToast("Please create an account or log in to apply.", "info");
      navigate("/register");
    }
  }

  return (
    <div>
      <div className="ns-container" style={{ paddingTop: 28 }}>
        <Link
          to="/big-courses"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ns-text-muted)", fontSize: 14, marginBottom: 18 }}>
          <IconArrowLeft size={16} /> Back to placement tracks
        </Link>

        {loading && <DetailSkeleton />}
        {!loading && (error || !track) && (
          <ErrorState
            message={error || "Placement course details could not be loaded."}
            onRetry={refetch}
          />
        )}

        {!loading && !error && track && (
          <>
            <div
              className="ns-card ns-split-hero"
              style={{
                padding: "clamp(20px, 3vw, 32px)",
                marginBottom: 24,
              }}>
              <div>
                <span className="ns-badge ns-badge--warning" style={{ marginBottom: 12 }}>
                  Placement Guarantee Course
                </span>
                <h1 style={{ fontSize: "clamp(26px, 3.5vw, 38px)", margin: "0 0 10px" }}>
                  {track.title}
                </h1>
                <p style={{ color: "var(--ns-text-secondary)", fontSize: 16, marginBottom: 18 }}>
                  {track.hint} · {track.price} · {track.offer}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                  <button type="button" className="ns-btn ns-btn-primary" onClick={handleApply} style={{ padding: "11px 20px" }}>
                    <IconCheck size={17} /> Apply Now ($150)
                  </button>
                  <span style={{ fontSize: 13, color: "var(--ns-text-muted)" }}>
                    Duration: <strong>{track.time} months</strong> · 100% refund guarantee
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <SafeImage
                  src={track.img2 || track.img}
                  alt={track.title}
                  style={{ maxWidth: "100%", maxHeight: 240, objectFit: "contain", borderRadius: 12 }}
                />
              </div>
            </div>

            <div className="ns-grid-4" style={{ marginBottom: 32 }}>
              {[
                { label: "Learning Content", val: "500+ hours" },
                { label: "Structured Modules", val: "9 courses" },
                { label: "Real Projects", val: "5 capstones" },
                { label: "Assignments", val: "15+ graded" },
              ].map(m => (
                <div key={m.label} className="ns-card" style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "var(--ns-primary)" }}>{m.val}</div>
                  <div style={{ fontSize: 13, color: "var(--ns-text-muted)" }}>{m.label}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <CompaniesMarquee title="Top companies hiring from our Placement Guarantee tracks" />

      <section className="ns-container" style={{ maxWidth: 860, paddingBottom: 24 }}>
        <h2 style={{ fontSize: 24, marginBottom: 16 }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {BIG_COURSE_FAQS.map(faq => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="ns-card" style={{ padding: 0, overflow: "hidden" }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 20px",
                    border: 0,
                    background: "transparent",
                    color: "var(--ns-text)",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    textAlign: "left",
                  }}>
                  <span>{faq.question}</span>
                  <IconChevronDown
                    size={18}
                    style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}
                  />
                </button>
                {isOpen && (
                  <div style={{ padding: "0 20px 16px", fontSize: 14, color: "var(--ns-text-secondary)" }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}