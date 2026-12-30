import React from 'react';
export default function ProjectToolbar({ onRun }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3 border-b border-slate-200 px-3 sm:px-4">
      <div className="flex items-center gap-2 text-[11px] text-slate-600">
        <span className="grid size-6 place-items-center rounded-md bg-violet-50 font-mono text-[10px] text-violet-600">&lt;/&gt;</span>
        <span>hello-world</span>
        <span className="text-[8px] text-violet-300">●</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-[9px] text-slate-400 md:inline">/ my-projects / hello-world</span>
        <button className="flex min-h-8 cursor-pointer items-center gap-2 rounded-lg bg-violet-600 px-3 text-[10px] font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600" id="run-button" type="button" onClick={onRun}>
          <span className="text-[9px]">▶</span> Run code <kbd className="ml-1 hidden rounded border border-white/30 px-1 py-0.5 font-mono text-[8px] text-violet-100 sm:inline">Ctrl ↵</kbd>
        </button>
      </div>
    </div>
  );
}
