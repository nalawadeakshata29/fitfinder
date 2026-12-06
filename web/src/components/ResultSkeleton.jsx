export default function ResultSkeleton() {
  return (
    <div className="grid" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <div className="card skeleton-card" key={i}>
          <div className="sk sk-line w60" />
          <div className="sk sk-big" />
          <div className="sk sk-line w80" />
        </div>
      ))}
    </div>
  );
}