import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import SizeForm from './components/SizeForm.jsx';
import Summary from './components/Summary.jsx';
import ResultCard from './components/ResultCard.jsx';
import CompareTable from './components/CompareTable.jsx';
import ResultSkeleton from './components/ResultSkeleton.jsx';
import EmptyState from './components/EmptyState.jsx';
import MeasureGuide from './components/MeasureGuide.jsx';
import { getRecommendations, warmUp } from './api.js';
import { DEFAULT_FORM, FITS } from './constants.js';
import { buildBody, sizeRank } from './utils.js';

const FORM_KEY = 'fitfinder-form';
const THEME_KEY = 'fitfinder-theme';

// Measurements in a shared link are always in cm
function readShared() {
  const p = new URLSearchParams(window.location.search);
  if (!p.get('bust')) return null;
  return {
    bust: p.get('bust'),
    waist: p.get('waist') || '',
    hips: p.get('hips') || '',
    fit: FITS.includes(p.get('fit')) ? p.get('fit') : 'regular',
    unit: 'cm',
  };
}

function readSaved() {
  try {
    const raw = localStorage.getItem(FORM_KEY);
    return raw ? { ...DEFAULT_FORM, ...JSON.parse(raw) } : null;
  } catch {
    return null;
  }
}

function readTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch {
    /* storage can be blocked */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [sharedForm] = useState(readShared);
  const [form, setForm] = useState(() => sharedForm || readSaved() || DEFAULT_FORM);
  const [theme, setTheme] = useState(readTheme);
  const [status, setStatus] = useState(sharedForm ? 'loading' : 'idle'); // idle | loading | done | error
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [view, setView] = useState('cards');
  const [sortBy, setSortBy] = useState('brand');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FORM_KEY, JSON.stringify(form));
    } catch {
      /* storage can be blocked */
    }
  }, [form]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage can be blocked */
    }
  }, [theme]);

  useEffect(() => {
    warmUp();
  }, []);

  async function search(f) {
    setStatus('loading');
    setError('');
    setRetry(0);
    try {
      const body = buildBody(f);
      const data = await getRecommendations(body, { onRetry: setRetry });
      setResults(data.results);
      setStatus('done');
      const p = new URLSearchParams({ bust: body.bust, fit: body.fit });
      if (body.waist !== undefined) p.set('waist', body.waist);
      if (body.hips !== undefined) p.set('hips', body.hips);
      window.history.replaceState(null, '', `?${p}`);
    } catch (err) {
      setResults([]);
      setError(err.message);
      setStatus('error');
    }
  }

  // Open a shared link and the search runs by itself
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (sharedForm) search(sharedForm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function clearAll() {
    setForm(DEFAULT_FORM);
    setResults([]);
    setStatus('idle');
    setError('');
    window.history.replaceState(null, '', window.location.pathname);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be blocked */
    }
  }

  const sorted = [...results].sort(
    sortBy === 'size'
      ? (a, b) => sizeRank(a.size) - sizeRank(b.size) || a.brand.localeCompare(b.brand)
      : (a, b) => a.brand.localeCompare(b.brand)
  );

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <Hero />

      <main className="wrap layout">
        <SizeForm form={form} setForm={setForm} onSubmit={search} onClear={clearAll} loading={status === 'loading'} />

        <section className="results" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'idle' && <EmptyState />}

          {status === 'loading' && (
            <>
              {retry > 0 && (
                <div className="notice">
                  Waking up the server. The free host sleeps when idle, so this can take up to a minute.
                </div>
              )}
              <ResultSkeleton />
            </>
          )}

          {status === 'error' && (
            <>
              <div className="error" role="alert">{error}</div>
              <EmptyState />
            </>
          )}

          {status === 'done' && results.length === 0 && (
            <div className="card">No size charts found right now. Please try again later.</div>
          )}

          {status === 'done' && results.length > 0 && (
            <>
              <Summary results={results} />

              <div className="toolbar">
                <h2>Brand by brand</h2>
                <div className="toolbar-controls">
                  <div className="seg" role="group" aria-label="View">
                    <button type="button" className={view === 'cards' ? 'on' : ''} aria-pressed={view === 'cards'} onClick={() => setView('cards')}>Cards</button>
                    <button type="button" className={view === 'table' ? 'on' : ''} aria-pressed={view === 'table'} onClick={() => setView('table')}>Compare</button>
                  </div>
                  <div className="seg" role="group" aria-label="Sort">
                    <button type="button" className={sortBy === 'brand' ? 'on' : ''} aria-pressed={sortBy === 'brand'} onClick={() => setSortBy('brand')}>A-Z</button>
                    <button type="button" className={sortBy === 'size' ? 'on' : ''} aria-pressed={sortBy === 'size'} onClick={() => setSortBy('size')}>Size</button>
                  </div>
                  <button type="button" className="ghost" onClick={copyLink}>
                    {copied ? 'Link copied' : 'Copy link'}
                  </button>
                </div>
              </div>

              {view === 'cards' ? (
                <div className="grid">
                  {sorted.map((r, i) => (
                    <ResultCard key={r.slug} result={r} index={i} />
                  ))}
                </div>
              ) : (
                <CompareTable results={sorted} />
              )}

              <p className="disclaimer">
                Estimates from public marketplace size charts. Garment charts are approximate, so
                check the brand's own guide before you buy.
              </p>
            </>
          )}
        </section>
      </main>

      <div className="wrap">
        <MeasureGuide />
      </div>

      <footer className="wrap footer">
        Built with React, Express and MongoDB. Size data is collected from public charts for demonstration.
      </footer>
    </>
  );
}
