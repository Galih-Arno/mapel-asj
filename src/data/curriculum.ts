export interface AtpModule {
  id: string;
  number: number;
  grade: 11 | 12;
  semester: 1 | 2;
  title: string;
  atp: string;
  jp: number;
  scope: string[];
  ready?: boolean;
}

export const curriculumData: AtpModule[] = [
  // Kelas 11 Semester 1
  {
    id: "atp-01",
    number: 1,
    grade: 11,
    semester: 1,
    title: "Pra-ASJ: Komputer & Jaringan Dasar",
    atp: "Memahami perangkat komputer, sistem operasi, struktur file/folder, dan konsep alamat IP dasar sebelum masuk ke server.",
    jp: 24,
    scope: ["Perangkat keras & fungsi dasar", "Desktop vs. Server (CLI vs. GUI)", "Operasi keyboard/mouse & hierarki folder", "Konsep IP Address, Subnet Mask, & IP lokal"],
    ready: true,
  },
  {
    id: "atp-02",
    number: 2,
    grade: 11,
    semester: 1,
    title: "Virtualisasi & Instalasi OS Server",
    atp: "Menyiapkan mesin virtual dan menginstal OS Linux Server (Debian 12) hingga siap pakai.",
    jp: 24,
    scope: ["VirtualBox / Proxmox VE", "Alokasi vCPU, RAM, & disk", "Partisi standar (/, /boot, /home, /var, swap)", "Instalasi Debian CLI & snapshot awal"],
  },
  {
    id: "atp-03",
    number: 3,
    grade: 11,
    semester: 1,
    title: "Terminal & Administrasi Sistem Dasar",
    atp: "Menavigasi terminal Linux, mengelola file/pengguna dengan prinsip least privilege, mengatur IP statis, dan membaca pesan galat.",
    jp: 36,
    scope: ["Navigasi CLI (ls, cd, cp, mv, rm, nano)", "Manajemen akun & grup (useradd, sudo)", "Hak akses chmod/chown", "IP statis & pembacaan pesan galat"],
  },
  {
    id: "atp-04",
    number: 4,
    grade: 11,
    semester: 1,
    title: "Remote Server (SSH)",
    atp: "Mengelola server dari komputer klien secara aman melalui akses jarak jauh terenkripsi.",
    jp: 24,
    scope: ["Telnet vs. SSH", "Konfigurasi OpenSSH", "Hardening port & matikan root login", "Pengenalan SSH Key-Based Auth"],
  },
  // Kelas 11 Semester 2
  {
    id: "atp-05",
    number: 5,
    grade: 11,
    semester: 2,
    title: "DHCP Server",
    atp: "Mengonfigurasi pembagian alamat IP otomatis beserta reservasi perangkat penting.",
    jp: 24,
    scope: ["Siklus DORA", "Perencanaan pool, gateway, DNS, lease time", "Konfigurasi ISC/Kea DHCP", "Static IP Binding (MAC Address)"],
  },
  {
    id: "atp-06",
    number: 6,
    grade: 11,
    semester: 2,
    title: "DNS Server (BIND9)",
    atp: "Membangun resolusi nama domain lokal unik untuk layanan jaringan internal.",
    jp: 30,
    scope: ["Hierarki DNS & Resource Record", "Forward & Reverse Lookup Zone", "Validasi named-checkzone", "Uji dig / nslookup"],
  },
  {
    id: "atp-07",
    number: 7,
    grade: 11,
    semester: 2,
    title: "FTP & File Server",
    atp: "Menyediakan layanan berbagi berkas lintas platform dengan pembagian hak baca dan tulis.",
    jp: 24,
    scope: ["FTP, SFTP, & Samba (SMB)", "ProFTPD (chroot jail)", "Konfigurasi Samba", "Hak akses Read-Only & Read-Write"],
  },
  {
    id: "atp-08",
    number: 8,
    grade: 11,
    semester: 2,
    title: "Web Server & Database Server",
    atp: "Menjalankan situs web lokal berbasis domain sendiri yang terhubung ke basis data dan diamankan SSL/TLS.",
    jp: 30,
    scope: ["HTTP/HTTPS & kode status", "Apache2/Nginx Virtual Host & SSL", "MariaDB & user aplikasi", "Integrasi web dinamis sederhana"],
  },
  // Kelas 12 Semester 1
  {
    id: "atp-09",
    number: 9,
    grade: 12,
    semester: 1,
    title: "Mail Server & Webmail",
    atp: "Mengoperasikan layanan surat elektronik internal yang terhubung dengan DNS dan Webmail.",
    jp: 36,
    scope: ["MUA, MTA (Postfix), MDA (Dovecot)", "SMTP, POP3, IMAP", "MX Record & Roundcube", "Analisis /var/log/mail.log"],
  },
  {
    id: "atp-10",
    number: 10,
    grade: 12,
    semester: 1,
    title: "Shared, Dedicated, & Control Panel Hosting",
    atp: "Mengelola domain, berkas situs, basis data, dan email melalui panel kendali web.",
    jp: 36,
    scope: ["Shared vs. VPS vs. Dedicated", "aaPanel / ISPConfig", "Disk quota & bandwidth", "Manajemen akun hosting"],
  },
  {
    id: "atp-11",
    number: 11,
    grade: 12,
    semester: 1,
    title: "VPS & Pengantar Docker",
    atp: "Menyediakan lingkungan server virtual mandiri, mengatur kapasitas sumber daya, dan mengenal kontainerisasi modern.",
    jp: 36,
    scope: ["Hypervisor Tipe 1 (Proxmox) vs. Tipe 2", "Managed vs. Unmanaged VPS", "Alokasi vCPU, RAM, disk", "Pengantar Docker (Image & Container)"],
  },
  // Kelas 12 Semester 2
  {
    id: "atp-12",
    number: 12,
    grade: 12,
    semester: 2,
    title: "VPN Server",
    atp: "Membangun jalur koneksi terenkripsi untuk mengakses layanan jaringan internal.",
    jp: 30,
    scope: ["Tunneling & enkripsi", "PPTP vs. OpenVPN / WireGuard", "IP Forwarding & NAT", "Uji akses layanan internal tertutup"],
  },
  {
    id: "atp-13",
    number: 13,
    grade: 12,
    semester: 2,
    title: "Sistem Kontrol, Keamanan, & Monitoring",
    atp: "Menerapkan firewall dasar, pencadangan data otomatis, serta pemantauan kesehatan server.",
    jp: 36,
    scope: ["CIA Triad & ufw/iptables", "Fail2Ban dasar", "Backup 3-2-1 & cron", "SNMP / Netdata / Zabbix / Cacti"],
  },
  {
    id: "atp-14",
    number: 14,
    grade: 12,
    semester: 2,
    title: "Proyek Terpadu & Simulasi UKK",
    atp: "Merangkai seluruh layanan dalam satu server utuh dan memperbaiki gangguan berwaktu.",
    jp: 42,
    scope: ["Integrasi layanan utuh", "Troubleshooting berbasis log", "Dokumentasi topologi & IP plan", "Simulasi UKK berwaktu"],
  },
];
