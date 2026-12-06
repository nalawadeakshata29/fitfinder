import { CM_PER_IN, FITS, FIT_HINT, LIMITS, SAMPLE_FORM } from '../constants.js';
import { convertField, round1 } from '../utils.js';

const FIELDS = [
  { key: 'bust', label: 'Bust', required: true, placeholder: 'e.g. 89' },
  { key: 'waist', label: 'Waist', placeholder: 'optional' },
  { key: 'hips', label: 'Hips', placeholder: 'optional' },
];

function limitFor(key, unit) {
  const [min, max] = LIMITS[key];
  return unit === 'in' ? [round1(min / CM_PER_IN), round1(max / CM_PER_IN)] : [min, max];
}

export default function SizeForm({ form, setForm, onSubmit, onClear, loading }) {
  const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function changeUnit(unit) {
    if (unit === form.unit) return;
    setForm({
      ...form,
      unit,
      bust: convertField(form.bust, form.unit, unit),
      waist: convertField(form.waist, form.unit, unit),
      hips: convertField(form.hips, form.unit, unit),
    });
  }

  return (
    <form
      className="panel card form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <div className="form-head">
        <h2>Your measurements</h2>
        <div className="seg" role="group" aria-label="Units">
          {['cm', 'in'].map((u) => (
            <button
              key={u}
              type="button"
              className={form.unit === u ? 'on' : ''}
              aria-pressed={form.unit === u}
              onClick={() => changeUnit(u)}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      {FIELDS.map((f) => {
        const [min, max] = limitFor(f.key, form.unit);
        return (
          <label key={f.key} className="field">
            <span>
              {f.label} ({form.unit})
              {f.required && <b aria-hidden="true"> *</b>}
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              min={min}
              max={max}
              required={f.required}
              value={form[f.key]}
              onChange={setField(f.key)}
              placeholder={f.placeholder}
            />
          </label>
        );
      })}

      <fieldset className="fit">
        <legend>Fit</legend>
        <div className="seg seg-full" role="group" aria-label="Fit">
          {FITS.map((f) => (
            <button
              key={f}
              type="button"
              className={form.fit === f ? 'on' : ''}
              aria-pressed={form.fit === f}
              onClick={() => setForm({ ...form, fit: f })}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <p className="hint">{FIT_HINT[form.fit]}</p>
      </fieldset>

      <button type="submit" className="primary" disabled={loading}>
        {loading ? 'Finding…' : 'Find my size'}
      </button>
      <div className="actions">
        <button type="button" className="ghost" onClick={() => setForm(SAMPLE_FORM)}>
          Try sample
        </button>
        <button type="button" className="ghost" onClick={onClear}>
          Clear
        </button>
      </div>
      <p className="hint">Your measurements are saved in this browser only.</p>
    </form>
  );
}