import React from 'react';
export default function ProjectToolbar({ onRun }) {
  return (
    <div className="project-bar">
      <div className="project-name">
        <span className="file-badge">&lt;/&gt;</span>
        <span>hello-world</span>
        <span className="file-status">●</span>
      </div>
      <div className="project-tools">
        <span className="project-path">/ my-projects / hello-world</span>
        <button className="run-button" id="run-button" type="button" onClick={onRun}>
          <span className="play-icon">▶</span> Run code <kbd>Ctrl ↵</kbd>
        </button>
      </div>
    </div>
  );
}
