-- =========================================================
-- SPRINT 1: MIGRASI DATABASE ASJ LAB STUDIO (NEON POSTGRES)
-- =========================================================

-- 1. Tabel Master Modul / ATP & Lingkup Materi
CREATE TABLE IF NOT EXISTS modules (
  kode_modul VARCHAR(20) PRIMARY KEY,
  tingkat VARCHAR(10) NOT NULL,
  semester INT NOT NULL,
  judul VARCHAR(150) NOT NULL,
  tp_kode VARCHAR(20) NOT NULL,
  lingkup_materi VARCHAR(150) NOT NULL,
  urutan INT NOT NULL
);

-- 2. Tabel Kontrol Buka/Kunci Materi per Kelas (diatur Guru)
CREATE TABLE IF NOT EXISTS class_module_access (
  kelas VARCHAR(20) NOT NULL,
  kode_modul VARCHAR(20) NOT NULL REFERENCES modules(kode_modul) ON DELETE CASCADE,
  is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
  unlocked_at TIMESTAMPTZ,
  PRIMARY KEY (kelas, kode_modul)
);

-- 3. Tabel Nilai Manual Guru (TP/Praktik, STS, SAS)
CREATE TABLE IF NOT EXISTS teacher_grades (
  id SERIAL PRIMARY KEY,
  nisn VARCHAR(20) NOT NULL REFERENCES students(nisn) ON DELETE CASCADE,
  kode_tp VARCHAR(20) NOT NULL,
  nilai INT CHECK (nilai BETWEEN 0 AND 100),
  catatan TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (nisn, kode_tp)
);

-- 4. Lengkapi kolom baru pada quiz_logs (aman jika sudah ada)
ALTER TABLE quiz_logs
  ADD COLUMN IF NOT EXISTS is_remedial BOOLEAN NOT NULL DEFAULT FALSE;

-- 5. Seed Master 14 Modul ATP (Kelas XI & XII TJKT)
INSERT INTO modules (kode_modul, tingkat, semester, judul, tp_kode, lingkup_materi, urutan) VALUES
  ('ATP-01', 'XI',  1, 'Pra-ASJ: Komputer & Jaringan Dasar', 'TP-1', 'Fondasi NOS & CLI', 1),
  ('ATP-02', 'XI',  1, 'Virtualisasi & Instalasi Debian 12', 'TP-1', 'Instalasi Server & Partisi', 2),
  ('ATP-03', 'XI',  1, 'Manajemen User, Grup & Hak Akses',   'TP-2', 'Keamanan & Least Privilege', 3),
  ('ATP-04', 'XI',  1, 'Remote Server (OpenSSH Hardening)',  'TP-3', 'Akses Jarak Jauh Aman', 4),
  ('ATP-05', 'XI',  1, 'DHCP Server (Otomasi IP)',           'TP-3', 'Pengalamatan Dinamis', 5),
  ('ATP-06', 'XI',  1, 'DNS Server (BIND9 Forward/Reverse)', 'TP-3', 'Resolusi Nama Domain', 6),
  ('ATP-07', 'XI',  2, 'File Server (SFTP & Samba)',         'TP-4', 'Berbagi Data Lintas OS', 7),
  ('ATP-08', 'XI',  2, 'Web Server, Virtual Host & SSL',     'TP-5', 'Layanan HTTP/HTTPS', 8),
  ('ATP-09', 'XI',  2, 'Database Server (MariaDB)',          'TP-5', 'Basis Data & Aplikasi Web', 9),
  ('ATP-10', 'XI',  2, 'Mail Server & Webmail',              'TP-6', 'SMTP, IMAP, POP3 & Roundcube', 10),
  ('ATP-11', 'XII', 1, 'Control Panel & Multi-Tenant',       'TP-1', 'Hosting & Resource Quota', 11),
  ('ATP-12', 'XII', 1, 'Virtualisasi Proxmox VE & Docker',   'TP-2', 'Hypervisor & Kontainer', 12),
  ('ATP-13', 'XII', 1, 'VPN Server & Firewall Hardening',    'TP-3', 'Tunneling & Keamanan Server', 13),
  ('ATP-14', 'XII', 2, 'Monitoring, Backup & Persiapan UKK', 'TP-4', 'Observabilitas & DRP', 14)
ON CONFLICT (kode_modul) DO UPDATE SET
  tingkat = EXCLUDED.tingkat,
  semester = EXCLUDED.semester,
  judul = EXCLUDED.judul,
  tp_kode = EXCLUDED.tp_kode,
  lingkup_materi = EXCLUDED.lingkup_materi,
  urutan = EXCLUDED.urutan;

-- 6. Seed Default Akses Materi per Kelas
--    ATP-01 terbuka, ATP-02 s.d. ATP-14 terkunci
INSERT INTO class_module_access (kelas, kode_modul, is_unlocked, unlocked_at)
SELECT
  k.kelas,
  m.kode_modul,
  (m.kode_modul = 'ATP-01') AS is_unlocked,
  CASE WHEN m.kode_modul = 'ATP-01' THEN NOW() ELSE NULL END AS unlocked_at
FROM (VALUES ('XI TJKT 1'), ('XI TJKT 2'), ('XII TJKT 1'), ('XII TJKT 2')) AS k(kelas)
CROSS JOIN modules m
ON CONFLICT (kelas, kode_modul) DO NOTHING;
