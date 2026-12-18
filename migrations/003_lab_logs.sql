-- =========================================================
-- SPRINT 9: TABEL LOG PENILAIAN LAB SIMULASI (TerminalSim)
-- =========================================================

CREATE TABLE IF NOT EXISTS lab_logs (
  id SERIAL PRIMARY KEY,
  nisn VARCHAR(20) NOT NULL REFERENCES students(nisn) ON DELETE CASCADE,
  kode_modul VARCHAR(20) NOT NULL,
  misi_selesai INT NOT NULL DEFAULT 0,
  total_misi INT NOT NULL DEFAULT 1,
  skor_lab INT NOT NULL CHECK (skor_lab BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (nisn, kode_modul)
);
