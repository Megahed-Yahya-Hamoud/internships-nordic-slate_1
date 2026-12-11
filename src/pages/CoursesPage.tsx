import { IconClock } from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import { BigCourseCard, CourseCard } from "@/components/OpportunityCards";
import { CardsSkeleton, EmptyState, ErrorState } from "@/components/StateFeedback";
import { PLATFORM_STATS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses, getCourses } from "@/services/coursesService";
import { Course } from "@/types/models";

const COURSE_TABS: Array<{ id: string; label: string; match: (c: Course) => boolean }> = [
  { id: "all", label: "Most Popular", match: () => true },
  { id: "prog", label: "Programming", match: c => /web|python|c\+\+|android|programming/i.test(c.title) },
  { id: "biz", label: "Business & Finance", match: c => /marketing|excel|financial/i.test(c.title) },
  { id: "data", label: "Data Science & AI", match: c => /data|machine learning/i.test(c.title) },
];

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [secondsLeft, setSecondsLeft] = useState(3 * 24 * 3600 + 14 * 3600);

  const { data: courses, loading: loadCourses, error: errCourses, refetch: refCourses } =
    useAsyncResource(getCourses, []);
  const { data: bigCourses, loading: loadBig, error: errBig, refetch: refBig } =
    useAsyncResource(getBigCourses, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  const filteredCourses = useMemo(() => {
    const group = COURSE_TABS.find(t => t.id === activeTab) ?? COURSE_TABS[0];
    return (courses ?? []).filter(group.match);
  }, [courses, activeTab]);

  return (
    <div>
      <section className="ns-container" style={{ paddingTop: 40, paddingBottom: 24 }}>
        <span className="ns-badge ns-badge--primary" style={{ marginBottom: 12 }}>
          Learn, Practice &amp; Get Hired
        </span>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", marginBottom: 10 }}>
          Give the Best Start to Your Career
        </h1>
        <p style={{ color: "var(--ns-text-muted)", maxWidth: 620, marginBottom: 20 }}>
          Choose between flexible 4-8 week certification trainings or 4-12 month placement guarantee specializations.
        </p>

        <div
          className="ns-card"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 16px",
            background: "var(--ns-warning-bg)",
            color: "var(--ns-warning-fg)",
            borderColor: "transparent",
            fontWeight: 700,
            fontSize: 14,
          }}>
          <IconClock size={17} />
          <span>
            Seasonal scholarship offer ends in {pad(days)}d : {pad(hours)}h : {pad(mins)}m : {pad(secs)}s
          </span>
        </div>
      </section>

      <CompaniesMarquee title="Top companies hiring our graduates" />

      <section id="certifications" className="ns-container" style={{ paddingBottom: 48 }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Certification Courses (4-8 weeks)</h2>
        <div className="ns-chip-row" style={{ marginBottom: 20 }}>
          {COURSE_TABS.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`ns-chip${activeTab === tab.id ? " active" : ""}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {loadCourses && <CardsSkeleton count={3} />}
        {!loadCourses && errCourses && <ErrorState message={errCourses} onRetry={refCourses} />}
        {!loadCourses && !errCourses && filteredCourses.length === 0 && (
          <EmptyState title="No courses in this category" />
        )}
        {!loadCourses && !errCourses && filteredCourses.length > 0 && (
          <div className="ns-grid-3">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} item={course} />
            ))}
          </div>
        )}
      </section>

      <section id="placement-tracks" className="ns-container" style={{ paddingBottom: 48 }}>
        <h2 style={{ fontSize: 24, marginBottom: 6 }}>Placement Guarantee Courses (4-12 months)</h2>
        <p style={{ margin: "0 0 18px", color: "var(--ns-text-muted)", fontSize: 14 }}>
          100% refund if not hired · Industry-level portfolio projects · Mock interviews
        </p>

        {loadBig && <CardsSkeleton count={3} />}
        {!loadBig && errBig && <ErrorState message={errBig} onRetry={refBig} />}
        {!loadBig && !errBig && bigCourses && (
          <div className="ns-grid-3">
            {bigCourses.map(item => (
              <BigCourseCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      <section className="ns-container" style={{ paddingBottom: 24 }}>
        <div className="ns-grid-4">
          {PLATFORM_STATS.map(s => (
            <div key={s.label} className="ns-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "var(--ns-primary)" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "var(--ns-text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
