import React, { useEffect, useState } from 'react';
import { starterCode } from '../../data/starterCode';
import CodeEditor from './CodeEditor';
import PreviewPanel from './PreviewPanel';
import ProjectToolbar from './ProjectToolbar';

export default function Playground({ code, onCodeChange, onNotify }) {
  const [previewCode, setPreviewCode] = useState(starterCode);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('preview-expanded', expanded);
    return () => document.body.classList.remove('preview-expanded');
  }, [expanded]);

  function runCode() {
    setPreviewCode(code);
    onNotify('Your preview is up to date.');
  }

  function resetCode() {
    onCodeChange(starterCode);
    setPreviewCode(starterCode);
    onNotify('Starter code restored.');
  }

  return (
    <>
      <section id="projects" className="section-heading">
        <div>
          <div className="eyebrow section-eyebrow">
            <span className="eyebrow-line" /> PICK UP WHERE YOU LEFT OFF
          </div>
          <h2>Your playground</h2>
        </div>
        <button id="reset-button" className="text-button" type="button" onClick={resetCode}>
          <span>↻</span> Reset starter
        </button>
      </section>
      <section id="editor" className="workspace-card">
        <ProjectToolbar onRun={runCode} />
        <div className="editor-layout">
          <CodeEditor code={code} onCodeChange={onCodeChange} onRun={runCode} />
          <PreviewPanel
            code={previewCode}
            onRefresh={runCode}
            onToggleExpand={() => setExpanded(value => !value)}
          />
        </div>
      </section>
    </>
  );
}
