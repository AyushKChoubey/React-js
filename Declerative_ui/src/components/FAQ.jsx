import React, { useState } from 'react';

// Visual states: collapsed (closed) | expanded (open)
// Single `open` boolean state used via useState
export default function FAQ({ question, answer }) {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);

  return (
    <div style={{borderBottom: '1px solid #eee', padding: '0.6rem 0'}}>
      <button
        onClick={toggle}
        aria-expanded={open}
        style={{
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          padding: 0,
          fontSize: 16,
          cursor: 'pointer'
        }}
      >
        {question}
      </button>

      {open && (
        <div style={{ marginTop: 8, color: '#333' }}>
          {answer}
        </div>
      )}
    </div>
  );
}
