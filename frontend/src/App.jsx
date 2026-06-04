import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import RankingTable from './components/candidates/RankingTable';
import UploadPage from './components/upload/UploadPage';
import { CANDIDATES, JOB_DESCRIPTION } from './data/candidates';
import './App.css';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [jd, setJd] = useState(JOB_DESCRIPTION);

  const sorted = [...CANDIDATES].sort((a, b) => b.score - a.score);

  return (
    <div className="app-shell">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="app-main">
        <header className="app-topbar">
          <div className="topbar-left">
            <span className="topbar-title">
              {page === 'dashboard' && 'Dashboard'}
              {page === 'upload' && 'Unggah CV'}
              {page === 'ranking' && 'Peringkat Kandidat'}
            </span>
            <span className="topbar-badge">dummy data</span>
          </div>
          <div className="topbar-actions">
            <button className="tbtn" onClick={() => setPage('upload')}>↑ Unggah CV</button>
            <button className="tbtn tbtn-primary" onClick={() => setPage('ranking')}>≡ Lihat Ranking</button>
          </div>
        </header>

        <main className="app-content">
          {page === 'dashboard' && (
            <Dashboard
              candidates={sorted}
              jobDescription={jd}
              onNavigate={setPage}
              onViewDetail={() => setPage('ranking')}
            />
          )}
          {page === 'upload' && (
            <UploadPage
              jobDescription={jd}
              onJDChange={setJd}
              onGoRanking={() => setPage('ranking')}
            />
          )}
          {page === 'ranking' && (
            <RankingTable candidates={sorted} />
          )}
        </main>
      </div>
    </div>
  );
}
