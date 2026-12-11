import { BigCourseCard } from "@/components/OpportunityCards";
import { CardsSkeleton, EmptyState, ErrorState } from "@/components/StateFeedback";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getBigCourses } from "@/services/coursesService";

export default function BigCoursesPage() {
  const { data: bigCourses, loading, error, refetch } = useAsyncResource(getBigCourses, []);

  return (
    <div className="ns-container" style={{ paddingTop: 32 }}>
      <div style={{ marginBottom: 24 }}>
        <span className="ns-badge ns-badge--warning" style={{ marginBottom: 10 }}>
          100% Refund Guarantee
        </span>
        <h1 style={{ fontSize: 32, marginBottom: 6 }}>Placement Guarantee Courses</h1>
        <p style={{ margin: 0, color: "var(--ns-text-muted)", maxWidth: 640 }}>
          Intensive 4-12 month career tracks with live mentorship, portfolio projects, and guaranteed placement support.
        </p>
      </div>

      {loading && <CardsSkeleton count={4} />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!bigCourses || bigCourses.length === 0) && (
        <EmptyState title="No placement tracks available right now" />
      )}
      {!loading && !error && bigCourses && bigCourses.length > 0 && (
        <div className="ns-grid-3">
          {bigCourses.map(item => (
            <BigCourseCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
