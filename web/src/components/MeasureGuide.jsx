export default function MeasureGuide() {
  return (
    <details className="card guide">
      <summary>How to measure yourself</summary>
      <div className="guide-body">
        <svg viewBox="0 0 220 230" width="170" role="img" aria-label="Where to measure bust, waist and hips">
          <circle cx="90" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
          <path
            d="M62 54 Q90 46 118 54 L124 118 Q118 146 114 168 L112 222 L68 222 L66 168 Q62 146 56 118 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {[['Bust', 84], ['Waist', 120], ['Hips', 152]].map(([label, y]) => (
            <g key={label}>
              <line x1="48" x2="132" y1={y} y2={y} stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" />
              <text x="140" y={y + 4} fontSize="13" fill="currentColor">{label}</text>
            </g>
          ))}
        </svg>
        <ul>
          <li><strong>Bust:</strong> around the fullest part of your chest, with the tape level and snug.</li>
          <li><strong>Waist:</strong> around the narrowest part of your torso, about 2.5 cm above the navel.</li>
          <li><strong>Hips:</strong> around the fullest part of your hips.</li>
          <li>Use a soft tape, stand relaxed and keep the tape flat. Measure over thin clothing or none.</li>
        </ul>
      </div>
    </details>
  );
}
