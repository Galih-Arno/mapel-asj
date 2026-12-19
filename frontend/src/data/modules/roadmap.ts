export interface RoadmapNode {
  id: string;
  nomor: string;
  judul: string;
  ringkasan: string;
  tingkat: '11' | '12';
  kodeAtp: string;   // Terhubung ke status buka/kunci & nilai DB backend
  slug: string;      // Rute /modul/:slug yang sudah aktif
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
  // Percontohan pemecahan ATP-01 -> 2 modul mikro
  {
    id: 'modul-01',
    nomor: '01',
    judul: 'Pra-ASJ: Perangkat & IP Lokal',
    ringkasan: 'Peran CPU, RAM, Storage, NIC, dan pemetaan alamat IP unik berdasarkan nomor absen.',
    tingkat: '11',
    kodeAtp: 'ATP-01',
    slug: 'atp-01',
    ready: true,
  },
  {
    id: 'modul-02',
    nomor: '02',
    judul: 'Arsitektur NOS (GUI vs CLI)',
    ringkasan: 'Perbedaan OS Desktop dan OS Server serta alasan teknisi memakai layar terminal.',
    tingkat: '11',
    kodeAtp: 'ATP-01',
    slug: 'atp-01',
    ready: true,
  },
  // Percontohan pemecahan ATP-02 -> 2 modul mikro
  {
    id: 'modul-03',
    nomor: '03',
    judul: 'Fundamental Linux 1: FHS & Navigasi',
    ringkasan: 'Mengenal struktur folder server (/, /etc, /var, /home) dan perintah navigasi dasar.',
    tingkat: '11',
    kodeAtp: 'ATP-02',
    slug: 'atp-02',
    ready: true,
  },
  {
    id: 'modul-04',
    nomor: '04',
    judul: 'Fundamental Linux 2: Pipe & Log',
    ringkasan: 'Manipulasi berkas teks, filter data dengan pipe (|) dan grep, serta membaca log server.',
    tingkat: '11',
    kodeAtp: 'ATP-02',
    slug: 'atp-02',
    ready: true,
  },
  // Lanjutan Kelas 11
  { id: 'modul-05', nomor: '05', judul: 'Debian 12: IP Statis & Repo', ringkasan: 'Mengatur IP statis, repositori APT, dan uji koneksi dasar.', tingkat: '11', kodeAtp: 'ATP-03', slug: 'atp-03', ready: false },
  { id: 'modul-06', nomor: '06', judul: 'User, Grup & Hak Akses', ringkasan: 'Prinsip least privilege, sudo, chmod, dan chown.', tingkat: '11', kodeAtp: 'ATP-04', slug: 'atp-04', ready: false },
  { id: 'modul-07', nomor: '07', judul: 'Remote Server (SSH Hardening)', ringkasan: 'Telnet vs SSH, SSH key-based auth, dan pengamanan port.', tingkat: '11', kodeAtp: 'ATP-05', slug: 'atp-05', ready: false },
  { id: 'modul-08', nomor: '08', judul: 'DHCP Server', ringkasan: 'Siklus DORA, pool IP, lease time, dan static binding MAC.', tingkat: '11', kodeAtp: 'ATP-06', slug: 'atp-06', ready: false },
  { id: 'modul-09', nomor: '09', judul: 'DNS Server (BIND9)', ringkasan: 'Forward & reverse zone, record A/PTR/CNAME/MX, uji dig.', tingkat: '11', kodeAtp: 'ATP-07', slug: 'atp-07', ready: false },
  { id: 'modul-10', nomor: '10', judul: 'File Server (SFTP & Samba)', ringkasan: 'Berbagi folder lintas OS dengan hak akses baca dan tulis.', tingkat: '11', kodeAtp: 'ATP-08', slug: 'atp-08', ready: false },
  { id: 'modul-11', nomor: '11', judul: 'Web Server & MariaDB', ringkasan: 'Virtual host, SSL/TLS HTTPS, dan koneksi database.', tingkat: '11', kodeAtp: 'ATP-09', slug: 'atp-09', ready: false },
  // Kelas 12
  { id: 'modul-12', nomor: '12', judul: 'Mail Server & Control Panel', ringkasan: 'Postfix, Dovecot, webmail, dan panel hosting.', tingkat: '12', kodeAtp: 'ATP-10', slug: 'atp-10', ready: false },
  { id: 'modul-13', nomor: '13', judul: 'Proxmox VE & Docker', ringkasan: 'Virtualisasi VM tipe 1 dan pengenalan kontainer.', tingkat: '12', kodeAtp: 'ATP-11', slug: 'atp-11', ready: false },
  { id: 'modul-14', nomor: '14', judul: 'VPN Server', ringkasan: 'Tunneling terenkripsi WireGuard / OpenVPN & NAT.', tingkat: '12', kodeAtp: 'ATP-12', slug: 'atp-12', ready: false },
  { id: 'modul-15', nomor: '15', judul: 'Firewall, Backup & Monitoring', ringkasan: 'UFW, Fail2Ban, strategi backup 3-2-1, dan pemantauan.', tingkat: '12', kodeAtp: 'ATP-13', slug: 'atp-13', ready: false },
  { id: 'modul-16', nomor: '16', judul: 'Audit Log & Simulasi UKK', ringkasan: 'Integrasi seluruh layanan dan troubleshooting terpadu.', tingkat: '12', kodeAtp: 'ATP-14', slug: 'atp-14', ready: false },
];
