export interface RoadmapNode {
  id: string;
  nomor: string;
  judul: string;
  ringkasan: string;
  tingkat: '11' | '12';
  semester: 1 | 2;
  kodeAtp: string;   // Sinkron 100% dengan modules.kode_modul di Neon
  slug: string;      // Rute /modul/:slug
  ready: boolean;
}

export const KELAS_UI_MAP: Record<'11' | '12', { label: string; db: string }[]> = {
  '11': [
    { label: '11 TKJ 1', db: 'XI TJKT 1' },
    { label: '11 TKJ 2', db: 'XI TJKT 2' },
  ],
  '12': [
    { label: '12 TKJ 1', db: 'XII TJKT 1' },
    { label: '12 TKJ 2', db: 'XII TJKT 2' },
  ],
};

export function formatKelasUi(dbKelas: string): string {
  return dbKelas
    .replace('XII TJKT', '12 TKJ')
    .replace('XI TJKT', '11 TKJ');
}

export const ROADMAP_NODES: RoadmapNode[] = [
  // =========================================================================
  // KELAS 11 TKJ — 14 MODUL (ATP-01 s.d. ATP-10)
  // =========================================================================
  // Semester 1
  {
    id: 'xi-modul-01',
    nomor: '01',
    judul: 'Pra-ASJ: Perangkat Server & IP Lokal',
    ringkasan: 'Peran CPU, RAM, Storage, NIC, dan pemetaan alamat IP unik berdasarkan nomor absen.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-01',
    slug: 'atp-01',
    ready: true,
  },
  {
    id: 'xi-modul-02',
    nomor: '02',
    judul: 'Arsitektur NOS (GUI vs CLI)',
    ringkasan: 'Perbedaan OS Desktop dan OS Server serta alasan teknisi memakai layar terminal.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-01',
    slug: 'atp-01-nos',
    ready: true,
  },
  {
    id: 'xi-modul-03',
    nomor: '03',
    judul: 'Fundamental Linux 1: FHS & Navigasi',
    ringkasan: 'Mengenal struktur folder server (/, /etc, /var, /home) dan perintah navigasi dasar.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-02',
    slug: 'atp-02',
    ready: true,
  },
  {
    id: 'xi-modul-04',
    nomor: '04',
    judul: 'Fundamental Linux 2: Pipe, grep & Log',
    ringkasan: 'Manipulasi berkas teks, filter data dengan pipe (|) dan grep, serta membaca log server.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-02',
    slug: 'atp-02-pipe',
    ready: true,
  },
  {
    id: 'xi-modul-05',
    nomor: '05',
    judul: 'Instalasi Debian 12 & Partisi LVM',
    ringkasan: 'Menyiapkan VM server Debian 12 CLI dan merancang skema partisi disk/LVM.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-03',
    slug: 'atp-03',
    ready: true,
  },
  {
    id: 'xi-modul-06',
    nomor: '06',
    judul: 'IP Statis & Repositori APT',
    ringkasan: 'Konfigurasi alamat IP statis, gateway, repositori APT, dan uji koneksi dasar.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-03',
    slug: 'atp-03-ip',
    ready: true,
  },
  {
    id: 'xi-modul-07',
    nomor: '07',
    judul: 'User, Grup & Hak Akses (chmod/chown)',
    ringkasan: 'Prinsip least privilege, sudo, manajemen user/grup, dan izin berkas Linux.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-04',
    slug: 'atp-04',
    ready: true,
  },
  {
    id: 'xi-modul-08',
    nomor: '08',
    judul: 'Remote Server (SSH Hardening) & Backup',
    ringkasan: 'Telnet vs SSH, SSH key-based auth, pengamanan port, dan backup dasar rsync.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-04',
    slug: 'atp-04-ssh',
    ready: true,
  },
  {
    id: 'xi-modul-09',
    nomor: '09',
    judul: 'DHCP Server (Siklus DORA)',
    ringkasan: 'Pembagian IP otomatis, pool/range, lease time, dan static binding MAC.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-05',
    slug: 'atp-05',
    ready: true,
  },
  {
    id: 'xi-modul-10',
    nomor: '10',
    judul: 'DNS Server (BIND9)',
    ringkasan: 'Forward & reverse zone, record SOA/NS/A/PTR/CNAME/MX, serta uji dig/nslookup.',
    tingkat: '11',
    semester: 1,
    kodeAtp: 'ATP-06',
    slug: 'atp-06',
    ready: true,
  },
  // Semester 2
  {
    id: 'xi-modul-11',
    nomor: '11',
    judul: 'File Server (FTP/SFTP & Samba)',
    ringkasan: 'Berbagi berkas lintas OS Windows/Linux dengan hak akses baca/tulis (RO/RW).',
    tingkat: '11',
    semester: 2,
    kodeAtp: 'ATP-07',
    slug: 'atp-07',
    ready: true,
  },
  {
    id: 'xi-modul-12',
    nomor: '12',
    judul: 'Web Server, Virtual Host & SSL/TLS',
    ringkasan: 'Layanan HTTP/HTTPS dengan Apache2/Nginx, virtual host, dan sertifikat SSL.',
    tingkat: '11',
    semester: 2,
    kodeAtp: 'ATP-08',
    slug: 'atp-08',
    ready: true,
  },
  {
    id: 'xi-modul-13',
    nomor: '13',
    judul: 'Database Server (MariaDB)',
    ringkasan: 'Basis data relasional, manajemen user/privilege SQL, dan integrasi web dinamis.',
    tingkat: '11',
    semester: 2,
    kodeAtp: 'ATP-09',
    slug: 'atp-09',
    ready: true,
  },
  {
    id: 'xi-modul-14',
    nomor: '14',
    judul: 'Mail Server & Webmail (Postfix/Dovecot/Roundcube)',
    ringkasan: 'Alur SMTP, IMAP/POP3, MX record DNS, dan antarmuka webmail Roundcube.',
    tingkat: '11',
    semester: 2,
    kodeAtp: 'ATP-10',
    slug: 'atp-10',
    ready: true,
  },

  // =========================================================================
  // KELAS 12 TKJ — 9 MODUL (ATP-11 s.d. ATP-14)
  // =========================================================================
  // Semester 1
  {
    id: 'xii-modul-01',
    nomor: '01',
    judul: 'Refresh Perintah Linux & CLI',
    ringkasan: 'Penyegaran FHS, grep/awk/tail, hak akses, systemctl, dan utilitas ip/ss/ping.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-11',
    slug: 'atp-11',
    ready: true,
  },
  {
    id: 'xii-modul-02',
    nomor: '02',
    judul: 'Control Panel & Shared Hosting',
    ringkasan: 'Pengelolaan hosting multi-tenant (cPanel/aaPanel/ISPConfig) dan resource quota.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-11',
    slug: 'atp-11-hosting',
    ready: true,
  },
  {
    id: 'xii-modul-03',
    nomor: '03',
    judul: 'VPS & Hypervisor (Proxmox VE)',
    ringkasan: 'Perbedaan hypervisor tipe 1 vs tipe 2 serta pengelolaan vCPU, RAM, dan disk VM.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-12',
    slug: 'atp-12',
    ready: true,
  },
  {
    id: 'xii-modul-04',
    nomor: '04',
    judul: 'Pengantar Docker Container',
    ringkasan: 'Konsep image, container, volume, port mapping, dan perbandingan VM vs Docker.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-12',
    slug: 'atp-12-docker',
    ready: true,
  },
  {
    id: 'xii-modul-05',
    nomor: '05',
    judul: 'VPN Server (WireGuard / OpenVPN)',
    ringkasan: 'Tunneling terenkripsi, IP forwarding, NAT, dan uji rute trafik privat.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-13',
    slug: 'atp-13',
    ready: true,
  },
  {
    id: 'xii-modul-06',
    nomor: '06',
    judul: 'Firewall (ufw) & Fail2Ban',
    ringkasan: 'Prinsip CIA Triad, aturan ALLOW/DENY port dengan ufw, dan proteksi brute-force.',
    tingkat: '12',
    semester: 1,
    kodeAtp: 'ATP-13',
    slug: 'atp-13-fw',
    ready: true,
  },
  // Semester 2
  {
    id: 'xii-modul-07',
    nomor: '07',
    judul: 'Monitoring, Auto-Backup 3-2-1 & DRP',
    ringkasan: 'Pemantauan SNMP/Zabbix/Netdata, skrip cron backup otomatis, dan pemulihan bencana.',
    tingkat: '12',
    semester: 2,
    kodeAtp: 'ATP-14',
    slug: 'atp-14',
    ready: true,
  },
  {
    id: 'xii-modul-08',
    nomor: '08',
    judul: 'Audit Log & Troubleshooting Terpadu',
    ringkasan: 'Analisis log sistem/layanan dan simulasi perbaikan gangguan server berwaktu.',
    tingkat: '12',
    semester: 2,
    kodeAtp: 'ATP-14',
    slug: 'atp-14-log',
    ready: true,
  },
  {
    id: 'xii-modul-09',
    nomor: '09',
    judul: 'Proyek Mandiri (Mini Cloud UMKM/Sekolah)',
    ringkasan: 'Rancang & bangun server produksi Docker + HTTPS + VPN + Firewall + Backup + Monitoring.',
    tingkat: '12',
    semester: 2,
    kodeAtp: 'ATP-14',
    slug: 'atp-14-proyek',
    ready: true,
  },
];
