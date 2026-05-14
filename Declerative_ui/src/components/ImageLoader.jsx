import React, { useEffect, useState } from 'react';

// Visual states: 'loading' | 'loaded' | 'error'
// Stores minimal state: `{ status, error }`
export default function ImageLoader({ src, alt = '', style }) {
  const [state, setState] = useState({ status: 'loading', error: '' });
  const { status, error } = state;

  // When `src` changes we go back to loading state
  useEffect(() => {
    setState({ status: 'loading', error: '' });
  }, [src]);

  return (
    <div style={{ maxWidth: 520, margin: '1rem auto', textAlign: 'center' }}>
      {status === 'loading' && <div>Loading image…</div>}

      {status === 'error' && (
        <div role="alert" style={{ color: 'crimson' }}>Failed to load image</div>
      )}

      <img
        src={src}
        alt={alt}
        onLoad={() => setState({ status: 'loaded', error: '' })}
        onError={() => setState({ status: 'error', error: 'Load failed' })}
        style={{ display: status === 'loaded' ? 'block' : 'none', maxWidth: '100%', ...style }}
      />
    </div>
  );
}
