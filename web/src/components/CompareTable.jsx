import BrandAvatar from './BrandAvatar.jsx';

export default function CompareTable({ results }) {
  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Brand</th>
            <th>Size</th>
            <th>Confidence</th>
            <th>Chart</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.slug}>
              <td>
                <span className="brand-row">
                  <BrandAvatar name={r.brand} />
                  {r.brand}
                </span>
              </td>
              <td className="strong">{r.size}</td>
              <td>
                <span className={`badge ${r.confidence}`}>{r.confidence}</span>
              </td>
              <td>{r.chartType === 'garment' ? 'Garment' : 'Body'}</td>
              <td>{r.note || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}