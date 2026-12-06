export default function EmptyState() {
  return (
    <div className="card empty">
      <svg viewBox="0 0 260 60" width="260" height="60" aria-hidden="true">
        <rect x="2" y="8" width="256" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
        {Array.from({ length: 25 }, (_, i) => (
          <line
            key={i}
            x1={12 + i * 9.8}
            x2={12 + i * 9.8}
            y1="8"
            y2={i % 5 === 0 ? 32 : 24}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <h2>Your sizes will appear here</h2>
      <p className="muted">
        Enter your bust and press Find my size. Add waist and hips for a sharper match on brands
        that use them.
      </p>
    </div>
  );
}