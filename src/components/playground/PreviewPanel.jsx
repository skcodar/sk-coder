import React from 'react';
export default function PreviewPanel({ code, onRefresh, onToggleExpand }) {
  return (
    <div className="preview-panel">
      <div className="preview-toolbar">
        <div className="preview-heading"><span className="preview-spark">✳</span> LIVE PREVIEW</div>
        <div className="preview-actions">
          <span className="preview-screen">▣</span>
          <button
            id="refresh-button"
            type="button"
            aria-label="Refresh preview"
            title="Refresh preview"
            onClick={onRefresh}
          >↻</button>
          <button
            id="expand-button"
            type="button"
            aria-label="Expand preview"
            title="Expand preview"
            onClick={onToggleExpand}
          >⤢</button>
        </div>
      </div>
      <div className="preview-stage">
        <iframe srcDoc={code} title="Live website preview" sandbox="allow-scripts" />
      </div>
      <div className="preview-footer">
        <span><span className="tiny-dot green-dot" /> localhost:3000</span>
        <span>Preview updates when you run code</span>
      </div>
    </div>
  );
}
