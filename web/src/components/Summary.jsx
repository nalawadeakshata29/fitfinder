import SizeSpread from './SizeSpread.jsx';
import { summarise } from '../utils.js';

export default function Summary({ results }) {
  const { entries, top, total } = summarise(results);
  return (
    <section className="card summary">
      <div>
        <p className="eyebrow">Your most common size</p>
        <div className="summary-size">{top.size}</div>
        <p className="muted">
          {top.count} of {total} brands agree. Check each brand below, because sizing varies.
        </p>
      </div>
      <SizeSpread entries={entries} total={total} topSize={top.size} />
    </section>
  );
}