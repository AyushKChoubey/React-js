import React, { useState } from 'react';

// Visual states: 'light' | 'dark'
// Single state variable `theme` stores the current visual state.
const themes = {
  light: {
    background: '#ffffff',
    color: '#111111',
    buttonBg: '#f0f0f0',
    buttonColor: '#111111'
  },
  dark: {
    background: '#111117',
    color: '#f7f7f7',
    buttonBg: '#1f1f2b',
    buttonColor: '#f7f7f7'
  }
};

export default function ThemeToggle({ initial = 'light' }) {
  const [theme, setTheme] = useState(initial);
  const t = themes[theme];

  const toggle = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div
      style={{
        background: t.background,
        color: t.color,
        padding: '1rem',
        borderRadius: 8,
        textAlign: 'center'
      }}
    >
      <p style={{ margin: '0 0 0.5rem' }}>Current theme: {theme}</p>
      <button
        onClick={toggle}
        style={{
          background: t.buttonBg,
          color: t.buttonColor,
          border: '1px solid rgba(0,0,0,0.1)',
          padding: '0.5rem 0.9rem',
          borderRadius: 6,
          cursor: 'pointer'
        }}
      >
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}
