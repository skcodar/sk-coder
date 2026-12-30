import React from 'react';
export default function WorkspaceToolbar({ activeNav, onHelp }) {
  return (
    <header className="topbar">
      <div className="breadcrumbs">
        <span>Workspace</span>
        <span className="crumb-slash">/</span>
        <strong>{activeNav}</strong>
      </div>
      <div className="topbar-actions">
        <span className="online-dot" />
        <span className="saved-label">All changes saved</span>
        <button className="help-button" type="button" aria-label="Help" onClick={onHelp}>
          ?
        </button>
      </div>
    </header>
  );
}
