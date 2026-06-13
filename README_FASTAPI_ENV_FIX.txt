Perbaikan env FastAPI:
- Isi dua variable supaya aman untuk CRA dan Vite:
  REACT_APP_API_URL=https://backend-recruitly-production.up.railway.app
  VITE_API_URL=https://backend-recruitly-production.up.railway.app
- Jangan pakai /docs di API URL.
- Setelah mengubah .env, restart dev server React/Vite.
