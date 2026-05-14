import React, { useState } from 'react';

// Visual states: 'idle' | 'searching' | 'results' | 'empty'
// Single state object holds minimal required info: { status, query, results }
export default function Search() {
  const [state, setState] = useState({ status: 'idle', query: '', results: [] });
  const { status, query, results } = state;

  const setField = (field, value) => setState((s) => ({ ...s, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setState((s) => ({ ...s, status: 'searching', results: [] }));

    // simulate network/search delay
    await new Promise((r) => setTimeout(r, 700));

    // simple demo search logic: query 'none' returns empty, otherwise returns matches
    if (q.toLowerCase() === 'none') {
      setState((s) => ({ ...s, status: 'empty', results: [] }));
    } else {
      const demo = Array.from({ length: Math.min(5, q.length) }, (_, i) => `${q} result ${i + 1}`);
      setState((s) => ({ ...s, status: 'results', results: demo }));
    }
  };

  const isBusy = status === 'searching';

  return (
    <div style={{ maxWidth: 640, margin: '1rem auto', padding: '0 1rem' }}>
      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: 8 }}>Search</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={query}
            onChange={(e) => setField('query', e.target.value)}
            disabled={isBusy}
            placeholder="Type query (type 'none' for empty results)"
            style={{ flex: 1, padding: '0.5rem' }}
          />
          <button type="submit" disabled={isBusy || query.trim() === ''}>
            {isBusy ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      <div style={{ marginTop: 12 }}>
        {status === 'idle' && <div>Enter a query and press Search.</div>}
        {status === 'searching' && <div>Searching...</div>}
        {status === 'empty' && <div>No results found</div>}
        {status === 'results' && (
          <div>
            <div>Found {results.length} results:</div>
            <ul>
              {results.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
