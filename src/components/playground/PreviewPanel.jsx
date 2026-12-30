import React from 'react';
export default function PreviewPanel({ code, expanded, onRefresh, onToggleExpand }) {
  return (
    <div className={`flex min-w-0 flex-col bg-slate-50 ${expanded ? 'fixed inset-4 z-50 overflow-hidden rounded-xl border border-slate-200 shadow-2xl shadow-slate-900/30 sm:inset-6' : ''}`}>
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-slate-100 bg-white px-4">
        <div className="flex items-center gap-2 text-[9px] font-semibold tracking-wider text-slate-500"><span className="text-sm text-violet-400">✳</span> LIVE PREVIEW</div>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="text-xs">▣</span>
          <button
            id="refresh-button"
            type="button"
            aria-label="Refresh preview"
            title="Refresh preview"
            onClick={onRefresh}
            className="cursor-pointer rounded px-1 text-lg transition hover:bg-violet-50 hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-violet-600"
          >↻</button>
          <button
            id="expand-button"
            type="button"
            aria-label="Expand preview"
            title="Expand preview"
            onClick={onToggleExpand}
            aria-pressed={expanded}
            className="cursor-pointer rounded px-1 text-lg transition hover:bg-violet-50 hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-violet-600"
          >⤢</button>
        </div>
      </div>
      <div className={`min-h-0 bg-slate-100 p-3 ${expanded ? 'flex-1' : 'h-72'}`}>
        <iframe className="h-full w-full rounded-md border border-slate-200 bg-white" srcDoc={code} title="Live website preview" sandbox="allow-scripts" />
      </div>
      <div className="flex h-8 shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-3 font-mono text-[8px] text-slate-400">
        <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-violet-400" /> localhost:3000</span>
        <span>Preview updates when you run code</span>
      </div>
    </div>
  );
}
