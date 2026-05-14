import React, { useState } from 'react';

// Visual states: 'idle' | 'loading' | 'added'
// Single state variable `status` used to represent the button's visual state.
export default function AddToCart({ onAdd }) {
  const [status, setStatus] = useState('idle');

  const handleClick = async () => {
    if (status !== 'idle') return; // prevent double-clicks
    setStatus('loading');

    // simulate async add-to-cart operation
    try {
      await new Promise((r) => setTimeout(r, 700));
      setStatus('added');
      if (onAdd) onAdd();
    } catch (err) {
      // in this simple demo we revert to idle on error
      setStatus('idle');
    }
  };

  const disabled = status === 'loading' || status === 'added';

  const label =
    status === 'idle' ? 'Add to Cart' : status === 'loading' ? 'Adding…' : 'Added \u2713';

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={status === 'added'}
      style={{
        padding: '0.6rem 1rem',
        borderRadius: 6,
        border: '1px solid #333',
        background: status === 'added' ? '#4caf50' : '#fff',
        color: status === 'added' ? '#fff' : '#000',
        cursor: disabled ? 'default' : 'pointer'
      }}
    >
      {label}
    </button>
  );
}
