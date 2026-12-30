import React from 'react';
export default function Toast({ message }) {
  return (
    <div className={`pointer-events-none fixed right-5 bottom-5 z-50 max-w-[calc(100vw-40px)] rounded-xl border border-violet-100 bg-white px-5 py-3 text-xs text-slate-600 shadow-lg shadow-slate-900/10 transition-all ${message ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
