import {
  IconArrowRight,
  IconBook,
  IconBriefcase,
  IconBuilding,
  IconHome,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getCourses } from "@/services/coursesService";
import { getInternships } from "@/services/internshipsService";
import { getJobs } from "@/services/jobsService";

type CommandSearchModalProps = {
  open: boolean;
  onClose: () => void;
};

const QUICK_PAGES = [
  { label: "Home", path: "/", desc: "Landing overview & trending roles", icon: IconHome },
  { label: "Internships", path: "/internships", desc: "Browse all 25+ internships", icon: IconBuilding },
  { label: "Fresher Jobs", path: "/jobs", desc: "Explore entry-level full-time roles", icon: IconBriefcase },
  { label: "Courses", path: "/courses", desc: "Certified & placement guarantee tracks", icon: IconBook },
];

export default function CommandSearchModal({ open, onClose }: CommandSearchModalProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { data: internships } = useAsyncResource(
    signal => (open ? getInternships(undefined, signal) : Promise.resolve([])),
    [open],
  );
  const { data: jobs } = useAsyncResource(
    signal => (open ? getJobs(undefined, signal) : Promise.resolve([])),
    [open],
  );
  const { data: courses } = useAsyncResource(
    signal => (open ? getCourses(signal) : Promise.resolve([])),
    [open],
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const items: Array<{ label: string; sub: string; path: string; kind: string }> = [];

    (internships ?? [])
      .filter(i => `${i.hint} ${i.title} ${i.country}`.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach(i =>
        items.push({
          label: i.hint,
          sub: `${i.title} · ${i.country} · $${i.salary}/mo`,
          path: `/internships/${i.id}`,
          kind: "Internship",
        }),
      );

    (jobs ?? [])
      .filter(j => `${j.hint} ${j.title} ${j.country}`.toLowerCase().includes(q))
      .slice(0, 4)
      .forEach(j =>
        items.push({
          label: j.hint,
          sub: `${j.title} · ${j.country} · $${j.minSalary}-${j.maxSalary}/mo`,
          path: `/jobs/${j.id}`,
          kind: "Job",
        }),
      );

    (courses ?? [])
      .filter(c => c.title.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach(c =>
        items.push({
          label: c.title,
          sub: `${c.time} weeks · ★ ${c.rate}`,
          path: `/courses/${c.id}`,
          kind: "Course",
        }),
      );

    return items;
  }, [query, internships, jobs, courses]);

  if (!open) return null;

  function go(path: string) {
    setQuery("");
    onClose();
    navigate(path);
  }

  return (
    <div
      className="ns-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={onClose}>
      <div className="ns-modal" onClick={e => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            borderBottom: "1px solid var(--ns-border)",
          }}>
          <IconSearch size={18} style={{ color: "var(--ns-text-muted)" }} />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search internships, jobs, courses, or pages..."
            style={{
              flex: 1,
              border: 0,
              background: "transparent",
              color: "var(--ns-text)",
              fontSize: 15,
              outline: "none",
            }}
          />
          <button type="button" className="ns-btn ns-btn-ghost" onClick={onClose} style={{ padding: "4px 10px", fontSize: 12 }}>
            Esc
          </button>
        </div>

        <div style={{ maxHeight: 360, overflowY: "auto", padding: 10 }}>
          {!query.trim() ? (
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ns-text-muted)", padding: "4px 8px", textTransform: "uppercase" }}>
                Quick Navigation
              </div>
              {QUICK_PAGES.map(p => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.path}
                    type="button"
                    onClick={() => go(p.path)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      border: 0,
                      borderRadius: 8,
                      background: "transparent",
                      color: "var(--ns-text)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon size={17} style={{ color: "var(--ns-primary)" }} />
                      <span>
                        <strong style={{ display: "block", fontSize: 14 }}>{p.label}</strong>
                        <span style={{ fontSize: 12, color: "var(--ns-text-muted)" }}>{p.desc}</span>
                      </span>
                    </span>
                    <IconArrowRight size={15} style={{ color: "var(--ns-text-muted)" }} />
                  </button>
                );
              })}
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: 28, textAlign: "center", color: "var(--ns-text-muted)", fontSize: 14 }}>
              No matching internships, jobs, or courses found for &quot;{query}&quot;.
            </div>
          ) : (
            results.map(item => (
              <button
                key={`${item.kind}-${item.path}`}
                type="button"
                onClick={() => go(item.path)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 12px",
                  border: 0,
                  borderRadius: 8,
                  background: "transparent",
                  color: "var(--ns-text)",
                  cursor: "pointer",
                  textAlign: "left",
                }}>
                <span>
                  <strong style={{ display: "block", fontSize: 14 }}>{item.label}</strong>
                  <span style={{ fontSize: 12, color: "var(--ns-text-muted)" }}>{item.sub}</span>
                </span>
                <span className="ns-badge ns-badge--primary">{item.kind}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
