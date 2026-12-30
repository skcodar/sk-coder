import React, { useRef } from 'react';

export default function CodeEditor({ code, onCodeChange, onRun }) {
  const editorRef = useRef(null);
  const lineCount = code.split('\n').length;

  function handleKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      onRun();
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const editor = editorRef.current;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      onCodeChange(`${code.slice(0, start)}  ${code.slice(end)}`);
      requestAnimationFrame(() => editor.setSelectionRange(start + 2, start + 2));
    }
  }

  return (
    <div className="min-w-0 border-b border-slate-200 bg-white lg:border-r lg:border-b-0">
      <div className="flex h-10 items-stretch justify-between border-b border-slate-100 pl-3">
        <button className="flex items-center gap-2 border-b-2 border-violet-500 px-3 font-mono text-[10px] text-slate-600" type="button">
          <span className="grid size-4 place-items-center rounded bg-violet-50 text-violet-500">5</span> index.html <span className="ml-2 text-slate-400">×</span>
        </button>
        <span className="mr-4 self-center font-mono text-[9px] text-slate-400">HTML</span>
      </div>
      <div className="relative flex h-72 overflow-hidden bg-slate-50/40">
        <div className="w-11 shrink-0 pt-4 pr-3 text-right font-mono text-[11px] leading-5 whitespace-pre text-slate-300 select-none" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, index) => index + 1).join('\n')}
        </div>
        <label className="sr-only" htmlFor="code-input">Edit your HTML code</label>
        <textarea
          ref={editorRef}
          id="code-input"
          className="h-full min-w-0 flex-1 resize-none overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-0 bg-transparent pt-4 pr-4 pb-4 font-mono text-[11px] leading-5 whitespace-pre text-slate-600 outline-none [tab-size:2] focus:bg-violet-50/20"
          value={code}
          onChange={event => onCodeChange(event.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
          autoCapitalize="off"
          autoComplete="off"
          aria-label="HTML code editor"
        />
      </div>
      <div className="flex h-8 items-center justify-between border-t border-slate-100 px-3 font-mono text-[9px] text-slate-400">
        <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-violet-400" /> Ready to run</span>
        <span>HTML&nbsp;&nbsp; UTF-8</span>
      </div>
    </div>
  );
}
