export default function SizeSpread({ entries, total, topSize }) {
  return (
    <div className="spread" role="list" aria-label="How many brands map to each size">
      {entries.map(([size, count]) => (
        <div className={`spread-row ${size === topSize ? 'top' : ''}`} key={size} role="listitem">
          <span className="spread-size">{size}</span>
          <div className="spread-bar">
            <span style={{ width: `${(count / total) * 100}%` }} />
          </div>
          <span className="spread-count">{count}</span>
        </div>
      ))}
    </div>
  );
}