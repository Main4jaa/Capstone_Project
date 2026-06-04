import React from 'react';
import { getScoreColor, getStatusClass } from '../../utils/helpers';
import './Dashboard.css';

export default function Dashboard({ candidates, jobDescription, onNavigate, onViewDetail }) {
  const avg = Math.round(candidates.reduce((s, c) => s + c.score, 0) / candidates.length);
  const sangat = candidates.filter(c => c.status === 'Sangat Cocok').length;
  const perlu = candidates.filter(c => c.status === 'Perlu Review').length;

  return (
    <div className="dashboard">
      <div className="stat-grid">
        <StatCard label="Total Kandidat" value={candidates.length} sub="Batch aktif" />
        <StatCard label="Skor Rata-rata" value={avg + '%'} sub="Dari semua kandidat" />
        <StatCard label="Sangat Cocok" value={sangat} sub="Skor ≥ 85%" accent="green" />
        <StatCard label="Perlu Review" value={perlu} sub="Skor < 65%" accent="red" />
      </div>

      <div className="db-card">
        <div className="card-hdr">
          <span className="card-title">Job Description Aktif</span>
          <span className="badge badge-amber">Frontend Engineer</span>
        </div>
        <pre className="jd-preview">{jobDescription}</pre>
      </div>

      <div className="db-card">
        <div className="card-hdr">
          <span className="card-title">Top 5 Kandidat</span>
          <button className="link-btn" onClick={() => onNavigate('ranking')}>Lihat semua →</button>
        </div>
        <table className="mini-table">
          <thead><tr>
            <th style={{width:32}}>#</th><th>Nama</th><th style={{width:110}}>Skor</th>
            <th style={{width:110}}>Status</th><th>Skill</th><th style={{width:70}}>Aksi</th>
          </tr></thead>
          <tbody>
            {candidates.slice(0,5).map((c,i) => (
              <tr key={c.id}>
                <td className="tc">{i+1}</td>
                <td><div className="name-cell">
                  <div className="avatar" style={{background:c.colorBg,color:c.colorAccent}}>{c.initials}</div>
                  <span>{c.name}</span>
                </div></td>
                <td><div className="score-bar">
                  <div className="bar-track"><div className="bar-fill" style={{width:c.score+'%',background:getScoreColor(c.score)}}/></div>
                  <span className="score-num">{c.score}%</span>
                </div></td>
                <td><span className={`badge ${getStatusClass(c.status)}`}>{c.status}</span></td>
                <td><div className="tags-row">{c.skills.slice(0,3).map(s=><span key={s} className="tag">{s}</span>)}</div></td>
                <td><button className="link-btn" onClick={()=>onViewDetail(c)}>Detail</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({label,value,sub,accent}) {
  const colors = {green:'var(--green)',red:'var(--red)'};
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={accent?{color:colors[accent]}:{}}>{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  );
}
