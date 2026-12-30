import React, { useEffect, useState } from 'react';
import { starterCode } from '../../data/starterCode';
import CodeEditor from './CodeEditor';
import PreviewPanel from './PreviewPanel';
import ProjectToolbar from './ProjectToolbar';

export default function Playground({ code, previewCode, onCodeChange, onPreviewChange, onNotify }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const wasScrollLocked = document.body.classList.contains('overflow-hidden');
    document.body.classList.add('overflow-hidden');
    function closeOnEscape(event) {
      if (event.key === 'Escape') setExpanded(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      if (!wasScrollLocked) document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [expanded]);

  function runCode() {
    onPreviewChange(code);
    onNotify('Your preview is up to date.');
  }

  function resetCode() {
    onCodeChange(starterCode);
    onPreviewChange(starterCode);
    onNotify('Starter code restored.');
  }

  return (
    <>
      <section className="mt-8 mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="text-[9px] font-semibold tracking-[0.16em] text-slate-400">
            PICK UP WHERE YOU LEFT OFF
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Your playground</h2>
        </div>
        <button id="reset-button" className="cursor-pointer rounded-md px-2 py-2 text-[11px] text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600" type="button" onClick={resetCode}>
          <span>↻</span> Reset starter
        </button>
      </section>
      <section id="editor" className="scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5">
        <ProjectToolbar onRun={runCode} />
        <div className="grid lg:grid-cols-2">
          <CodeEditor code={code} onCodeChange={onCodeChange} onRun={runCode} />
          <PreviewPanel
            code={previewCode}
            expanded={expanded}
            onRefresh={runCode}
            onToggleExpand={() => setExpanded(value => !value)}
          />
        </div>
      </section>
    </>
  );
}
