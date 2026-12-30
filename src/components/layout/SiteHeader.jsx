import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { projects } from '../../data/projects';

const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'Playground', to: '/playground' },
  { label: 'My projects', to: '/projects', count: projects.length },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] grid min-h-[76px] grid-cols-1 items-center px-5 py-2 sm:px-8 md:grid-cols-[1fr_auto] lg:px-14 xl:px-16">
        <Link className="justify-self-start" to="/" aria-label="SK-Coder home">
          <img
            className="h-14 w-[166px] object-contain"
            src="/assets/branding/sk-coder-wordmark-v2.png"
            alt="SK Coder"
            width="190"
            height="64"
          />
        </Link>
        <nav className="flex items-center justify-end gap-1 pb-2 md:pb-0" aria-label="Main navigation">
          {navigationItems.map(({ label, to, count }) => (
            <NavLink
              className={({ isActive }) => `flex min-h-10 items-center gap-2 rounded-lg px-4 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${isActive ? 'bg-violet-50 text-violet-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
              to={to}
              end
              key={label}
            >
              {label}
              {count && <span className="text-[10px] text-slate-400">{count}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
