-- Opsi A: Tracking perangkat (maks 2 siswa per device_id, per modul, per kelas)
ALTER TABLE quiz_logs   ADD COLUMN IF NOT EXISTS device_id VARCHAR(64);
ALTER TABLE lab_logs    ADD COLUMN IF NOT EXISTS device_id VARCHAR(64);
ALTER TABLE reflections ADD COLUMN IF NOT EXISTS device_id VARCHAR(64);

CREATE INDEX IF NOT EXISTS idx_quiz_logs_device   ON quiz_logs (device_id, kode_modul);
CREATE INDEX IF NOT EXISTS idx_lab_logs_device    ON lab_logs (device_id, kode_modul);
CREATE INDEX IF NOT EXISTS idx_reflections_device ON reflections (device_id, kode_modul);
