-- =========================================================
-- MIGRASI 002: SINKRONISASI TABEL modules DENGAN SILABUS PjBL FINAL
-- Kelas XI : Proyek "Membangun Server Kantor Startup dari Nol"
-- Kelas XII: Proyek "Layanan Hosting, Cloud & Kesiapan UKK"
-- =========================================================

INSERT INTO modules (kode_modul, tingkat, semester, judul, tp_kode, lingkup_materi, urutan) VALUES
  -- Kelas XI Semester 1 (Mini-Project 1: Fondasi Linux & Layanan Dasar)
  ('ATP-01', 'XI',  1, '1.1 Pra-ASJ & Arsitektur NOS',                  'TP-1', 'OS Desktop vs Server, CLI & Virtualisasi',         1),
  ('ATP-02', 'XI',  1, '1.2-1.3 Fundamental Linux I & II',              'TP-1', 'FHS, Navigasi, Manajemen File, Pipe & Systemctl',  2),
  ('ATP-03', 'XI',  1, '1.4-1.5 Debian 12 LVM, IP Statis & Repo',       'TP-2', 'Instalasi Server, LVM, IP Statis & apt',           3),
  ('ATP-04', 'XI',  1, '1.6-1.7 User, Hak Akses, OpenSSH & Backup',     'TP-2', 'Least Privilege, chmod/chown, SSH & rsync',        4),
  ('ATP-05', 'XI',  1, '2.1-2.2 DHCP Server (Siklus DORA)',             'TP-3', 'Pool IP, Lease Time & Static Binding',             5),
  ('ATP-06', 'XI',  1, '2.3-2.4 DNS Server (BIND9)',                    'TP-3', 'Forward/Reverse Zone & Record SOA/NS/A/PTR/MX',    6),

  -- Kelas XI Semester 2 (Mini-Project 2: Layanan Aplikasi & Komunikasi)
  ('ATP-07', 'XI',  2, '3.1-3.2 File Server (FTP/SFTP & Samba)',        'TP-4', 'Berbagi Berkas Lintas OS & Hak Akses RO/RW',       7),
  ('ATP-08', 'XI',  2, '3.3-3.4 Web Server, Virtual Host & SSL',        'TP-5', 'HTTP/HTTPS, Apache/Nginx & Sertifikat SSL',        8),
  ('ATP-09', 'XI',  2, '3.5 Database Server (MariaDB)',                 'TP-5', 'Basis Data Relasional & Integrasi Web Dinamis',    9),
  ('ATP-10', 'XI',  2, '4.1-4.2 Mail Server & Webmail',                 'TP-6', 'SMTP, POP3/IMAP, Postfix, Dovecot & Roundcube',   10),

  -- Kelas XII Semester 1 (Mini-Project 3: Hosting, Virtualisasi & Keamanan)
  ('ATP-11', 'XII', 1, '5.1-5.2 Control Panel & Shared Hosting',        'TP-1', 'cPanel/aaPanel/ISPConfig & Resource Quota',       11),
  ('ATP-12', 'XII', 1, '5.3-5.4 VPS, Proxmox VE & Docker Container',    'TP-2', 'Hypervisor Tipe 1 vs 2, VM & Kontainer',          12),
  ('ATP-13', 'XII', 1, '6.1-6.4 VPN Server & Firewall Hardening',       'TP-3', 'WireGuard/OpenVPN, CIA Triad, UFW & Fail2Ban',    13),

  -- Kelas XII Semester 2 (Capstone Project / Simulasi UKK)
  ('ATP-14', 'XII', 2, '7.1-7.4 Monitoring, DRP, Log & Simulasi UKK',   'TP-4', 'SNMP/Zabbix, Backup 3-2-1, Audit Log & Capstone', 14)
ON CONFLICT (kode_modul) DO UPDATE SET
  tingkat        = EXCLUDED.tingkat,
  semester       = EXCLUDED.semester,
  judul          = EXCLUDED.judul,
  tp_kode        = EXCLUDED.tp_kode,
  lingkup_materi = EXCLUDED.lingkup_materi,
  urutan         = EXCLUDED.urutan;

-- Pastikan setiap kombinasi (kelas, kode_modul) tetap terdaftar di class_module_access
INSERT INTO class_module_access (kelas, kode_modul, is_unlocked, unlocked_at)
SELECT
  k.kelas,
  m.kode_modul,
  (m.kode_modul = 'ATP-01') AS is_unlocked,
  CASE WHEN m.kode_modul = 'ATP-01' THEN NOW() ELSE NULL END AS unlocked_at
FROM (VALUES ('XI TJKT 1'), ('XI TJKT 2'), ('XII TJKT 1'), ('XII TJKT 2')) AS k(kelas)
CROSS JOIN modules m
ON CONFLICT (kelas, kode_modul) DO NOTHING;
