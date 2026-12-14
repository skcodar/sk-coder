import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';

const starterCode = `<!doctype html>
<html>
  <head>
    <style>
      body { font-family: sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #faf9ff; color: #29263d; }
      .card { text-align: center; padding: 32px; }
      .spark { color: #765ce8; font-size: 32px; }
      h1 { margin: 12px 0 8px; font-size: 28px; }
      p { color: #88869a; font-size: 14px; }
      button { padding: 10px 16px; border: 0; border-radius: 7px; background: #725be7; color: white; cursor: pointer; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="spark">✳</div>
      <h1>Hello, world!</h1>
      <p>Your next idea starts right here.</p>
      <button onclick="this.textContent = 'You did it! ✨'">Click me</button>
    </div>
  </body>
</html>`;

function App() {
  const [code, setCode] = useState(starterCode);
  const [previewCode, setPreviewCode] = useState(starterCode);
  const [toast, setToast] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const editorRef = useRef(null);
  const toastTimer = useRef(null);
  const lineCount = code.split('\n').length;

  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => {
    document.body.classList.toggle('preview-expanded', expanded);
    return () => document.body.classList.remove('preview-expanded');
  }, [expanded]);

  function notify(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }

  function runCode(showMessage = true) {
    setPreviewCode(code);
    if (showMessage) notify('Your preview is up to date.');
  }

  function resetCode() {
    setCode(starterCode);
    setPreviewCode(starterCode);
    notify('Starter code restored.');
  }

  function handleEditorKeyDown(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      runCode();
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const editor = editorRef.current;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(next);
      requestAnimationFrame(() => editor.setSelectionRange(start + 2, start + 2));
    }
  }

  return (
    <div className={`app-shell${expanded ? ' is-expanded' : ''}`}>
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="SK-Coder home">
          <span className="brand-mark">&lt;/&gt;</span><span>SK<span className="brand-light">-Coder</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="main-nav">
          {[['⌂', 'Home'], ['▤', 'Playground'], ['◫', 'My projects']].map(([icon, label]) => (
            <a className={`nav-item${activeNav === label ? ' active' : ''}`} href={label === 'My projects' ? '#projects' : label === 'Playground' ? '#editor' : '#home'} key={label} onClick={() => setActiveNav(label)}>
              <span className="nav-icon">{icon}</span>{label}{label === 'My projects' && <span className="nav-count">1</span>}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="tip-card"><span className="tip-spark">✳</span><p className="tip-title">A little tip</p><p className="tip-copy">Small steps make great things. Keep building!</p></div>
          <button className="profile-button" type="button" aria-label="Account profile"><span className="avatar">S</span><span className="profile-copy"><strong>SK Coder</strong><small>Free workspace</small></span><span className="profile-more">···</span></button>
        </div>
      </aside>

      <main id="home" className="main-content">
        <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div><div className="topbar-actions"><span className="online-dot"/><span className="saved-label">All changes saved</span><button className="help-button" type="button" aria-label="Help" onClick={() => notify('Edit the HTML, then select Run code to see your changes.')}>?</button></div></header>
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR CREATIVE WORKSPACE</div><h1>Make something <span>good.</span></h1><p className="welcome-copy">A fresh space for your ideas to become real. Write a little code and see where it takes you.</p></div><div className="date-chip"><span className="date-icon">✳</span><span>YOUR NEXT IDEA STARTS HERE</span></div></section>
        <section className="stats-row" aria-label="Workspace overview">
          <article className="stat-card"><div className="stat-top"><span className="stat-label">YOUR PROJECTS</span><span className="stat-icon lavender">▧</span></div><div className="stat-value">01 <span className="stat-unit">project</span></div><div className="stat-foot"><span className="tiny-dot purple-dot"/> Your creative journey begins</div></article>
          <article className="stat-card"><div className="stat-top"><span className="stat-label">LINES OF CODE</span><span className="stat-icon mint">⌘</span></div><div className="stat-value">{String(lineCount).padStart(2, '0')} <span className="stat-unit">lines</span></div><div className="stat-foot"><span className="tiny-dot green-dot"/> Every line moves you forward</div></article>
          <article className="stat-card stat-card-accent"><div className="stat-top"><span className="stat-label">BUILT WITH</span><span className="stat-icon coral">✦</span></div><div className="stack-pills"><span>HTML</span><span>CSS</span><span>JS</span></div><div className="stat-foot">The building blocks of the web</div></article>
        </section>
        <section id="projects" className="section-heading"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-line"/> PICK UP WHERE YOU LEFT OFF</div><h2>Your playground</h2></div><button id="reset-button" className="text-button" type="button" onClick={resetCode}><span>↻</span> Reset starter</button></section>
        <section id="editor" className="workspace-card">
          <div className="project-bar"><div className="project-name"><span className="file-badge">&lt;/&gt;</span><span>hello-world</span><span className="file-status">●</span></div><div className="project-tools"><span className="project-path">/ my-projects / hello-world</span><button className="run-button" id="run-button" type="button" onClick={() => runCode()}><span className="play-icon">▶</span> Run code <kbd>Ctrl ↵</kbd></button></div></div>
          <div className="editor-layout">
            <div className="code-panel"><div className="editor-tabs"><button className="editor-tab active" type="button"><span className="html-icon">5</span> index.html <span className="tab-close">×</span></button><span className="editor-language">HTML</span></div><div className="code-area"><div className="line-numbers" aria-hidden="true">{Array.from({ length: lineCount }, (_, index) => index + 1).join('\n')}</div><label className="sr-only" htmlFor="code-input">Edit your HTML code</label><textarea ref={editorRef} id="code-input" value={code} onChange={event => setCode(event.target.value)} onKeyDown={handleEditorKeyDown} spellCheck="false" autoCapitalize="off" autoComplete="off" aria-label="HTML code editor"/></div><div className="editor-footer"><span><span className="tiny-dot green-dot"/> Ready to run</span><span>HTML&nbsp;&nbsp; UTF-8</span></div></div>
            <div className="preview-panel"><div className="preview-toolbar"><div className="preview-heading"><span className="preview-spark">✳</span> LIVE PREVIEW</div><div className="preview-actions"><span className="preview-screen">▣</span><button id="refresh-button" type="button" aria-label="Refresh preview" title="Refresh preview" onClick={() => runCode()}>↻</button><button id="expand-button" type="button" aria-label="Expand preview" title="Expand preview" onClick={() => setExpanded(value => !value)}>⤢</button></div></div><div className="preview-stage"><iframe srcDoc={previewCode} title="Live website preview" sandbox="allow-scripts"/></div><div className="preview-footer"><span><span className="tiny-dot green-dot"/> localhost:3000</span><span>Preview updates when you run code</span></div></div>
          </div>
        </section>
        <footer className="page-footer"><span>Made for curious minds <span className="heart">♥</span></span><span>Keep creating <span className="footer-star">✳</span></span></footer>
      </main>
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
