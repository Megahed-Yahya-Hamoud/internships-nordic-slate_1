import SafeImage from "@/components/SafeImage";
import {
  IconArrowLeft,
  IconCheck,
  IconClock,
  IconMedal,
  IconStar,
  IconUsers,
} from "@tabler/icons-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DetailSkeleton, ErrorState } from "@/components/StateFeedback";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { STUDENT_REVIEWS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { registerUser } from "@/services/authService";
import { getCourseById } from "@/services/coursesService";

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: course, loading, error, refetch } = useAsyncResource(
    signal => getCourseById(id || "", signal),
    [id],
  );

  async function handleInlineSignup(e: React.FormEvent) {
    e.preventDefault();
    if (username.trim().length < 4 || !email.includes("@") || password.length < 6) {
      showToast("Please enter a valid username, email, and password (6+ chars).", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Passwords do not match.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await registerUser({ username: username.trim(), email: email.trim(), password });
      showToast("Account created! Please log in to enroll.", "success");
      navigate("/login");
    } catch {
      showToast("Registration failed. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="ns-container" style={{ paddingTop: 28 }}>
      <Link
        to="/courses"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ns-text-muted)", fontSize: 14, marginBottom: 18 }}>
        <IconArrowLeft size={16} /> Back to courses
      </Link>

      {loading && <DetailSkeleton />}
      {!loading && (error || !course) && (
        <ErrorState
          message={error || "Course details could not be loaded."}
          onRetry={refetch}
        />
      )}

      {!loading && !error && course && (
        <>
          <div className="ns-detail-layout" style={{ marginBottom: 32 }}>
            <div className="ns-card" style={{ padding: 28 }}>
              <span className="ns-badge ns-badge--warning" style={{ marginBottom: 12 }}>
                <IconMedal size={13} /> Certified Online Training
              </span>
              <h1 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", margin: "0 0 10px" }}>
                {course.title}
              </h1>
              <p style={{ color: "var(--ns-text-secondary)", fontSize: 16, marginBottom: 20 }}>
                Master {course.title} through hands-on assignments, real-world capstone projects, and placement preparation.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 24 }}>
                <span className="ns-badge ns-badge--neutral">
                  <IconStar size={14} style={{ color: "#f59e0b" }} /> {course.rate} Rating
                </span>
                <span className="ns-badge ns-badge--neutral">
                  <IconUsers size={14} /> {course.student} Learners
                </span>
                <span className="ns-badge ns-badge--neutral">
                  <IconClock size={14} /> {course.time} Weeks (1 hr/day)
                </span>
              </div>

              <h3 style={{ fontSize: 18, marginBottom: 12 }}>Course Highlights</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12, marginBottom: 24 }}>
                {[
                  "Learn online at your schedule",
                  "Mobile friendly curriculum",
                  "Placement assistance included",
                  "Official certificate of training",
                  "5 assignments & 1 capstone project",
                  "1:1 doubt solving Q&A forum",
                ].map(item => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: 10,
                      borderRadius: 8,
                      background: "var(--ns-surface-subtle)",
                      fontSize: 13,
                      fontWeight: 500,
                    }}>
                    <IconCheck size={16} style={{ color: "var(--ns-primary)", flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {course.img2 && (
                <div style={{ textAlign: "center", paddingTop: 10 }}>
                  <SafeImage
                    src={course.img2}
                    alt={`Why learn ${course.title}`}
                    loading="lazy"
                    style={{ maxWidth: "100%", maxHeight: 260, objectFit: "contain", borderRadius: 10 }}
                  />
                </div>
              )}
            </div>

            <aside className="ns-card" style={{ position: "sticky", top: 84 }}>
              {isAuthenticated ? (
                <div>
                  <span className="ns-badge ns-badge--success" style={{ marginBottom: 10 }}>
                    Ready to Enroll
                  </span>
                  <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
                    $120{" "}
                    <del style={{ fontSize: 15, color: "var(--ns-text-muted)", fontWeight: 500 }}>
                      $150
                    </del>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--ns-text-muted)", marginBottom: 18 }}>
                    Includes lifetime video access &amp; free placement prep training.
                  </p>
                  <button
                    type="button"
                    className="ns-btn ns-btn-primary"
                    style={{ width: "100%", padding: "11px 16px" }}
                    onClick={() => showToast(`Successfully enrolled in ${course.title}!`, "success")}>
                    Enroll Now
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInlineSignup}>
                  <h3 style={{ fontSize: 17, marginBottom: 4 }}>Sign up to enroll</h3>
                  <p style={{ fontSize: 12, color: "var(--ns-text-muted)", marginBottom: 14 }}>
                    Create your free account to unlock enrollment.
                  </p>
                  <div className="ns-field">
                    <label className="ns-label" htmlFor="cd-user">Username</label>
                    <input id="cd-user" className="ns-input" value={username} onChange={e => setUsername(e.target.value)} required placeholder="Username" />
                  </div>
                  <div className="ns-field">
                    <label className="ns-label" htmlFor="cd-email">Email</label>
                    <input id="cd-email" className="ns-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
                  </div>
                  <div className="ns-field">
                    <label className="ns-label" htmlFor="cd-pass">Password</label>
                    <input id="cd-pass" className="ns-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="6+ characters" />
                  </div>
                  <div className="ns-field">
                    <label className="ns-label" htmlFor="cd-conf">Confirm Password</label>
                    <input id="cd-conf" className="ns-input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required placeholder="Repeat password" />
                  </div>
                  <button type="submit" className="ns-btn ns-btn-primary" disabled={submitting} style={{ width: "100%" }}>
                    {submitting ? "Creating account..." : "Register & Continue"}
                  </button>
                  <div style={{ textAlign: "center", fontSize: 13, marginTop: 12, color: "var(--ns-text-muted)" }}>
                    Already registered? <Link to="/login" style={{ color: "var(--ns-primary)", fontWeight: 600 }}>Log in</Link>
                  </div>
                </form>
              )}
            </aside>
          </div>

          <section style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, marginBottom: 16 }}>Student Reviews (4.5 / 5.0)</h2>
            <div className="ns-grid-4">
              {STUDENT_REVIEWS.map(r => (
                <div key={r.id} className="ns-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <SafeImage src={r.avatar} alt={r.name} width={36} height={36} style={{ borderRadius: "50%" }} loading="lazy" />
                    <div>
                      <strong style={{ fontSize: 14, display: "block" }}>{r.name}</strong>
                      <span style={{ fontSize: 11, color: "var(--ns-text-muted)" }}>{r.timeAgo}</span>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--ns-text-secondary)" }}>{r.quote}</p>
                  <div style={{ marginTop: "auto", fontSize: 12, fontWeight: 700, color: "#f59e0b" }}>★ {r.rating.toFixed(1)}</div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}