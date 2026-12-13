import SafeImage from "@/components/SafeImage";
import { IconArrowRight, IconFlame } from "@tabler/icons-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CompaniesMarquee from "@/components/CompaniesMarquee";
import {
  BigCourseCard,
  CourseCard,
  InternshipCard,
  JobCard,
} from "@/components/OpportunityCards";
import { CardsSkeleton, EmptyState, ErrorState } from "@/components/StateFeedback";
import { PLATFORM_STATS } from "@/data/staticContent";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses, getCourses } from "@/services/coursesService";
import { getTrending } from "@/services/homeService";
import { getInternships } from "@/services/internshipsService";
import { getJobs } from "@/services/jobsService";
import { getCategories } from "@/services/taxonomyService";

export default function HomePage() {
  const [internCat, setInternCat] = useState("All");
  const [jobCat, setJobCat] = useState("All");

  const { data: trending, loading: loadTrend, error: errTrend, refetch: refTrend } =
    useAsyncResource(getTrending, []);
  const { data: categories } = useAsyncResource(getCategories, []);
  const { data: internships, loading: loadInt, error: errInt, refetch: refInt } =
    useAsyncResource(signal => getInternships(undefined, signal), []);
  const { data: jobs, loading: loadJobs, error: errJobs, refetch: refJobs } =
    useAsyncResource(signal => getJobs(undefined, signal), []);
  const { data: courses, loading: loadCourses, error: errCourses, refetch: refCourses } =
    useAsyncResource(getCourses, []);
  const { data: bigCourses, loading: loadBig, error: errBig, refetch: refBig } =
    useAsyncResource(getBigCourses, []);

  const catOptions = useMemo(() => ["All", ...(categories ?? [])], [categories]);

  const visibleInternships = useMemo(() => {
    const list = internships ?? [];
    const filtered = internCat === "All" ? list : list.filter(i => i.category === internCat);
    return filtered.slice(0, 6);
  }, [internships, internCat]);

  const visibleJobs = useMemo(() => {
    const list = jobs ?? [];
    const filtered = jobCat === "All" ? list : list.filter(j => j.category === jobCat);
    return filtered.slice(0, 6);
  }, [jobs, jobCat]);

  return (
    <div>
      {/* Minimal SaaS Hero */}
      <section className="ns-container" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <span className="ns-badge ns-badge--primary" style={{ marginBottom: 14 }}>
          Verified Career Platform
        </span>
        <h1 style={{ fontSize: "clamp(30px, 4.5vw, 48px)", maxWidth: 740, lineHeight: 1.12, marginBottom: 14 }}>
          Launch your tech career with verified internships &amp; courses.
        </h1>
        <p style={{ color: "var(--ns-text-muted)", fontSize: 17, maxWidth: 600, marginBottom: 24 }}>
          Explore paid internships, entry-level fresher roles, and placement-guaranteed training tracks tailored to modern engineering teams.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link to="/internships" className="ns-btn ns-btn-primary">
            Explore Internships <IconArrowRight size={16} />
          </Link>
          <Link to="/jobs" className="ns-btn ns-btn-ghost">
            Browse Fresher Jobs
          </Link>
          <Link to="/courses" className="ns-btn ns-btn-ghost">
            Certified Courses
          </Link>
        </div>
      </section>

      {/* Trending Banners */}
      <section className="ns-container" style={{ paddingBottom: 40 }} aria-label="Trending programs">
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <IconFlame size={20} style={{ color: "#f97316" }} />
          <h2 style={{ margin: 0, fontSize: 22 }}>Trending on Internships</h2>
        </div>

        {loadTrend && <CardsSkeleton count={3} />}
        {!loadTrend && errTrend && <ErrorState message={errTrend} onRetry={refTrend} />}
        {!loadTrend && !errTrend && trending && (
          <div className="ns-grid-3">
            {trending.slice(0, 3).map(item => (
              <Link key={item.id} to={item.link} className="ns-card ns-card-interactive link-card" style={{ padding: 0, overflow: "hidden" }}>
                <SafeImage
                  src={item.img}
                  alt={`Trending highlight ${item.id}`}
                  loading="lazy"
                  className="link-card-img"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Latest Internships */}
      <section className="ns-container" style={{ paddingBottom: 48 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>Latest Internships</h2>
            <p style={{ margin: 0, color: "var(--ns-text-muted)", fontSize: 14 }}>Filter by popular categories or browse the full directory.</p>
          </div>
          <Link to="/internships" style={{ color: "var(--ns-primary)", fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
            View all internships <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="ns-chip-row" style={{ marginBottom: 18 }}>
          {catOptions.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setInternCat(cat)}
              className={`ns-chip${internCat === cat ? " active" : ""}`}>
              {cat}
            </button>
          ))}
        </div>

        {loadInt && <CardsSkeleton count={3} />}
        {!loadInt && errInt && <ErrorState message={errInt} onRetry={refInt} />}
        {!loadInt && !errInt && visibleInternships.length === 0 && (
          <EmptyState
            title="No internships in this category"
            actionLabel="Show all"
            onAction={() => setInternCat("All")}
          />
        )}
        {!loadInt && !errInt && visibleInternships.length > 0 && (
          <div className="ns-grid-3">
            {visibleInternships.map(item => (
              <InternshipCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Latest Jobs */}
      <section className="ns-container" style={{ paddingBottom: 48 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>Latest Fresher Jobs</h2>
            <p style={{ margin: 0, color: "var(--ns-text-muted)", fontSize: 14 }}>Entry-level engineering and product roles hiring immediately.</p>
          </div>
          <Link to="/jobs" style={{ color: "var(--ns-primary)", fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
            View all jobs <IconArrowRight size={15} />
          </Link>
        </div>

        <div className="ns-chip-row" style={{ marginBottom: 18 }}>
          {catOptions.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setJobCat(cat)}
              className={`ns-chip${jobCat === cat ? " active" : ""}`}>
              {cat}
            </button>
          ))}
        </div>

        {loadJobs && <CardsSkeleton count={3} />}
        {!loadJobs && errJobs && <ErrorState message={errJobs} onRetry={refJobs} />}
        {!loadJobs && !errJobs && visibleJobs.length === 0 && (
          <EmptyState
            title="No jobs in this category"
            actionLabel="Show all"
            onAction={() => setJobCat("All")}
          />
        )}
        {!loadJobs && !errJobs && visibleJobs.length > 0 && (
          <div className="ns-grid-3">
            {visibleJobs.map(item => (
              <JobCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Certification Courses */}
      <section className="ns-container" style={{ paddingBottom: 48 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>Certification Courses</h2>
            <p style={{ margin: 0, color: "var(--ns-text-muted)", fontSize: 14 }}>Fastest way to build job-ready projects and earn industry certificates.</p>
          </div>
          <Link to="/courses" style={{ color: "var(--ns-primary)", fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
            Explore courses <IconArrowRight size={15} />
          </Link>
        </div>

        {loadCourses && <CardsSkeleton count={3} />}
        {!loadCourses && errCourses && <ErrorState message={errCourses} onRetry={refCourses} />}
        {!loadCourses && !errCourses && courses && (
          <div className="ns-grid-3">
            {courses.slice(0, 6).map(c => (
              <CourseCard key={c.id} item={c} />
            ))}
          </div>
        )}
      </section>

      {/* Placement Guarantee Tracks */}
      <section className="ns-container" style={{ paddingBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>Placement Guarantee Courses</h2>
            <p style={{ margin: 0, color: "var(--ns-text-muted)", fontSize: 14 }}>4-12 month intensive specializations with guaranteed placement support.</p>
          </div>
          <Link to="/big-courses" style={{ color: "var(--ns-primary)", fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
            View all tracks <IconArrowRight size={15} />
          </Link>
        </div>

        {loadBig && <CardsSkeleton count={3} />}
        {!loadBig && errBig && <ErrorState message={errBig} onRetry={refBig} />}
        {!loadBig && !errBig && bigCourses && (
          <div className="ns-grid-3">
            {bigCourses.slice(0, 3).map(bc => (
              <BigCourseCard key={bc.id} item={bc} />
            ))}
          </div>
        )}
      </section>

      <CompaniesMarquee />

      {/* Stats & CTA */}
      <section className="ns-container" style={{ paddingBottom: 24 }}>
        <div className="ns-grid-4" style={{ marginBottom: 28 }}>
          {PLATFORM_STATS.map(stat => (
            <div key={stat.label} className="ns-card" style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--ns-primary)" }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: "var(--ns-text-muted)", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div
          className="ns-card"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            padding: "28px 32px",
            background: "var(--ns-primary-soft)",
            borderColor: "var(--ns-primary)",
          }}>
          <div>
            <h3 style={{ margin: "0 0 4px", fontSize: 22 }}>Ready to start applying?</h3>
            <p style={{ margin: 0, color: "var(--ns-text-secondary)", fontSize: 14 }}>
              Create a free student account to apply for internships, jobs, and enroll in certified trainings.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link to="/register" className="ns-btn ns-btn-primary">Register Now</Link>
            <Link to="/login" className="ns-btn ns-btn-ghost">Sign In</Link>
          </div>
        </div>
      </section>
    </div>
  );
}