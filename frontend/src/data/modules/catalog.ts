export interface ModuleMeta {
  kode: string;
  slug: string;
  judul: string;
  ringkasan: string;
  tingkat: 'XI' | 'XII';
  semester: 1 | 2;
  jp: number;
  ready: boolean;
}

export const MODULE_CATALOG: ModuleMeta[] = [
  { kode: 'ATP-01', slug: 'atp-01', judul: 'Pra-ASJ: Komputer & Jaringan Dasar', ringkasan: 'CPU, RAM, Storage, CLI vs GUI, dan IP unik.', tingkat: 'XI', semester: 1, jp: 24, ready: true },
  { kode: 'ATP-02', slug: 'atp-02', judul: 'Fundamental Linux I & II', ringkasan: 'Struktur FHS, navigasi direktori, pipe, dan log.', tingkat: 'XI', semester: 1, jp: 24, ready: true },
  { kode: 'ATP-03', slug: 'atp-03', judul: 'Instalasi Debian 12 & LVM', ringkasan: 'Partisi LVM, IP statis, repositori APT.', tingkat: 'XI', semester: 1, jp: 24, ready: false },
  { kode: 'ATP-04', slug: 'atp-04', judul: 'User, Grup & Hak Akses', ringkasan: 'Least privilege, chmod/chown, sudo.', tingkat: 'XI', semester: 1, jp: 18, ready: false },
  { kode: 'ATP-05', slug: 'atp-05', judul: 'OpenSSH Hardening & Backup', ringkasan: 'Akses jarak jauh aman, rsync, snapshot.', tingkat: 'XI', semester: 1, jp: 18, ready: false },
  { kode: 'ATP-06', slug: 'atp-06', judul: 'DHCP & DNS Server (BIND9)', ringkasan: 'Siklus DORA, forward/reverse zone.', tingkat: 'XI', semester: 2, jp: 27, ready: false },
  { kode: 'ATP-07', slug: 'atp-07', judul: 'File Server (SFTP & Samba)', ringkasan: 'Berbagi folder lintas OS dengan hak akses.', tingkat: 'XI', semester: 2, jp: 27, ready: false },
  { kode: 'ATP-08', slug: 'atp-08', judul: 'Web Server & SSL/TLS', ringkasan: 'Virtual host, HTTPS, reverse proxy.', tingkat: 'XI', semester: 2, jp: 27, ready: false },
  { kode: 'ATP-09', slug: 'atp-09', judul: 'Database & Mail Server', ringkasan: 'MariaDB, Postfix/Dovecot, webmail.', tingkat: 'XI', semester: 2, jp: 27, ready: false },
  { kode: 'ATP-10', slug: 'atp-10', judul: 'Control Panel Hosting', ringkasan: 'Multi-tenant, quota disk & bandwidth.', tingkat: 'XII', semester: 1, jp: 27, ready: false },
  { kode: 'ATP-11', slug: 'atp-11', judul: 'Proxmox VE & Docker', ringkasan: 'Hypervisor tipe 1, VM, dan kontainer.', tingkat: 'XII', semester: 1, jp: 27, ready: false },
  { kode: 'ATP-12', slug: 'atp-12', judul: 'VPN & Firewall Hardening', ringkasan: 'WireGuard/OpenVPN, UFW, Fail2Ban.', tingkat: 'XII', semester: 1, jp: 27, ready: false },
  { kode: 'ATP-13', slug: 'atp-13', judul: 'Monitoring & Auto-Backup', ringkasan: 'SNMP, Zabbix/Netdata, aturan 3-2-1.', tingkat: 'XII', semester: 2, jp: 27, ready: false },
  { kode: 'ATP-14', slug: 'atp-14', judul: 'Audit Log & Simulasi UKK', ringkasan: 'Troubleshooting terpadu & sidang proyek.', tingkat: 'XII', semester: 2, jp: 27, ready: false },
];
