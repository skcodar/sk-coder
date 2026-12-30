import React from 'react';
export default function WorkspaceStats({ lineCount }) {
  return (
    <section className="stats-row" aria-label="Workspace overview">
      <article className="stat-card">
        <div className="stat-top">
          <span className="stat-label">YOUR PROJECTS</span>
          <span className="stat-icon lavender">▧</span>
        </div>
        <div className="stat-value">01 <span className="stat-unit">project</span></div>
        <div className="stat-foot">
          <span className="tiny-dot purple-dot" /> Your creative journey begins
        </div>
      </article>
      <article className="stat-card">
        <div className="stat-top">
          <span className="stat-label">LINES OF CODE</span>
          <span className="stat-icon mint">⌘</span>
        </div>
        <div className="stat-value">
          {String(lineCount).padStart(2, '0')} <span className="stat-unit">lines</span>
        </div>
        <div className="stat-foot">
          <span className="tiny-dot green-dot" /> Every line moves you forward
        </div>
      </article>
      <article className="stat-card stat-card-accent">
        <div className="stat-top">
          <span className="stat-label">BUILT WITH</span>
          <span className="stat-icon coral">✦</span>
        </div>
        <div className="stack-pills"><span>HTML</span><span>CSS</span><span>JS</span></div>
        <div className="stat-foot">The building blocks of the web</div>
      </article>
    </section>
  );
}
