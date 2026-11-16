import { useState, useEffect } from 'react';

export default function ThemeSwitch() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('portfolio_theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      type="button"
      id="theme-switch"
      className="theme-switch"
      role="switch"
      aria-checked={isDark ? 'true' : 'false'}
      aria-label="Toggle dark mode"
      onClick={() => setIsDark(prev => !prev)}
    >
      <span className="switch-icon switch-sun" aria-hidden="true">
        <i className="fa-solid fa-sun"></i>
      </span>
      <span className="switch-icon switch-moon" aria-hidden="true">
        <i className="fa-solid fa-moon"></i>
      </span>
      <span className="switch-thumb" aria-hidden="true"></span>
    </button>
  );
}
