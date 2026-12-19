-- Tabel Jawaban Refleksi / Exit Ticket Siswa per Modul
CREATE TABLE IF NOT EXISTS reflections (
  id SERIAL PRIMARY KEY,
  nisn VARCHAR(20) NOT NULL REFERENCES students(nisn) ON DELETE CASCADE,
  kode_modul VARCHAR(20) NOT NULL,
  jawaban_esai TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (nisn, kode_modul)
);
