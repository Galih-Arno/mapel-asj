export interface LabMission {
  id: string;
  label: string;
  clue: string;
  match: (cmd: string, ctx: LabContext) => boolean;
}

export interface LabContext {
  absen: number;
  ip: string;
  domain: string;
  host: string;
}

export interface LabConfig {
  key: string;
  title: string;
  welcome: string;
  missions: LabMission[];
  respond: (cmd: string, ctx: LabContext) => string;
}

const norm = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();

export const LAB_CONFIGS: Record<string, (ctx: LabContext) => LabConfig> = {
  // === KELAS 11 TKJ (14 MODUL) ===
  'ATP-01': (ctx) => ({
    key: 'ATP-01',
    title: 'Lab Pra-ASJ: Identitas Server & Koneksi Lokal',
    welcome: `Server Debian siap. IP unik Anda saat ini berbasis nomor absen #${String(ctx.absen).padStart(2, '0')}. Selesaikan 3 tugas di atas secara mandiri.`,
    missions: [
      {
        id: 'cek-ip',
        label: 'Periksa alamat IP aktif pada antarmuka jaringan server',
        clue: 'Gunakan utilitas modern manajemen jaringan untuk melihat alamat IP.',
        match: (c) => {
          const n = norm(c);
          return n === 'ip a' || n === 'ip addr' || n === 'ip address';
        },
      },
      {
        id: 'buat-folder',
        label: 'Buat sebuah direktori kerja baru bernama asj',
        clue: 'Gunakan perintah pembuat direktori diikuti nama folder.',
        match: (c) => norm(c) === 'mkdir asj',
      },
      {
        id: 'uji-gw',
        label: 'Uji konektivitas ke gateway jaringan lokal (.254)',
        clue: 'Kirim paket ICMP ke alamat gateway subnet 192.168.10.x.',
        match: (c) => norm(c).startsWith('ping ') && norm(c).includes('192.168.10.254'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n === 'help') return 'Tugas fokus pada: cek IP, buat direktori kerja, dan uji koneksi gateway.';
      if (n === 'ip a' || n === 'ip addr' || n === 'ip address')
        return `2: eth0: <BROADCAST,MULTICAST,UP>\n    inet ${c.ip}/24 brd 192.168.10.255 scope global eth0\n    hostname: ${c.host}`;
      if (n === 'mkdir asj') return 'Direktori "asj" berhasil dibuat di /home/siswa.';
      if (n === 'ls') return 'dokumen   asj';
      if (n === 'pwd') return '/home/siswa';
      if (n.startsWith('ping ')) {
        const target = n.replace('ping ', '').trim();
        return `PING ${target}: 64 bytes icmp_seq=1 ttl=64 time=0.42 ms\nPING ${target}: 64 bytes icmp_seq=2 ttl=64 time=0.38 ms\n--- 0% packet loss ---`;
      }
      return `bash: ${cmd}: perintah belum sesuai misi ATP-01.`;
    },
  }),

  'XI-MODUL-02': (ctx) => ({
    key: 'XI-MODUL-02',
    title: 'Lab Arsitektur NOS: GUI vs CLI & Sumber Daya',
    welcome: `Mode CLI murni aktif pada ${ctx.host}. Pantau informasi kernel, RAM, dan waktu aktif server.`,
    missions: [
      {
        id: 'cek-kernel',
        label: 'Tampilkan informasi lengkap kernel dan arsitektur OS',
        clue: 'Perintah sistem untuk mencetak nama kernel beserta opsi semua info.',
        match: (c) => norm(c) === 'uname -a' || norm(c) === 'uname -r',
      },
      {
        id: 'cek-ram',
        label: 'Periksa kapasitas RAM terpakai dan tersedia dalam format mudah dibaca',
        clue: 'Gunakan perintah pemantau memori dengan opsi human-readable.',
        match: (c) => norm(c) === 'free -h' || norm(c) === 'free -m',
      },
      {
        id: 'cek-uptime',
        label: 'Lihat berapa lama server sudah menyala beserta rata-rata beban CPU',
        clue: 'Perintah satu kata untuk mengecek durasi aktif server.',
        match: (c) => norm(c) === 'uptime',
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n === 'uname -a') return `Linux ${c.host} 6.1.0-18-amd64 #1 SMP Debian 12 x86_64 GNU/Linux`;
      if (n === 'uname -r') return '6.1.0-18-amd64';
      if (n === 'free -h' || n === 'free -m')
        return `              total        used        free      available\nMem:           2.0Gi       210Mi       1.5Gi       1.8Gi\nSwap:          1.0Gi          0B       1.0Gi`;
      if (n === 'uptime') return ' 15:10:02 up 14 days,  3:22,  1 user,  load average: 0.04, 0.03, 0.01';
      return `bash: ${cmd}: gunakan perintah inspeksi sistem NOS (kernel, memori, durasi aktif).`;
    },
  }),

  'XI-MODUL-03': (ctx) => ({
    key: 'XI-MODUL-03',
    title: 'Lab Fundamental Linux I: FHS & Navigasi',
    welcome: `Jelajahi struktur hierarki direktori Linux (FHS) pada ${ctx.host}.`,
    missions: [
      {
        id: 'pwd',
        label: 'Tampilkan jalur direktori kerja saat ini secara absolut',
        clue: 'Singkatan dari print working directory.',
        match: (c) => norm(c) === 'pwd',
      },
      {
        id: 'ls-la',
        label: 'Tampilkan seluruh isi direktori termasuk file tersembunyi beserta detailnya',
        clue: 'Kombinasi perintah daftar isi dengan opsi format panjang dan semua file.',
        match: (c) => norm(c) === 'ls -la' || norm(c) === 'ls -al',
      },
      {
        id: 'cd-etc',
        label: 'Berpindah ke direktori penyimpanan file konfigurasi sistem',
        clue: 'Di FHS, konfigurasi utama layanan berada tepat di bawah root.',
        match: (c) => norm(c) === 'cd /etc' || norm(c) === 'ls /etc',
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n === 'pwd') return '/home/siswa';
      if (n === 'ls -la' || n === 'ls -al')
        return `drwxr-xr-x 3 siswa siswa 4096 Dec 20 14:00 .\n-rw------- 1 siswa siswa  220 Dec 20 14:00 .bashrc\ndrwxr-xr-x 2 siswa siswa 4096 Dec 20 14:00 lab-fhs`;
      if (n === 'cd /etc' || n === 'ls /etc') return 'ssh   nginx   bind   samba   fstab   hostname   hosts';
      return `bash: ${cmd}: fokus pada navigasi FHS (posisi aktif, daftar lengkap, direktori konfigurasi).`;
    },
  }),

  'XI-MODUL-04': (ctx) => ({
    key: 'XI-MODUL-04',
    title: 'Lab Fundamental Linux II: Pipe, Filter & Log',
    welcome: `Analisis log sistem ${ctx.host} memakai pipe dan filter teks.`,
    missions: [
      {
        id: 'grep-err',
        label: 'Saring baris yang memuat kata "error" dari file syslog memakai operator pipe',
        clue: 'Baca isi /var/log/syslog lalu salurkan lewat tanda | ke penyaring kata.',
        match: (c) => {
          const n = norm(c);
          return n.includes('syslog') && (n.includes('| grep') || n.startsWith('grep ')) && n.includes('error');
        },
      },
      {
        id: 'tail-log',
        label: 'Tampilkan baris-baris paling akhir dari file syslog',
        clue: 'Gunakan perintah pembaca bagian ekor file log.',
        match: (c) => norm(c).startsWith('tail') && norm(c).includes('syslog'),
      },
      {
        id: 'cek-ssh-svc',
        label: 'Periksa status layanan SSH pada systemd',
        clue: 'Gunakan pengelola layanan systemd untuk mengecek kondisi service ssh.',
        match: (c) => norm(c).includes('systemctl status') && norm(c).includes('ssh'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('syslog') && n.includes('grep') && n.includes('error'))
        return `[ERROR] Dec 20 14:11:02 sshd[412]: Failed password for root from ${c.ip}\n[ERROR] Dec 20 14:12:40 nginx[501]: bind() to 0.0.0.0:80 failed`;
      if (n.startsWith('tail') && n.includes('syslog'))
        return `Dec 20 14:14:01 ${c.host} systemd[1]: Started OpenSSH server daemon.\nDec 20 14:14:05 ${c.host} kernel: eth0 link up (${c.ip})`;
      if (n.includes('systemctl status') && n.includes('ssh'))
        return `● ssh.service - OpenBSD Secure Shell server\n   Active: active (running)`;
      return `bash: ${cmd}: gunakan filter log, pembaca baris akhir, dan cek status layanan SSH.`;
    },
  }),

  'XI-MODUL-05': (ctx) => ({
    key: 'XI-MODUL-05',
    title: 'Lab Debian 12 & Partisi LVM',
    welcome: `Periksa struktur blok disk, penggunaan partisi, dan volume LVM pada ${ctx.host}.`,
    missions: [
      {
        id: 'lsblk',
        label: 'Tampilkan daftar perangkat blok disk beserta hierarki partisinya',
        clue: 'Singkatan dari list block devices.',
        match: (c) => norm(c).startsWith('lsblk'),
      },
      {
        id: 'df-h',
        label: 'Cek kapasitas ruang disk terpakai pada setiap mount point dalam satuan mudah dibaca',
        clue: 'Perintah disk free dengan opsi human-readable.',
        match: (c) => norm(c) === 'df -h',
      },
      {
        id: 'lvm-info',
        label: 'Tampilkan informasi Logical Volume yang aktif pada sistem',
        clue: 'Gunakan perintah display untuk Logical Volume di LVM.',
        match: (c) => norm(c).includes('lvs') || norm(c).includes('lvdisplay') || norm(c).includes('vgs'),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.startsWith('lsblk'))
        return `NAME            MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda               8:0    0   40G  0 disk\n├─sda1            8:1    0  512M  0 part /boot\n└─sda2            8:2    0 39.5G  0 part\n  └─vg0-lv_root 254:0    0   30G  0 lvm  /`;
      if (n === 'df -h')
        return `Filesystem                Size  Used Avail Use% Mounted on\n/dev/mapper/vg0-lv_root    30G  3.8G   25G  14% /`;
      if (n.includes('lvs') || n.includes('lvdisplay') || n.includes('vgs'))
        return `  LV      VG   Attr       LSize\n  lv_root vg0  -wi-ao---- 30.00g`;
      return `bash: ${cmd}: gunakan perintah inspeksi block device, disk free, atau LVM.`;
    },
  }),

  'XI-MODUL-06': (ctx) => ({
    key: 'XI-MODUL-06',
    title: 'Lab IP Statis & Repositori APT',
    welcome: `Validasi konfigurasi IP statis ${ctx.ip} dan perbarui indeks paket Debian.`,
    missions: [
      {
        id: 'cek-sources',
        label: 'Baca isi daftar sumber repositori APT Debian',
        clue: 'File repositori utama berada di /etc/apt/sources.list.',
        match: (c) => norm(c).includes('sources.list'),
      },
      {
        id: 'apt-update',
        label: 'Perbarui daftar indeks paket dari repositori APT',
        clue: 'Gunakan perintah manajemen paket Debian dengan aksi update.',
        match: (c) => norm(c).includes('apt update') || norm(c).includes('apt-get update'),
      },
      {
        id: 'cek-route',
        label: 'Periksa tabel routing untuk memastikan default gateway sudah aktif',
        clue: 'Gunakan utilitas ip untuk menampilkan tabel rute.',
        match: (c) => norm(c) === 'ip r' || norm(c) === 'ip route',
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('sources.list'))
        return `deb http://deb.debian.org/debian bookworm main contrib non-free-firmware`;
      if (n.includes('apt update') || n.includes('apt-get update'))
        return `Hit:1 http://deb.debian.org/debian bookworm InRelease\nReading package lists... Done`;
      if (n === 'ip r' || n === 'ip route')
        return `default via 192.168.10.254 dev eth0\n192.168.10.0/24 dev eth0 proto kernel scope link src ${c.ip}`;
      return `bash: ${cmd}: periksa sources.list, perbarui indeks APT, atau cek tabel routing.`;
    },
  }),

  'XI-MODUL-07': (ctx) => ({
    key: 'XI-MODUL-07',
    title: 'Lab User, Grup & Hak Akses',
    welcome: `Kelola identitas user dan terapkan prinsip least privilege pada ${ctx.host}.`,
    missions: [
      {
        id: 'cek-id',
        label: 'Periksa UID, GID, dan daftar grup milik akun aktif',
        clue: 'Perintah singkat dua huruf untuk melihat identitas pengguna.',
        match: (c) => norm(c) === 'id' || norm(c) === 'whoami',
      },
      {
        id: 'chmod-file',
        label: 'Ubah izin file rahasia.txt menjadi hanya pemilik yang dapat membaca & menulis (600)',
        clue: 'Gunakan perintah pengubah mode izin oktal diikuti nama file.',
        match: (c) => norm(c).includes('chmod') && norm(c).includes('600') && norm(c).includes('rahasia.txt'),
      },
      {
        id: 'cek-passwd',
        label: 'Periksa daftar akun yang terdaftar pada file user Linux',
        clue: 'File teks daftar akun berada di dalam /etc/passwd.',
        match: (c) => norm(c).includes('/etc/passwd'),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n === 'id') return 'uid=1000(siswa) gid=1000(siswa) groups=1000(siswa),27(sudo)';
      if (n === 'whoami') return 'siswa';
      if (n.includes('chmod') && n.includes('600') && n.includes('rahasia.txt'))
        return 'Izin file rahasia.txt diperbarui menjadi -rw------- (600).';
      if (n.includes('/etc/passwd'))
        return 'root:x:0:0:root:/root:/bin/bash\nsiswa:x:1000:1000::/home/siswa:/bin/bash';
      return `bash: ${cmd}: gunakan perintah identitas user, ubah mode izin, atau baca daftar akun.`;
    },
  }),

  'XI-MODUL-08': (ctx) => ({
    key: 'XI-MODUL-08',
    title: 'Lab SSH Hardening & Backup',
    welcome: `Amankan akses remote ${ctx.host} (${ctx.ip}) dan uji pencadangan data.`,
    missions: [
      {
        id: 'cek-sshd-cfg',
        label: 'Periksa konfigurasi daemon SSH untuk melihat kebijakan login root',
        clue: 'Baca atau saring /etc/ssh/sshd_config.',
        match: (c) => norm(c).includes('sshd_config'),
      },
      {
        id: 'cek-port-ssh',
        label: 'Lihat socket/port TCP yang sedang listening pada server',
        clue: 'Gunakan utilitas socket statistics modern dengan opsi TCP, UDP, listening, numerik.',
        match: (c) => norm(c).startsWith('ss ') && norm(c).includes('l'),
      },
      {
        id: 'rsync-bak',
        label: 'Jalankan perintah sinkronisasi backup folder data ke /backup',
        clue: 'Gunakan alat backup inkremental khas Linux dengan opsi arsip.',
        match: (c) => norm(c).startsWith('rsync') && norm(c).includes('/backup'),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.includes('sshd_config')) return 'Port 2222\nPermitRootLogin no\nPasswordAuthentication no';
      if (n.startsWith('ss ')) return 'Netid State  Local Address:Port\ntcp   LISTEN 0.0.0.0:2222';
      if (n.startsWith('rsync') && n.includes('/backup')) return 'sent 1,420 bytes  received 38 bytes  backup OK.';
      return `bash: ${cmd}: periksa konfigurasi SSHD, port listening, atau jalankan backup inkremental.`;
    },
  }),

  'XI-MODUL-09': (ctx) => ({
    key: 'XI-MODUL-09',
    title: 'Lab DHCP Server (Siklus DORA)',
    welcome: `Verifikasi layanan isc-dhcp-server dan daftar lease klien pada subnet 192.168.10.0/24.`,
    missions: [
      {
        id: 'dhcp-status',
        label: 'Cek status layanan DHCP Server pada systemd',
        clue: 'Periksa kondisi service isc-dhcp-server.',
        match: (c) => norm(c).includes('systemctl status') && norm(c).includes('dhcp'),
      },
      {
        id: 'dhcp-conf',
        label: 'Baca konfigurasi subnet dan range IP pada dhcpd.conf',
        clue: 'File konfigurasi berada di /etc/dhcp/dhcpd.conf.',
        match: (c) => norm(c).includes('dhcpd.conf'),
      },
      {
        id: 'dhcp-lease',
        label: 'Lihat daftar alamat IP yang sedang disewakan ke klien DHCP',
        clue: 'File lease tersimpan di /var/lib/dhcp/dhcpd.leases.',
        match: (c) => norm(c).includes('dhcpd.leases'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('systemctl status') && n.includes('dhcp'))
        return '● isc-dhcp-server.service - LSB: DHCP server\n   Active: active (running)';
      if (n.includes('dhcpd.conf'))
        return 'subnet 192.168.10.0 netmask 255.255.255.0 {\n  range 192.168.10.50 192.168.10.150;\n  option routers 192.168.10.254;\n}';
      if (n.includes('dhcpd.leases'))
        return `lease ${c.ip} {\n  binding state active;\n  client-hostname "${c.host}";\n}`;
      return `bash: ${cmd}: cek status DHCP, file dhcpd.conf, atau file lease.`;
    },
  }),

  'XI-MODUL-10': (ctx) => ({
    key: 'XI-MODUL-10',
    title: 'Lab DNS Server (BIND9)',
    welcome: `Uji resolusi domain pribadi ${ctx.domain} ke IP ${ctx.ip}.`,
    missions: [
      {
        id: 'bind-status',
        label: 'Periksa status layanan DNS BIND9 pada server',
        clue: 'Cek status service bernama bind9 atau named.',
        match: (c) => norm(c).includes('systemctl status') && (norm(c).includes('bind9') || norm(c).includes('named')),
      },
      {
        id: 'dns-query',
        label: 'Lakukan query DNS terhadap domain pribadi Anda',
        clue: 'Gunakan utilitas lookup DNS (dig atau nslookup) menuju domain lab Anda.',
        match: (c) => {
          const n = norm(c);
          return (n.startsWith('dig ') || n.startsWith('nslookup ')) && n.includes('lab.local');
        },
      },
      {
        id: 'check-zone',
        label: 'Validasi sintaks konfigurasi utama BIND9',
        clue: 'Gunakan alat pemeriksa konfigurasi named bawaan BIND9.',
        match: (c) => norm(c).includes('named-checkconf') || norm(c).includes('named-checkzone'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('bind9') || n.includes('named')) return '● named.service - BIND Domain Name Server\n   Active: active (running)';
      if (n.startsWith('dig ') || n.startsWith('nslookup '))
        return `;; ANSWER SECTION:\n${c.domain}.   600   IN   A   ${c.ip}`;
      if (n.includes('named-check')) return 'OK: konfigurasi zona DNS valid tanpa galat sintaks.';
      return `bash: ${cmd}: cek layanan BIND9, lakukan query domain, atau validasi konfigurasi zona.`;
    },
  }),

  'XI-MODUL-11': (ctx) => ({
    key: 'XI-MODUL-11',
    title: 'Lab File Server (SFTP & Samba)',
    welcome: `Validasi layanan berbagi file lintas OS pada ${ctx.host}.`,
    missions: [
      {
        id: 'smb-status',
        label: 'Periksa status layanan Samba Server',
        clue: 'Gunakan pengelola layanan untuk mengecek service smbd.',
        match: (c) => norm(c).includes('systemctl status') && norm(c).includes('smbd'),
      },
      {
        id: 'testparm',
        label: 'Uji validitas sintaks konfigurasi file berbagi Samba',
        clue: 'Perintah bawaan Samba untuk memvalidasi smb.conf.',
        match: (c) => norm(c).startsWith('testparm') || norm(c).includes('smb.conf'),
      },
      {
        id: 'sftp-check',
        label: 'Coba inisiasi koneksi transfer file terenkripsi menuju server sendiri',
        clue: 'Gunakan klien transfer file berbasis protokol SSH ke IP Anda.',
        match: (c) => norm(c).startsWith('sftp '),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('smbd')) return '● smbd.service - Samba SMB Daemon\n   Active: active (running)';
      if (n.startsWith('testparm') || n.includes('smb.conf')) return 'Loaded services file OK. Share [data-asj] aktif.';
      if (n.startsWith('sftp ')) return `Connected to ${c.ip} over encrypted SSH channel (port 22).`;
      return `bash: ${cmd}: cek layanan smbd, validasi smb.conf, atau uji koneksi SFTP.`;
    },
  }),

  'XI-MODUL-12': (ctx) => ({
    key: 'XI-MODUL-12',
    title: 'Lab Web Server, Virtual Host & SSL/TLS',
    welcome: `Uji konfigurasi HTTP/HTTPS dan Virtual Host untuk ${ctx.domain}.`,
    missions: [
      {
        id: 'nginx-test',
        label: 'Uji sintaks konfigurasi Nginx sebelum melakukan reload layanan',
        clue: 'Gunakan perintah nginx dengan opsi test konfigurasi.',
        match: (c) => norm(c).includes('nginx -t') || norm(c).includes('apachectl configtest'),
      },
      {
        id: 'curl-head',
        label: 'Ambil header respons HTTP dari domain pribadi Anda',
        clue: 'Gunakan perintah transfer URL dengan opsi hanya header.',
        match: (c) => norm(c).startsWith('curl ') && (norm(c).includes('-i') || norm(c).includes('http')),
      },
      {
        id: 'web-port',
        label: 'Pastikan port 80 dan 443 sedang mendengarkan koneksi',
        clue: 'Periksa daftar socket TCP yang listening.',
        match: (c) => norm(c).startsWith('ss '),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('nginx -t') || n.includes('configtest'))
        return 'nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: test is successful';
      if (n.startsWith('curl '))
        return `HTTP/2 200 OK\nserver: nginx/1.22.1\nhost: ${c.domain}\nstrict-transport-security: max-age=31536000`;
      if (n.startsWith('ss '))
        return 'tcp LISTEN 0.0.0.0:80\ntcp LISTEN 0.0.0.0:443';
      return `bash: ${cmd}: uji konfigurasi web server, ambil header HTTP, atau cek port 80/443.`;
    },
  }),

  'XI-MODUL-13': (ctx) => ({
    key: 'XI-MODUL-13',
    title: 'Lab Database Server (MariaDB)',
    welcome: `Periksa layanan basis data MariaDB dan simulasi backup SQL pada ${ctx.host}.`,
    missions: [
      {
        id: 'db-status',
        label: 'Periksa status layanan MariaDB pada systemd',
        clue: 'Cek kondisi service mariadb atau mysql.',
        match: (c) => norm(c).includes('systemctl status') && (norm(c).includes('mariadb') || norm(c).includes('mysql')),
      },
      {
        id: 'db-dump',
        label: 'Ekspor cadangan database asj_db ke file backup.sql',
        clue: 'Gunakan utilitas dump SQL untuk mencadangkan database.',
        match: (c) => (norm(c).includes('mysqldump') || norm(c).includes('mariadb-dump')) && norm(c).includes('.sql'),
      },
      {
        id: 'db-port',
        label: 'Pastikan port default database (3306) hanya terikat pada loopback lokal',
        clue: 'Periksa daftar socket TCP yang sedang listening.',
        match: (c) => norm(c).startsWith('ss '),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.includes('mariadb') || n.includes('mysql')) return '● mariadb.service - MariaDB 10.11 database server\n   Active: active (running)';
      if (n.includes('dump') && n.includes('.sql')) return 'Backup database asj_db -> backup.sql selesai (100% konsisten).';
      if (n.startsWith('ss ')) return 'tcp LISTEN 127.0.0.1:3306 (aman: hanya akses lokal)';
      return `bash: ${cmd}: periksa layanan MariaDB, buat dump SQL, atau cek port 3306.`;
    },
  }),

  'XI-MODUL-14': (ctx) => ({
    key: 'XI-MODUL-14',
    title: 'Lab Mail Server & Webmail (Postfix/Dovecot)',
    welcome: `Verifikasi protokol SMTP (Postfix), IMAP (Dovecot), dan antrean surat di ${ctx.domain}.`,
    missions: [
      {
        id: 'postfix-status',
        label: 'Periksa status layanan MTA Postfix',
        clue: 'Cek kondisi service postfix melalui systemd.',
        match: (c) => norm(c).includes('systemctl status') && norm(c).includes('postfix'),
      },
      {
        id: 'dovecot-status',
        label: 'Periksa status layanan IMAP/POP3 Dovecot',
        clue: 'Cek kondisi service dovecot melalui systemd.',
        match: (c) => norm(c).includes('systemctl status') && norm(c).includes('dovecot'),
      },
      {
        id: 'mail-queue',
        label: 'Periksa apakah ada antrean email tertunda di server',
        clue: 'Gunakan perintah pembaca antrean mail server.',
        match: (c) => norm(c) === 'mailq' || norm(c) === 'postqueue -p',
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.includes('postfix')) return '● postfix.service - Postfix Mail Transport Agent\n   Active: active (running)';
      if (n.includes('dovecot')) return '● dovecot.service - Dovecot IMAP/POP3 email server\n   Active: active (running)';
      if (n === 'mailq' || n === 'postqueue -p') return 'Mail queue is empty';
      return `bash: ${cmd}: cek status Postfix, Dovecot, atau antrean email.`;
    },
  }),

  // === KELAS 12 TKJ (9 MODUL) ===
  'XII-MODUL-01': (ctx) => ({
    key: 'XII-MODUL-01',
    title: 'Lab Refresh CLI SysAdmin Kelas 12',
    welcome: `Pemanasan cepat operasional SysAdmin pada ${ctx.host} (${ctx.ip}).`,
    missions: [
      {
        id: 'cek-ss',
        label: 'Audit seluruh port jaringan yang terbuka dan sedang listening',
        clue: 'Gunakan utilitas socket modern untuk menampilkan layanan TCP/UDP aktif.',
        match: (c) => norm(c).startsWith('ss '),
      },
      {
        id: 'cek-disk',
        label: 'Periksa sisa ruang penyimpanan pada setiap partisi secara ringkas',
        clue: 'Perintah disk free dengan format satuan terbaca manusia.',
        match: (c) => norm(c) === 'df -h',
      },
      {
        id: 'cek-mem',
        label: 'Pantau ketersediaan memori RAM dan Swap saat ini',
        clue: 'Perintah pemantau memori dengan opsi human-readable.',
        match: (c) => norm(c) === 'free -h',
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.startsWith('ss ')) return 'tcp LISTEN 0.0.0.0:22\ntcp LISTEN 0.0.0.0:80\ntcp LISTEN 0.0.0.0:443';
      if (n === 'df -h') return 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G  8.2G   30G  22% /';
      if (n === 'free -h') return 'Mem:  4.0Gi total | 620Mi used | 3.4Gi available';
      return `bash: ${cmd}: selesaikan 3 audit cepat (port, disk, memori).`;
    },
  }),

  'XII-MODUL-02': (ctx) => ({
    key: 'XII-MODUL-02',
    title: 'Lab Control Panel & Shared Hosting',
    welcome: `Simulasi pemantauan kuota disk dan direktori multi-tenant pada ${ctx.host}.`,
    missions: [
      {
        id: 'du-web',
        label: 'Hitung total ukuran direktori situs klien di /var/www',
        clue: 'Gunakan perintah disk usage dengan opsi ringkasan dan satuan mudah dibaca.',
        match: (c) => norm(c).startsWith('du ') && norm(c).includes('/var/www'),
      },
      {
        id: 'cek-quota',
        label: 'Periksa status kuota penyimpanan akun hosting',
        clue: 'Gunakan perintah pengecek quota sistem Linux.',
        match: (c) => norm(c).startsWith('quota') || norm(c).startsWith('repquota'),
      },
      {
        id: 'cek-panel-port',
        label: 'Verifikasi apakah port manajemen panel hosting aktif',
        clue: 'Audit socket listening pada server.',
        match: (c) => norm(c).startsWith('ss '),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.startsWith('du ')) return `412M    /var/www/${c.domain}`;
      if (n.startsWith('quota') || n.startsWith('repquota'))
        return `Disk quotas for user ${c.host}: used 412M / limit 2048M (20%)`;
      if (n.startsWith('ss ')) return 'tcp LISTEN 0.0.0.0:8888 (panel web)';
      return `bash: ${cmd}: periksa ukuran direktori web, kuota hosting, atau port panel.`;
    },
  }),

  'XII-MODUL-03': (ctx) => ({
    key: 'XII-MODUL-03',
    title: 'Lab VPS & Hypervisor (Proxmox VE)',
    welcome: `Konsol node Proxmox VE (${ctx.host}) siap. Kelola VM KVM via CLI.`,
    missions: [
      {
        id: 'qm-list',
        label: 'Tampilkan daftar seluruh Virtual Machine (KVM) pada node Proxmox',
        clue: 'Gunakan utilitas manajemen VM Proxmox untuk melihat daftar VM.',
        match: (c) => norm(c) === 'qm list' || norm(c) === 'pct list',
      },
      {
        id: 'pve-status',
        label: 'Periksa informasi versi dan status layanan cluster Proxmox VE',
        clue: 'Gunakan perintah versi Proxmox atau status layanan pveproxy.',
        match: (c) => norm(c).includes('pveversion') || (norm(c).includes('systemctl') && norm(c).includes('pve')),
      },
      {
        id: 'qm-snap',
        label: 'Buat snapshot VM 101 sebelum pembaruan sistem',
        clue: 'Gunakan perintah qm untuk mengambil snapshot pada ID VM 101.',
        match: (c) => norm(c).startsWith('qm snapshot 101'),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n === 'qm list') return 'VMID NAME           STATUS   MEM(MB) BOOTDISK(GB)\n101  web-debian12   running  2048    32.00';
      if (n === 'pct list') return 'VMID Status  Lock Name\n201  running      ct-dns';
      if (n.includes('pveversion') || n.includes('pve')) return 'pve-manager/8.2.2 (running kernel: 6.8.4-2-pve)';
      if (n.startsWith('qm snapshot 101')) return 'Snapshot VM 101 berhasil dibuat.';
      return `bash: ${cmd}: gunakan perintah manajemen VM Proxmox (daftar VM, versi/status, snapshot).`;
    },
  }),

  'XII-MODUL-04': (ctx) => ({
    key: 'XII-MODUL-04',
    title: 'Lab Pengantar Docker Container',
    welcome: `Docker Engine aktif pada ${ctx.host}. Pantau image dan kontainer berjalan.`,
    missions: [
      {
        id: 'docker-ps',
        label: 'Tampilkan daftar kontainer Docker yang sedang berjalan',
        clue: 'Gunakan perintah docker untuk melihat proses kontainer aktif.',
        match: (c) => norm(c).startsWith('docker ps'),
      },
      {
        id: 'docker-images',
        label: 'Lihat daftar seluruh image Docker yang tersimpan di host lokal',
        clue: 'Gunakan perintah docker untuk menampilkan koleksi image.',
        match: (c) => norm(c) === 'docker images' || norm(c) === 'docker image ls',
      },
      {
        id: 'docker-compose',
        label: 'Periksa status layanan stack menggunakan Docker Compose',
        clue: 'Jalankan subperintah ps pada docker compose.',
        match: (c) => norm(c).includes('docker compose ps') || norm(c).includes('docker-compose ps'),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.startsWith('docker ps'))
        return 'CONTAINER ID   IMAGE          STATUS         PORTS\na1b2c3d4e5f6   nginx:alpine   Up 2 hours     0.0.0.0:8080->80/tcp';
      if (n === 'docker images' || n === 'docker image ls')
        return 'REPOSITORY   TAG       SIZE\nnginx        alpine    42MB\nmariadb      10.11     405MB';
      if (n.includes('compose ps'))
        return 'NAME      SERVICE   STATUS    PORTS\napp-web   web       running   0.0.0.0:8080->80/tcp';
      return `bash: ${cmd}: gunakan perintah inspeksi kontainer, image, atau docker compose.`;
    },
  }),

  'XII-MODUL-05': (ctx) => ({
    key: 'XII-MODUL-05',
    title: 'Lab VPN Server (WireGuard)',
    welcome: `Verifikasi tunnel terenkripsi WireGuard pada node ${ctx.host}.`,
    missions: [
      {
        id: 'wg-show',
        label: 'Tampilkan status antarmuka, public key, dan handshake peer WireGuard',
        clue: 'Perintah singkat dua huruf WireGuard diikuti kata tampilkan.',
        match: (c) => norm(c).includes('wg show'),
      },
      {
        id: 'ip-wg',
        label: 'Periksa alamat IP virtual yang terpasang pada interface VPN',
        clue: 'Gunakan utilitas ip untuk memeriksa antarmuka wg0.',
        match: (c) => norm(c).includes('ip a') && norm(c).includes('wg0'),
      },
      {
        id: 'wg-ping',
        label: 'Uji konektivitas ke gateway tunnel internal (10.8.0.1)',
        clue: 'Kirim paket ICMP ke alamat IP gateway VPN.',
        match: (c) => norm(c).startsWith('ping ') && norm(c).includes('10.8.0.1'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.includes('wg show'))
        return `interface: wg0\n  listening port: 51820\npeer: [KEY-${c.absen}]\n  latest handshake: 12 seconds ago`;
      if (n.includes('wg0'))
        return `3: wg0: <POINTOPOINT,UP> mtu 1420\n    inet 10.8.0.${c.absen + 1}/24 scope global wg0`;
      if (n.startsWith('ping ')) return 'PING 10.8.0.1: 64 bytes icmp_seq=1 ttl=64 time=1.2 ms';
      return `bash: ${cmd}: periksa status WireGuard, antarmuka wg0, atau ping gateway tunnel.`;
    },
  }),

  'XII-MODUL-06': (ctx) => ({
    key: 'XII-MODUL-06',
    title: 'Lab Firewall (UFW) & Fail2Ban',
    welcome: `Perkeras perimeter keamanan ${ctx.host} dengan aturan firewall dan deteksi intrusi.`,
    missions: [
      {
        id: 'ufw-status',
        label: 'Periksa status aktif serta daftar aturan firewall UFW',
        clue: 'Gunakan perintah status pada pengelola firewall UFW.',
        match: (c) => norm(c).includes('ufw status'),
      },
      {
        id: 'f2b-status',
        label: 'Tampilkan daftar jail yang dipantau oleh Fail2Ban',
        clue: 'Gunakan fail2ban-client dengan opsi status.',
        match: (c) => norm(c).includes('fail2ban-client status'),
      },
      {
        id: 'ufw-allow',
        label: 'Tambahkan aturan untuk mengizinkan lalu lintas HTTPS (443)',
        clue: 'Gunakan perintah ufw allow untuk port atau nama layanan HTTPS.',
        match: (c) => norm(c).includes('ufw allow') && (norm(c).includes('443') || norm(c).includes('https')),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.includes('ufw status')) return 'Status: active\n2222/tcp ALLOW Anywhere\n443/tcp  ALLOW Anywhere';
      if (n.includes('fail2ban-client status')) return 'Status\n|- Number of jail: 1\n`- Jail list: sshd';
      if (n.includes('ufw allow')) return 'Rule added: 443/tcp ALLOW IN';
      return `bash: ${cmd}: cek status UFW, status jail Fail2Ban, atau izinkan port HTTPS.`;
    },
  }),

  'XII-MODUL-07': (ctx) => ({
    key: 'XII-MODUL-07',
    title: 'Lab Monitoring, Auto-Backup 3-2-1 & DRP',
    welcome: `Pastikan jadwal pencadangan otomatis dan pemantauan resource berjalan sehat.`,
    missions: [
      {
        id: 'crontab-l',
        label: 'Tampilkan daftar tugas penjadwalan otomatis (cron) milik user aktif',
        clue: 'Gunakan perintah crontab dengan opsi daftar.',
        match: (c) => norm(c).includes('crontab -l'),
      },
      {
        id: 'df-bak',
        label: 'Periksa ketersediaan ruang penyimpanan partisi backup',
        clue: 'Gunakan perintah disk free human-readable.',
        match: (c) => norm(c) === 'df -h',
      },
      {
        id: 'cek-mon',
        label: 'Periksa status layanan agent monitoring (netdata atau zabbix-agent)',
        clue: 'Gunakan systemctl status untuk layanan monitoring.',
        match: (c) => norm(c).includes('systemctl status') && (norm(c).includes('netdata') || norm(c).includes('zabbix')),
      },
    ],
    respond: (cmd) => {
      const n = norm(cmd);
      if (n.includes('crontab -l')) return '0 2 * * * /usr/local/bin/backup-321.sh >> /var/log/backup.log 2>&1';
      if (n === 'df -h') return '/dev/sdb1  200G  24G  166G  13% /backup-offsite';
      if (n.includes('netdata') || n.includes('zabbix')) return '● monitoring-agent.service - Active: active (running)';
      return `bash: ${cmd}: cek jadwal crontab, kapasitas disk backup, atau layanan monitoring.`;
    },
  }),

  'XII-MODUL-08': (ctx) => ({
    key: 'XII-MODUL-08',
    title: 'Lab Audit Log & Troubleshooting Terpadu',
    welcome: `Telusuri jejak kegagalan layanan melalui jurnal sistem pada ${ctx.host}.`,
    missions: [
      {
        id: 'journal-err',
        label: 'Tampilkan catatan log systemd dengan tingkat prioritas galat (error)',
        clue: 'Gunakan journalctl dengan opsi filter prioritas err.',
        match: (c) => norm(c).startsWith('journalctl') && norm(c).includes('err'),
      },
      {
        id: 'failed-svc',
        label: 'Tampilkan daftar seluruh layanan systemd yang berstatus gagal',
        clue: 'Gunakan systemctl dengan opsi daftar unit gagal (--failed).',
        match: (c) => norm(c).includes('systemctl') && norm(c).includes('failed'),
      },
      {
        id: 'auth-log',
        label: 'Saring percobaan login gagal dari log autentikasi',
        clue: 'Periksa /var/log/auth.log menggunakan filter kata Failed.',
        match: (c) => norm(c).includes('auth.log'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.startsWith('journalctl')) return `[ERR] ${c.host} nginx: upstream timed out while reading response header`;
      if (n.includes('failed')) return '0 loaded units listed. Seluruh layanan inti berjalan normal.';
      if (n.includes('auth.log')) return 'Dec 20 14:40:12 sshd: Failed password for invalid user test';
      return `bash: ${cmd}: gunakan journalctl error, cek unit gagal, atau periksa auth.log.`;
    },
  }),

  'XII-MODUL-09': (ctx) => ({
    key: 'XII-MODUL-09',
    title: 'Lab Proyek Mandiri: Mini Cloud UMKM/Sekolah',
    welcome: `Audit kesiapan akhir infrastruktur produksi Anda (${ctx.domain} / ${ctx.ip}).`,
    missions: [
      {
        id: 'final-docker',
        label: 'Verifikasi seluruh kontainer aplikasi proyek sedang berstatus up',
        clue: 'Periksa daftar kontainer aktif dengan Docker.',
        match: (c) => norm(c).startsWith('docker ps') || norm(c).includes('docker compose ps'),
      },
      {
        id: 'final-fw',
        label: 'Pastikan firewall perimeter UFW aktif dan mengunci port tidak perlu',
        clue: 'Tampilkan status dan aturan UFW.',
        match: (c) => norm(c).includes('ufw status'),
      },
      {
        id: 'final-vpn',
        label: 'Pastikan tunnel manajemen jarak jauh WireGuard aktif',
        clue: 'Tampilkan status antarmuka dan peer WireGuard.',
        match: (c) => norm(c).includes('wg show'),
      },
    ],
    respond: (cmd, c) => {
      const n = norm(cmd);
      if (n.startsWith('docker')) return 'proxy-https (Up)  |  web-app (Up)  |  db-mariadb (Up)';
      if (n.includes('ufw status')) return 'Status: active | Only 443/tcp & 51820/udp exposed publicly';
      if (n.includes('wg show')) return `interface: wg0 | peer: admin-${c.absen} | latest handshake: 5s ago`;
      return `bash: ${cmd}: verifikasi Docker, firewall UFW, dan VPN WireGuard untuk audit proyek akhir.`;
    },
  }),
};

export function getLabConfig(key: string, absen: number): LabConfig {
  const safeAbsen = Math.max(1, Math.min(250, Number(absen) || 1));
  const ctx: LabContext = {
    absen: safeAbsen,
    ip: `192.168.10.${safeAbsen}`,
    domain: `siswa${safeAbsen}.lab.local`,
    host: `srv-asj-${String(safeAbsen).padStart(2, '0')}`,
  };
  const normKey = key.toUpperCase();
  const factory = LAB_CONFIGS[normKey] || LAB_CONFIGS['ATP-01'];
  return factory(ctx);
}
