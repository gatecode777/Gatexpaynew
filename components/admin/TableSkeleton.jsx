export default function TableSkeleton({ rows = 6, label }) {
  return (
    <div className="dash-skeleton" role="status" aria-label={label}>
      {Array.from({ length: rows }, (_, i) => (
        <span key={i} className="skeleton" />
      ))}
    </div>
  );
}
