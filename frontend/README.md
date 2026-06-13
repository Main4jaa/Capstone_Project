# Recruitly — Sistem Screening Kandidat

Aplikasi HR untuk upload CV, ekstraksi otomatis, dan ranking kandidat vs Job Description.

## 🚀 Cara menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173

---

## 📁 Struktur folder

```
src/
├── App.jsx                     # Root component + routing antar halaman
├── index.css                   # Global CSS variables & base styles
├── main.jsx                    # Entry point React
│
├── components/
│   ├── layout/
│   │   └── Sidebar.jsx         # Navigasi sidebar kiri
│   └── ui/
│       └── index.jsx           # Komponen UI reusable (Badge, ScoreBar, Btn, dll)
│
├── data/
│   └── candidates.js           # ⚠️ DATA DUMMY — akan diganti hasil NLP
│
├── hooks/
│   └── useAppContext.jsx        # Global state (React Context)
│
├── pages/
│   ├── Dashboard.jsx           # Halaman dashboard & statistik
│   ├── Upload.jsx              # Halaman upload CV + input JD
│   ├── Ranking.jsx             # Tabel peringkat kandidat (dengan expand inline)
│   └── Detail.jsx              # Halaman detail lengkap satu kandidat
│
└── services/
    └── nlpService.js           # 🔧 PLACEHOLDER — integrasikan Anthropic API di sini
```

---

## 🔧 Integrasi NLP / Anthropic API

Semua logika AI ada di satu tempat:

**`src/services/nlpService.js`**

Tiga fungsi yang perlu diimplementasikan:

### 1. `extractCVInfo(pdfText, jobDescription)`
Ekstrak data terstruktur dari teks CV:
- Nama, email, telepon, lokasi
- Pendidikan (level, jurusan, universitas, IPK)
- Pengalaman kerja (list posisi + deskripsi)
- Skill teknis

```js
// Contoh implementasi dengan Anthropic API:
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1000,
    messages: [{
      role: 'user',
      content: `Ekstrak informasi dari CV ini dan kembalikan JSON:\n\n${pdfText}`
    }]
  })
})
```

### 2. `scoreCandidate(candidateInfo, jobDescription)`
Hitung skor kesesuaian 0–100 untuk 4 dimensi:
- Kecocokan skill (bobot 40%)
- Pengalaman kerja (bobot 30%)
- Pendidikan (bobot 15%)
- Relevansi JD (bobot 15%)

### 3. `extractTextFromPDF(file)`
Gunakan **PDF.js** untuk ekstraksi teks dari file PDF:
```bash
npm install pdfjs-dist
```

---

## 📦 Dependensi yang perlu ditambah untuk NLP

```bash
# Untuk ekstraksi teks PDF
npm install pdfjs-dist

# Sudah ada di package.json:
# react, react-dom, react-router-dom, lucide-react, clsx
```

---

## 🎨 Fitur yang sudah ada (dummy data)

- [x] Dashboard dengan statistik kandidat
- [x] Tabel peringkat dengan sort, search, filter
- [x] Expand inline detail kandidat di tabel
- [x] Halaman detail lengkap (breakdown skor, riwayat kerja, CV)
- [x] Upload zone (simulasi)
- [x] Global state dengan React Context

## 🔜 Yang perlu diimplementasikan

- [ ] Integrasi Anthropic API di `nlpService.js`
- [ ] Ekstraksi teks PDF dengan PDF.js
- [ ] Penyimpanan hasil ke localStorage / backend
- [ ] Autentikasi HR
