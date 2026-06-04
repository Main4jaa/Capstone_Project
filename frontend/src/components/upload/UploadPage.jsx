import React, { useState, useRef } from 'react';
import './UploadPage.css';

const DUMMY_FILES = [
  'Budi_Santoso_CV.pdf',
  'Anisa_Rahmawati_CV.pdf',
  'Deni_Kurniawan_CV.pdf',
  'Fitri_Handayani_CV.pdf',
];

export default function UploadPage({ jobDescription, onJDChange, onGoRanking }) {
  const [files, setFiles] = useState([]);
  const [dummyIdx, setDummyIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleSimulateUpload = () => {
    if (dummyIdx >= DUMMY_FILES.length) return;
    setFiles(prev => [...prev, { name: DUMMY_FILES[dummyIdx], status: 'done' }]);
    setDummyIdx(i => i + 1);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    // TODO: proses file nyata dengan extractCVText dari services/nlp.js
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
    if (dropped.length > 0) {
      setFiles(prev => [...prev, ...dropped.map(f => ({ name: f.name, status: 'done' }))]);
    }
  };

  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx));

  return (
    <div className="upload-page">
      <div className="up-card">
        <div className="up-card-hdr">
          <span className="card-title">Job Description</span>
          <span className="badge badge-amber">Wajib diisi</span>
        </div>
        <div className="up-card-body">
          <textarea
            className="jd-input"
            value={jobDescription}
            onChange={e => onJDChange(e.target.value)}
            placeholder="Tempelkan job description di sini..."
            rows={7}
          />
        </div>
      </div>

      <div className="up-card">
        <div className="up-card-hdr">
          <span className="card-title">Unggah CV Kandidat</span>
          <span className="upload-hint">Satu per satu · Format PDF</span>
        </div>
        <div className="up-card-body">
          <div
            className={`drop-zone${dragging ? ' dragging' : ''}`}
            onClick={handleSimulateUpload}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <div className="drop-icon">📄</div>
            <div className="drop-title">Klik untuk simulasi unggah PDF</div>
            <div className="drop-sub">atau drag & drop file PDF · maks. 5 MB</div>
            <div className="drop-note">
              💡 Mode dummy: klik untuk mensimulasikan upload.<br/>
              Integrasi PDF nyata tersedia di <code>src/services/nlp.js</code>
            </div>
          </div>
          <input ref={inputRef} type="file" accept=".pdf" style={{ display: 'none' }} />

          {files.length > 0 && (
            <div className="file-list">
              {files.map((f, i) => (
                <div key={i} className="file-item">
                  <span className="file-icon">📄</span>
                  <span className="file-name">{f.name}</span>
                  <span className="file-status">✓ Terunggah</span>
                  <button className="file-remove" onClick={() => removeFile(i)}>×</button>
                </div>
              ))}
            </div>
          )}

          {files.length > 0 && (
            <div className="up-actions">
              <button className="btn-run" onClick={onGoRanking}>
                ⚡ Jalankan Screening AI
              </button>
              <span className="up-actions-note">
                {files.length} CV · Mode dummy: skor dari data statis
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Panduan integrasi */}
      <div className="up-card up-card-guide">
        <div className="up-card-hdr">
          <span className="card-title">📂 Integrasi NLP (TODO)</span>
          <span className="badge badge-amber">Siap dikembangkan</span>
        </div>
        <div className="up-card-body guide-body">
          <div className="guide-step">
            <span className="guide-num">1</span>
            <div>
              <div className="guide-label">Ekstraksi teks PDF</div>
              <div className="guide-desc">Implementasikan <code>extractCVText(file)</code> di <code>src/services/nlp.js</code> menggunakan <code>pdfjs-dist</code> atau <code>pdf-parse</code></div>
            </div>
          </div>
          <div className="guide-step">
            <span className="guide-num">2</span>
            <div>
              <div className="guide-label">Ekstraksi informasi kandidat</div>
              <div className="guide-desc">Kirim teks ke Anthropic API via <code>extractCandidateInfo()</code> untuk mendapatkan nama, email, skill, pendidikan, pengalaman secara otomatis</div>
            </div>
          </div>
          <div className="guide-step">
            <span className="guide-num">3</span>
            <div>
              <div className="guide-label">Scoring & ranking</div>
              <div className="guide-desc">Gunakan <code>scoreCandidate(candidateInfo, jobDescription)</code> untuk mendapatkan skor kesesuaian dengan JD, lalu tampilkan di tabel peringkat</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
