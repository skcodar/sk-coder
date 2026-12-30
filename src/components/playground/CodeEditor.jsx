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
    <div className="code-panel">
      <div className="editor-tabs">
        <button className="editor-tab active" type="button">
          <span className="html-icon">5</span> index.html <span className="tab-close">×</span>
        </button>
        <span className="editor-language">HTML</span>
      </div>
      <div className="code-area">
        <div className="line-numbers" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, index) => index + 1).join('\n')}
        </div>
        <label className="sr-only" htmlFor="code-input">Edit your HTML code</label>
        <textarea
          ref={editorRef}
          id="code-input"
          value={code}
          onChange={event => onCodeChange(event.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck="false"
          autoCapitalize="off"
          autoComplete="off"
          aria-label="HTML code editor"
        />
      </div>
      <div className="editor-footer">
        <span><span className="tiny-dot green-dot" /> Ready to run</span>
        <span>HTML&nbsp;&nbsp; UTF-8</span>
      </div>
    </div>
  );
}
