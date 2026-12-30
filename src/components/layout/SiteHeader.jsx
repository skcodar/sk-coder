import React from 'react';
const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Playground', href: '#editor' },
  { label: 'My projects', href: '#projects', count: 1 },
];

export default function SiteHeader({ activeNav, onNavigate }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="SK-Coder home">
        <img
          className="brand-logo"
          src="/assets/branding/sk-coder-wordmark-v2.png"
          alt="SK Coder"
          width="190"
          height="64"
        />
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigationItems.map(({ label, href, count }) => (
          <a
            className={`nav-item${activeNav === label ? ' active' : ''}`}
            href={href}
            key={label}
            onClick={() => onNavigate(label)}
          >
            {label}
            {count && <span className="nav-count">{count}</span>}
          </a>
        ))}
      </nav>
    </header>
  );
}
