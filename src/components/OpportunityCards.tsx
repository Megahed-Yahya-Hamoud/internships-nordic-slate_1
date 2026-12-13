import SafeImage from "./SafeImage";
import {
  IconArrowRight,
  IconBriefcase,
  IconCalendar,
  IconCash,
  IconMapPin,
  IconStar,
  IconTrendingUp,
  IconUsers,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { BigCourse, Course, Internship, Job } from "@/types/models";

export function InternshipCard({ item }: { item: Internship }) {
  return (
    <Link
      to={`/internships/${item.id}`}
      className="ns-card ns-card-interactive"
      style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div>
          <span className="ns-badge ns-badge--success" style={{ marginBottom: 8 }}>
            <IconTrendingUp size={13} /> Actively hiring
          </span>
          <h3 style={{ margin: "4px 0 2px", fontSize: 17 }}>{item.hint}</h3>
          <div style={{ fontSize: 13, color: "var(--ns-text-muted)", fontWeight: 500 }}>
            {item.title}
          </div>
        </div>
        <SafeImage
          src={item.img}
          alt={item.title}
          width={44}
          height={44}
          loading="lazy"
          style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 4, border: "1px solid var(--ns-border)" }}
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 13, color: "var(--ns-text-secondary)" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconMapPin size={15} style={{ color: "var(--ns-text-muted)" }} /> {item.country}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconCalendar size={15} style={{ color: "var(--ns-text-muted)" }} /> {item.time}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontWeight: 600 }}>
          <IconCash size={15} style={{ color: "var(--ns-primary)" }} /> ${item.salary}/mo
        </span>
      </div>

      <div
        style={{
          marginTop: "auto",
          paddingTop: 12,
          borderTop: "1px solid var(--ns-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
        }}>
        <span className="ns-badge ns-badge--neutral">{item.publication}</span>
        <span style={{ color: "var(--ns-primary)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
          View details <IconArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export function JobCard({ item }: { item: Job }) {
  return (
    <Link
      to={`/jobs/${item.id}`}
      className="ns-card ns-card-interactive"
      style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div>
          <span className="ns-badge ns-badge--primary" style={{ marginBottom: 8 }}>
            <IconBriefcase size={13} /> Fresher Job
          </span>
          <h3 style={{ margin: "4px 0 2px", fontSize: 17 }}>{item.hint}</h3>
          <div style={{ fontSize: 13, color: "var(--ns-text-muted)", fontWeight: 500 }}>
            {item.title}
          </div>
        </div>
        <SafeImage
          src={item.img}
          alt={item.title}
          width={44}
          height={44}
          loading="lazy"
          style={{ borderRadius: 8, objectFit: "contain", background: "#fff", padding: 4, border: "1px solid var(--ns-border)" }}
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 13, color: "var(--ns-text-secondary)" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconMapPin size={15} style={{ color: "var(--ns-text-muted)" }} /> {item.country}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <IconBriefcase size={15} style={{ color: "var(--ns-text-muted)" }} /> {item.experience}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontWeight: 600 }}>
          <IconCash size={15} style={{ color: "var(--ns-primary)" }} /> ${item.minSalary} - {item.maxSalary}/mo
        </span>
      </div>

      <div
        style={{
          marginTop: "auto",
          paddingTop: 12,
          borderTop: "1px solid var(--ns-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
        }}>
        <span className="ns-badge ns-badge--neutral">{item.publication}</span>
        <span style={{ color: "var(--ns-primary)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
          View job <IconArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

export function CourseCard({ item }: { item: Course }) {
  return (
    <Link
      to={`/courses/${item.id}`}
      className="ns-card ns-card-interactive"
      style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <SafeImage
        src={item.img}
        alt={item.title}
        loading="lazy"
        style={{ width: "100%", height: 150, objectFit: "cover", borderBottom: "1px solid var(--ns-border)" }}
      />
      <div style={{ padding: 18, display: "flex", flexDirection: "column", flex: 1, gap: 8 }}>
        <span style={{ fontSize: 12, color: "var(--ns-text-muted)", fontWeight: 600 }}>
          {item.time} Weeks · Certified Training
        </span>
        <h3 style={{ margin: 0, fontSize: 17 }}>{item.title}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ns-text-secondary)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontWeight: 600 }}>
            <IconStar size={14} style={{ color: "#f59e0b" }} /> {item.rate}
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <IconUsers size={14} style={{ color: "var(--ns-text-muted)" }} /> {item.student} learners
          </span>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, color: "var(--ns-primary)", fontSize: 13, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
          Know more <IconArrowRight size={14} />
        </div>
      </div>
    </Link>
  );
}

export function BigCourseCard({ item }: { item: BigCourse }) {
  return (
    <Link
      to={`/big-courses/${item.id}`}
      className="ns-card ns-card-interactive"
      style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <SafeImage
        src={item.img}
        alt={item.title}
        loading="lazy"
        style={{ width: "100%", height: 155, objectFit: "cover", borderBottom: "1px solid var(--ns-border)" }}
      />
      <div style={{ padding: 18, display: "flex", flexDirection: "column", flex: 1, gap: 8 }}>
        <span className="ns-badge ns-badge--warning" style={{ alignSelf: "flex-start" }}>
          {item.hint}
        </span>
        <h3 style={{ margin: 0, fontSize: 17 }}>{item.title}</h3>
        <div style={{ fontSize: 13, color: "var(--ns-text-secondary)", display: "flex", flexDirection: "column", gap: 4 }}>
          <span>Duration: {item.time} months</span>
          <span>Package: {item.price}</span>
          <span>{item.offer}</span>
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, color: "var(--ns-primary)", fontSize: 13, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
          Explore track <IconArrowRight size={14} />
        </div>
      </div>
    </Link>
  );
}