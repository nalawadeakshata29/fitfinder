import BrandAvatar from './BrandAvatar.jsx';

const LEVELS = { high: 3, medium: 2, low: 1 };

export default function ResultCard({ result, index }) {
  return (
    <article className="card result" style={{ '--i': index }}>
      <div className="brand-row">
        <BrandAvatar name={result.brand} />
        <span className="brand">{result.brand}</span>
      </div>
      <div className="size">{result.size}</div>
      <div className={`meter ${result.confidence}`} role="img" aria-label={`${result.confidence} confidence`}>
        {[1, 2, 3].map((n) => (
          <span key={n} className={n <= LEVELS[result.confidence] ? 'on' : ''} />
        ))}
        <em>{result.confidence}</em>
      </div>
      {result.note && <p className="note">{result.note}</p>}
      <span className="pill">{result.chartType === 'garment' ? 'Garment chart' : 'Body chart'}</span>
    </article>
  );
}