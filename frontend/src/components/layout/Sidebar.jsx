import React from 'react';
import './Sidebar.css';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'upload',    label: 'Unggah CV', icon: '⇪' },
  { id: 'ranking',   label: 'Peringkat',  icon: '≡' },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">H</div>
        <span className="sidebar-logo-text">HireIQ</span>
      </div>
      <nav className="sidebar-nav">
        {NAV.map(n => (
          <button key={n.id}
            className={`nav-item${activePage === n.id ? ' active' : ''}`}
            onClick={() => onNavigate(n.id)}>
            <span className="nav-icon">{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <span className="sidebar-tag">v1.0 · dummy data</span>
      </div>
    </aside>
  );
}
