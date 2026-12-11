import { IconAlertCircle, IconInbox, IconRefresh } from "@tabler/icons-react";

export function CardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="ns-grid-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="ns-card">
          <div className="ns-skeleton" style={{ width: 95, height: 22, marginBottom: 12 }} />
          <div className="ns-skeleton" style={{ width: "75%", height: 20, marginBottom: 8 }} />
          <div className="ns-skeleton" style={{ width: "50%", height: 14, marginBottom: 18 }} />
          <div className="ns-skeleton" style={{ width: "100%", height: 12, marginBottom: 8 }} />
          <div className="ns-skeleton" style={{ width: "65%", height: 12 }} />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="ns-card" style={{ padding: 28 }}>
      <div className="ns-skeleton" style={{ width: "45%", height: 28, marginBottom: 12 }} />
      <div className="ns-skeleton" style={{ width: "28%", height: 16, marginBottom: 24 }} />
      <div className="ns-skeleton" style={{ width: "100%", height: 14, marginBottom: 10 }} />
      <div className="ns-skeleton" style={{ width: "90%", height: 14, marginBottom: 10 }} />
      <div className="ns-skeleton" style={{ width: "70%", height: 14 }} />
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="ns-card"
      role="alert"
      style={{
        borderColor: "var(--ns-danger-fg)",
        background: "var(--ns-danger-bg)",
        color: "var(--ns-danger-fg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <IconAlertCircle size={20} />
        <span style={{ fontWeight: 500, fontSize: 14 }}>{message}</span>
      </div>
      {onRetry && (
        <button type="button" className="ns-btn ns-btn-ghost" onClick={onRetry}>
          <IconRefresh size={15} /> Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No matching results",
  description = "Try clearing or broadening your search filters.",
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="ns-card" style={{ textAlign: "center", padding: "42px 24px" }}>
      <IconInbox size={36} style={{ color: "var(--ns-text-muted)", marginBottom: 10 }} />
      <h3 style={{ margin: "0 0 6px", fontSize: 18 }}>{title}</h3>
      <p style={{ margin: "0 auto 16px", maxWidth: 420, color: "var(--ns-text-muted)", fontSize: 14 }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button type="button" className="ns-btn ns-btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
