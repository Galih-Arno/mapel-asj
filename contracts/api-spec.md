# Kontrak API — ASJ Lab Studio v3.0

Base URL: `https://asj-lab-api.mapel-asj.workers.dev`

## Publik (Siswa)
- `GET  /api/students?kelas=...`
- `GET  /api/modules?kelas=...`
- `GET  /api/student/progress?nisn=...`
- `GET  /api/quiz/:kode_modul`
- `POST /api/submit`
- `POST /api/lab-submit`

## Terproteksi (`Authorization: Bearer <GURU_KEY>`)
- `POST   /api/guru/login`
- `POST   /api/guru/module-access`
- `GET    /api/guru/dashboard?kelas=...`
- `POST   /api/guru/manual-grade`
- `DELETE /api/guru/reset-attempt`
- `GET    /api/export-csv?kelas=...`
