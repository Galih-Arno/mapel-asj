-- =====================================================================
-- 004_sync_ssot_modules.sql
-- Single Source of Truth (Opsi A: Live DB PjBL 1.1 - 7.4)
-- Sekaligus memisahkan kode_tp unik XI vs XII agar tidak tabrakan
-- pada constraint UNIQUE (nisn, kode_tp) di tabel teacher_grades.
-- =====================================================================

INSERT INTO modules (kode_modul, tingkat, semester, judul, tp_kode, lingkup_materi, urutan) VALUES
  ('ATP-01', 'XI',  1, '1.1 Pra-ASJ & Arsitektur NOS',          'XI-TP-1',  'Fondasi NOS & CLI',             1),
  ('ATP-02', 'XI',  1, '1.2-1.3 Fundamental Linux I & II',      'XI-TP-1',  'Fundamental Linux',             2),
  ('ATP-03', 'XI',  1, '1.4-1.5 Debian 12 LVM, IP & Repo',      'XI-TP-2',  'Instalasi Server & Jaringan',   3),
  ('ATP-04', 'XI',  1, '1.6-1.7 User, SSH & Backup',            'XI-TP-2',  'Keamanan & Akses Jarak Jauh',   4),
  ('ATP-05', 'XI',  1, '2.1-2.2 DHCP Server',                   'XI-TP-3',  'Pengalamatan Dinamis',          5),
  ('ATP-06', 'XI',  1, '2.3-2.4 DNS Server (BIND9)',            'XI-TP-3',  'Resolusi Nama Domain',          6),
  ('ATP-07', 'XI',  2, '3.1-3.2 File Server (SFTP/Samba)',      'XI-TP-4',  'Berbagi Data Lintas OS',        7),
  ('ATP-08', 'XI',  2, '3.3-3.4 Web Server, VHost & SSL',       'XI-TP-5',  'Layanan HTTP/HTTPS',            8),
  ('ATP-09', 'XI',  2, '3.5 Database Server (MariaDB)',         'XI-TP-5',  'Basis Data & Web App',          9),
  ('ATP-10', 'XI',  2, '4.1-4.2 Mail Server & Webmail',         'XI-TP-6',  'SMTP, IMAP, POP3 & Roundcube', 10),
  ('ATP-11', 'XII', 1, '5.1-5.2 Control Panel & Hosting',       'XII-TP-1', 'Control Panel & Multi-Tenant', 11),
  ('ATP-12', 'XII', 1, '5.3-5.4 VPS, Proxmox & Docker',         'XII-TP-2', 'Hypervisor & Kontainer',       12),
  ('ATP-13', 'XII', 1, '6.1-6.4 VPN & Firewall Hardening',      'XII-TP-3', 'Tunneling & Keamanan Server',  13),
  ('ATP-14', 'XII', 2, '7.1-7.4 Monitoring, DRP, Log & UKK',    'XII-TP-4', 'Observabilitas, DRP & UKK',    14)
ON CONFLICT (kode_modul) DO UPDATE SET
  tingkat        = EXCLUDED.tingkat,
  semester       = EXCLUDED.semester,
  judul          = EXCLUDED.judul,
  tp_kode        = EXCLUDED.tp_kode,
  lingkup_materi = EXCLUDED.lingkup_materi,
  urutan         = EXCLUDED.urutan;

-- Migrasi aman jika sudah ada nilai manual guru di teacher_grades
-- dengan kode lama (TP-1..TP-4) agar selaras dengan kode unik XI/XII:
UPDATE teacher_grades tg
SET kode_tp = CASE
  WHEN s.kelas LIKE 'XII%' THEN 'XII-' || tg.kode_tp
  ELSE 'XI-' || tg.kode_tp
END
FROM students s
WHERE s.nisn = tg.nisn
  AND tg.kode_tp ~ '^TP-[1-6]$';
