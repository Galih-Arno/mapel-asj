import React, { useState, useEffect, useRef } from 'react';
import { Terminal, CheckCircle2, Circle, Send, RotateCcw } from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const STORAGE_KEY = 'asj_active_student';

interface Mission {
  id: string;
  label: string;
  hint: string;
  match: (cmd: string) => boolean;
}

interface ModuleLabConfig {
  title: string;
  welcome: string;
  chips: string[];
  missions: Mission[];
  respond: (cmd: string, ip: string) => string;
}

function getLabConfig(kodeModul: string, ip: string): ModuleLabConfig {
  const mod = kodeModul.toUpperCase();

          if (mod === 'ATP-06') {
    return {
      title: 'Lab DNS Server (BIND9)',
      welcome: 'Selamat datang di Lab ATP-06! Selesaikan 3 misi validasi & pengujian DNS BIND9.',
      chips: ['help', 'named-checkconf', 'systemctl status bind9', 'nslookup www.lab.local', 'clear'],
      missions: [
        { id: 'checkconf', label: 'Validasi sintaks BIND9 (named-checkconf)', hint: 'named-checkconf', match: (c) => c.startsWith('named-checkconf') },
        { id: 'bind-status', label: 'Cek status layanan bind9 (systemctl status bind9)', hint: 'systemctl status bind9', match: (c) => c.includes('systemctl status') && c.includes('bind9') },
        { id: 'nslookup', label: 'Uji resolusi domain (nslookup www.lab.local)', hint: 'nslookup www.lab.local', match: (c) => c.startsWith('nslookup') || c.startsWith('dig ') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: named-checkconf, systemctl status bind9, nslookup www.lab.local, clear';
        if (cmd.startsWith('named-checkconf')) return 'OK: Tidak ada error sintaks pada /etc/bind/named.conf.';
        if (cmd.includes('systemctl status') && cmd.includes('bind9')) return `● named.service - BIND Domain Name Server\n   Active: active (running) on ${ip}:53`;
        if (cmd.startsWith('nslookup') || cmd.startsWith('dig ')) return `Server: ${ip}\nName: www.lab.local\nAddress: ${ip}`;
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-06. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-07') {
    return {
      title: 'Lab File Server (SFTP & Samba)',
      welcome: 'Selamat datang di Lab ATP-07! Selesaikan 3 misi pengujian Samba & SFTP.',
      chips: ['help', 'testparm -s', 'systemctl status smbd', 'smbclient -L localhost', 'clear'],
      missions: [
        { id: 'testparm', label: 'Validasi konfigurasi Samba (testparm -s)', hint: 'testparm -s', match: (c) => c.startsWith('testparm') },
        { id: 'smbd-status', label: 'Cek status layanan Samba (systemctl status smbd)', hint: 'systemctl status smbd', match: (c) => c.includes('systemctl status') && c.includes('smbd') },
        { id: 'smbclient', label: 'Daftar folder berbagi (smbclient -L localhost)', hint: 'smbclient -L localhost', match: (c) => c.startsWith('smbclient') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: testparm -s, systemctl status smbd, smbclient -L localhost, clear';
        if (cmd.startsWith('testparm')) return 'Loaded services file OK. Share [data-lab] read only = no.';
        if (cmd.includes('systemctl status') && cmd.includes('smbd')) return `● smbd.service - Samba SMB Daemon\n   Active: active (running) on ${ip}:445`;
        if (cmd.startsWith('smbclient')) return `Sharename   Type   Comment\ndata-lab    Disk   Folder Berbagi Divisi`;
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-07. Ketik "help".`;
      },
    };
  }

    if (mod === 'ATP-09') {
    return {
      title: 'Lab Database Server (MariaDB)',
      welcome: 'Selamat datang di Lab ATP-09! Selesaikan 3 misi pemeriksaan & pengamanan MariaDB.',
      chips: ['help', 'systemctl status mariadb', 'mysql -u root -e "SHOW DATABASES;"', 'ss -tuln', 'clear'],
      missions: [
        { id: 'db-status', label: 'Cek status layanan MariaDB (systemctl status mariadb)', hint: 'systemctl status mariadb', match: (c) => c.includes('systemctl status') && c.includes('mariadb') },
        { id: 'show-db', label: 'Tampilkan daftar database (SHOW DATABASES)', hint: 'mysql -u root -e "SHOW DATABASES;"', match: (c) => c.toLowerCase().includes('show databases') },
        { id: 'db-port', label: 'Cek port aktif 3306 (ss -tuln)', hint: 'ss -tuln', match: (c) => c.startsWith('ss ') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: systemctl status mariadb, mysql -u root -e "SHOW DATABASES;", ss -tuln, clear';
        if (cmd.includes('systemctl status')) return `● mariadb.service - MariaDB database server\n   Active: active (running) on 127.0.0.1:3306`;
        if (cmd.toLowerCase().includes('show databases')) return 'Database\napp_sekolah\ninformation_schema\nmysql';
        if (cmd.startsWith('ss ')) return 'tcp LISTEN 0 80 127.0.0.1:3306';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-09. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-10') {
    return {
      title: 'Lab Mail Server & Webmail',
      welcome: 'Selamat datang di Lab ATP-10! Selesaikan 3 misi audit Postfix, Dovecot & log email.',
      chips: ['help', 'systemctl status postfix', 'systemctl status dovecot', 'tail -n 5 /var/log/mail.log', 'clear'],
      missions: [
        { id: 'postfix', label: 'Cek status MTA Postfix (systemctl status postfix)', hint: 'systemctl status postfix', match: (c) => c.includes('postfix') },
        { id: 'dovecot', label: 'Cek status MDA Dovecot (systemctl status dovecot)', hint: 'systemctl status dovecot', match: (c) => c.includes('dovecot') },
        { id: 'mail-log', label: 'Periksa log pengiriman email (/var/log/mail.log)', hint: 'tail -n 5 /var/log/mail.log', match: (c) => c.includes('mail.log') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: systemctl status postfix, systemctl status dovecot, tail -n 5 /var/log/mail.log, clear';
        if (cmd.includes('postfix')) return `● postfix.service - Postfix Mail Transport Agent\n   Active: active (running) on ${ip}:25`;
        if (cmd.includes('dovecot')) return `● dovecot.service - Dovecot IMAP/POP3 server\n   Active: active (running) on ${ip}:143, 110`;
        if (cmd.includes('mail.log')) return 'postfix/smtp[1204]: status=sent (250 2.0.0 Ok: queued)';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-10. Ketik "help".`;
      },
    };
  }

    if (mod === 'ATP-12') {
    return {
      title: 'Lab Proxmox VE & Docker Container',
      welcome: 'Selamat datang di Lab ATP-12! Selesaikan 3 misi pengelolaan kontainer Docker.',
      chips: ['help', 'docker ps', 'docker images', 'docker run -d -p 8080:80 nginx', 'clear'],
      missions: [
        { id: 'docker-ps', label: 'Lihat kontainer aktif (docker ps)', hint: 'docker ps', match: (c) => c.startsWith('docker ps') },
        { id: 'docker-img', label: 'Lihat daftar image lokal (docker images)', hint: 'docker images', match: (c) => c.startsWith('docker images') },
        { id: 'docker-run', label: 'Jalankan kontainer nginx (docker run -d -p 8080:80 nginx)', hint: 'docker run -d -p 8080:80 nginx', match: (c) => c.startsWith('docker run') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: docker ps, docker images, docker run -d -p 8080:80 nginx, clear';
        if (cmd.startsWith('docker ps')) return 'CONTAINER ID   IMAGE   PORTS                  STATUS\na1b2c3d4e5f6   nginx   0.0.0.0:8080->80/tcp   Up 2 minutes';
        if (cmd.startsWith('docker images')) return 'REPOSITORY   TAG      IMAGE ID       SIZE\nnginx        latest   605c77e624dd   141MB';
        if (cmd.startsWith('docker run')) return 'e7f8g9h0i1j2k3l4 (container nginx berjalan di port 8080)';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-12. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-13') {
    return {
      title: 'Lab VPN Server & Firewall Hardening',
      welcome: 'Selamat datang di Lab ATP-13! Selesaikan 3 misi audit VPN, UFW & Fail2Ban.',
      chips: ['help', 'wg show', 'sudo ufw status', 'sudo fail2ban-client status sshd', 'clear'],
      missions: [
        { id: 'wg', label: 'Cek antarmuka tunnel WireGuard (wg show)', hint: 'wg show', match: (c) => c.startsWith('wg ') },
        { id: 'ufw', label: 'Periksa aturan firewall aktif (sudo ufw status)', hint: 'sudo ufw status', match: (c) => c.includes('ufw status') },
        { id: 'f2b', label: 'Cek IP terblokir Fail2Ban (sudo fail2ban-client status sshd)', hint: 'sudo fail2ban-client status sshd', match: (c) => c.includes('fail2ban') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: wg show, sudo ufw status, sudo fail2ban-client status sshd, clear';
        if (cmd.startsWith('wg ')) return 'interface: wg0 | listening port: 51820 | peer: active';
        if (cmd.includes('ufw status')) return 'Status: active | Default: deny (incoming)\n2222/tcp ALLOW | 80/tcp ALLOW | 443/tcp ALLOW | 51820/udp ALLOW';
        if (cmd.includes('fail2ban')) return 'Status for the jail: sshd\n|- Currently banned: 2\n`- Banned IP list: 192.168.10.99 10.0.2.44';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-13. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-14') {
    return {
      title: 'Lab Monitoring, DRP, Log & Simulasi UKK',
      welcome: 'Selamat datang di Lab Final ATP-14! Selesaikan 3 misi audit log, cron backup & monitoring.',
      chips: ['help', 'crontab -l', 'journalctl -u nginx -n 5', 'uptime', 'clear'],
      missions: [
        { id: 'cron', label: 'Cek jadwal auto-backup cron (crontab -l)', hint: 'crontab -l', match: (c) => c.startsWith('crontab') },
        { id: 'journal', label: 'Audit log layanan via journalctl', hint: 'journalctl -u nginx -n 5', match: (c) => c.startsWith('journalctl') },
        { id: 'uptime', label: 'Cek beban CPU & uptime server (uptime)', hint: 'uptime', match: (c) => c === 'uptime' },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: crontab -l, journalctl -u nginx -n 5, uptime, clear';
        if (cmd.startsWith('crontab')) return '0 2 * * * /usr/local/bin/backup-db.sh >> /var/log/backup.log 2>&1';
        if (cmd.startsWith('journalctl')) return 'Dec 18 12:00:01 server systemd[1]: Started nginx - high performance web server.';
        if (cmd === 'uptime') return '12:48:00 up 45 days, 3:12, load average: 0.14, 0.18, 0.12';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-14. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-11') {
    return {
      title: 'Lab Control Panel & Resource Quota',
      welcome: 'Selamat datang di Lab ATP-11! Selesaikan 3 misi pengecekan kapasitas & kuota hosting.',
      chips: ['help', 'df -h', 'free -m', 'repquota -a', 'clear'],
      missions: [
        { id: 'df-disk', label: 'Cek sisa kapasitas penyimpanan disk (df -h)', hint: 'df -h', match: (c) => c.startsWith('df ') },
        { id: 'free-ram', label: 'Cek penggunaan memori RAM server (free -m)', hint: 'free -m', match: (c) => c.startsWith('free') },
        { id: 'quota', label: 'Cek laporan kuota user hosting (repquota -a)', hint: 'repquota -a', match: (c) => c.includes('quota') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: df -h, free -m, repquota -a, clear';
        if (cmd.startsWith('df ')) return 'Filesystem Size Used Avail Use% Mounted on\n/dev/sda2  40G  14G  26G   35%  /';
        if (cmd.startsWith('free')) return 'Mem: total 4096M | used 1240M | free 2856M';
        if (cmd.includes('quota')) return 'User: klien01 | used: 450MB | soft: 1000MB | hard: 1200MB';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-11. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-08') {
    return {
      title: 'Lab Web Server, Virtual Host & SSL',
      welcome: 'Selamat datang di Lab ATP-08! Selesaikan 3 misi pengujian Apache2/Nginx & HTTPS.',
      chips: ['help', 'apache2ctl configtest', 'systemctl status apache2', 'curl -I http://localhost', 'clear'],
      missions: [
        { id: 'configtest', label: 'Uji sintaks Virtual Host (apache2ctl configtest)', hint: 'apache2ctl configtest', match: (c) => c.includes('configtest') || c.includes('nginx -t') },
        { id: 'web-status', label: 'Cek status web server (systemctl status apache2)', hint: 'systemctl status apache2', match: (c) => c.includes('systemctl status') && (c.includes('apache2') || c.includes('nginx')) },
        { id: 'curl-http', label: 'Uji kode status HTTP (curl -I http://localhost)', hint: 'curl -I http://localhost', match: (c) => c.startsWith('curl ') },
      ],
      respond: (cmd) => {
        if (cmd === 'help') return 'Perintah: apache2ctl configtest, systemctl status apache2, curl -I http://localhost, clear';
        if (cmd.includes('configtest') || cmd.includes('nginx -t')) return 'Syntax OK';
        if (cmd.includes('systemctl status')) return `● apache2.service - The Apache HTTP Server\n   Active: active (running) on ${ip}:80, 443`;
        if (cmd.startsWith('curl ')) return 'HTTP/1.1 200 OK\nServer: Apache/2.4 (Debian)\nContent-Type: text/html';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-08. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-05') {
    return {
      title: 'Lab DHCP Server (Siklus DORA)',
      welcome: 'Selamat datang di Lab ATP-05! Selesaikan 4 misi konfigurasi & uji DHCP Server.',
      chips: [
        'help',
        'cat /etc/dhcp/dhcpd.conf',
        'systemctl status isc-dhcp-server',
        'cat /var/lib/dhcp/dhcpd.leases',
        'dhclient -v enp0s3',
        'clear',
      ],
      missions: [
        {
          id: 'cat-dhcpd',
          label: 'Periksa konfigurasi pool DHCP (/etc/dhcp/dhcpd.conf)',
          hint: 'cat /etc/dhcp/dhcpd.conf',
          match: (c) => c.includes('/etc/dhcp/dhcpd.conf'),
        },
        {
          id: 'dhcp-status',
          label: 'Cek status layanan isc-dhcp-server',
          hint: 'systemctl status isc-dhcp-server',
          match: (c) => c.startsWith('systemctl status') && c.includes('dhcp'),
        },
        {
          id: 'dhcp-leases',
          label: 'Lihat daftar IP yang sedang disewa (/var/lib/dhcp/dhcpd.leases)',
          hint: 'cat /var/lib/dhcp/dhcpd.leases',
          match: (c) => c.includes('dhcpd.leases'),
        },
        {
          id: 'dhclient-test',
          label: 'Uji permintaan IP dinamis dari klien (dhclient -v)',
          hint: 'dhclient -v enp0s3',
          match: (c) => c.startsWith('dhclient'),
        },
      ],
      respond: (cmd) => {
        if (cmd === 'help') {
          return 'Perintah tersedia: cat /etc/dhcp/dhcpd.conf, systemctl status isc-dhcp-server, cat /var/lib/dhcp/dhcpd.leases, dhclient -v enp0s3, clear';
        }
        if (cmd.includes('/etc/dhcp/dhcpd.conf')) {
          return `subnet 192.168.10.0 netmask 255.255.255.0 {\n  range 192.168.10.100 192.168.10.200;\n  option routers ${ip};\n  default-lease-time 28800;\n}\nhost printer-lab { hardware ethernet 08:00:27:aa:bb:01; fixed-address 192.168.10.50; }`;
        }
        if (cmd.startsWith('systemctl status') && cmd.includes('dhcp')) {
          return `● isc-dhcp-server.service - ISC DHCP IPv4 server\n   Active: active (running)\n   Listen: UDP/67 (${ip})`;
        }
        if (cmd.includes('dhcpd.leases')) {
          return `lease 192.168.10.101 {\n  binding state active;\n  hardware ethernet 08:00:27:12:34:56;\n  client-hostname "pc-siswa-01";\n}`;
        }
        if (cmd.startsWith('dhclient')) {
          return `DHCPDISCOVER on enp0s3 to 255.255.255.255 port 67\nDHCPOFFER of 192.168.10.101 from ${ip}\nDHCPREQUEST for 192.168.10.101\nDHCPACK of 192.168.10.101 from ${ip}`;
        }
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-05. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-04') {
    return {
      title: 'Lab User, Hak Akses, OpenSSH & Backup',
      welcome: 'Selamat datang di Lab ATP-04! Selesaikan 4 misi keamanan dasar & backup.',
      chips: [
        'help',
        'sudo useradd -m adminweb',
        'chmod 600 id_rsa',
        'systemctl status ssh',
        'tar -czf backup-etc.tar.gz /etc',
        'clear',
      ],
      missions: [
        {
          id: 'useradd',
          label: 'Buat user baru beserta folder home (sudo useradd -m ...)',
          hint: 'sudo useradd -m adminweb',
          match: (c) => c.includes('useradd') && c.includes('-m'),
        },
        {
          id: 'chmod-600',
          label: 'Kunci hak akses file kunci SSH privat (chmod 600 id_rsa)',
          hint: 'chmod 600 id_rsa',
          match: (c) => c.includes('chmod 600'),
        },
        {
          id: 'ssh-status',
          label: 'Periksa status layanan OpenSSH (systemctl status ssh)',
          hint: 'systemctl status ssh',
          match: (c) => c.startsWith('systemctl status') && c.includes('ssh'),
        },
        {
          id: 'tar-backup',
          label: 'Buat arsip backup folder /etc (tar -czf ... /etc)',
          hint: 'tar -czf backup-etc.tar.gz /etc',
          match: (c) => c.startsWith('tar ') && c.includes('/etc'),
        },
      ],
      respond: (cmd) => {
        if (cmd === 'help') {
          return 'Perintah tersedia: sudo useradd -m adminweb, chmod 600 id_rsa, systemctl status ssh, tar -czf backup-etc.tar.gz /etc, clear';
        }
        if (cmd.includes('useradd')) {
          return 'User baru berhasil dibuat beserta direktori /home/ sesuai standar.';
        }
        if (cmd.includes('chmod 600')) {
          return 'Hak akses diubah menjadi -rw------- (600): hanya pemilik yang dapat membaca/menulis.';
        }
        if (cmd.startsWith('systemctl status') && cmd.includes('ssh')) {
          return `● ssh.service - OpenBSD Secure Shell server\n   Active: active (running)\n   Listen: 0.0.0.0:2222 (${ip})`;
        }
        if (cmd.startsWith('tar ') && cmd.includes('/etc')) {
          return 'tar: Removing leading `/` from member names\nArsip backup-etc.tar.gz berhasil dibuat (1.8 MB).';
        }
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-04. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-03') {
    return {
      title: 'Lab Debian 12 LVM, IP Statis & Repo',
      welcome: 'Selamat datang di Lab ATP-03! Selesaikan 4 misi partisi LVM, IP statis & APT.',
      chips: [
        'help',
        'lsblk',
        'cat /etc/network/interfaces',
        'sudo apt update',
        'ss -tuln',
        'clear',
      ],
      missions: [
        {
          id: 'lsblk',
          label: 'Periksa struktur partisi & LVM (lsblk)',
          hint: 'lsblk',
          match: (c) => c.trim() === 'lsblk',
        },
        {
          id: 'cat-net',
          label: 'Baca file konfigurasi IP statis (/etc/network/interfaces)',
          hint: 'cat /etc/network/interfaces',
          match: (c) => c.includes('/etc/network/interfaces'),
        },
        {
          id: 'apt-update',
          label: 'Perbarui daftar indeks repositori paket (sudo apt update)',
          hint: 'sudo apt update',
          match: (c) => c.includes('apt update'),
        },
        {
          id: 'ss-port',
          label: 'Cek port layanan yang sedang aktif (ss -tuln)',
          hint: 'ss -tuln',
          match: (c) => c.startsWith('ss '),
        },
      ],
      respond: (cmd) => {
        if (cmd === 'help') {
          return 'Perintah tersedia: lsblk, cat /etc/network/interfaces, sudo apt update, ss -tuln, ip a, clear';
        }
        if (cmd === 'lsblk') {
          return `NAME            MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda               8:0    0   40G  0 disk\n├─sda1            8:1    0    1G  0 part /boot\n└─sda2            8:2    0   39G  0 part\n  ├─vg-root     254:0    0   12G  0 lvm  /\n  ├─vg-var      254:1    0   12G  0 lvm  /var\n  ├─vg-home     254:2    0   11G  0 lvm  /home\n  └─vg-swap     254:3    0    4G  0 lvm  [SWAP]`;
        }
        if (cmd.includes('/etc/network/interfaces')) {
          return `auto enp0s3\niface enp0s3 inet static\n    address ${ip}/24\n    gateway 192.168.10.254\n    dns-nameservers 8.8.8.8`;
        }
        if (cmd.includes('apt update')) {
          return `Hit:1 http://deb.debian.org/debian bookworm InRelease\nReading package lists... Done\nAll packages are up to date.`;
        }
        if (cmd.startsWith('ss ')) {
          return `Netid State  Recv-Q Send-Q Local Address:Port\ntcp   LISTEN 0      128          0.0.0.0:22`;
        }
        if (cmd === 'ip a') {
          return `2: enp0s3: <BROADCAST,MULTICAST,UP> inet ${ip}/24`;
        }
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-03. Ketik "help".`;
      },
    };
  }

  if (mod === 'ATP-02') {
    return {
      title: 'Lab Fundamental Linux I & II (Debian 12)',
      welcome: 'Selamat datang di Lab ATP-02! Selesaikan 4 misi FHS, Pipe & Systemctl di atas.',
      chips: [
        'help',
        'ls -la',
        'cat /var/log/syslog | grep error',
        'tail /var/log/syslog',
        'systemctl status ssh',
        'clear',
      ],
      missions: [
        {
          id: 'ls-la',
          label: 'Lihat semua file termasuk yang tersembunyi (ls -la)',
          hint: 'ls -la',
          match: (c) => c.trim() === 'ls -la' || c.trim() === 'ls -al',
        },
        {
          id: 'grep-pipe',
          label: 'Saring kata "error" dari syslog memakai pipe',
          hint: 'cat /var/log/syslog | grep error',
          match: (c) => c.includes('syslog') && c.includes('|') && c.includes('grep') && c.includes('error'),
        },
        {
          id: 'tail-log',
          label: 'Tampilkan baris terakhir log sistem',
          hint: 'tail /var/log/syslog',
          match: (c) => c.startsWith('tail') && c.includes('syslog'),
        },
        {
          id: 'systemctl',
          label: 'Cek status layanan SSH dengan systemctl',
          hint: 'systemctl status ssh',
          match: (c) => c.startsWith('systemctl status') && c.includes('ssh'),
        },
      ],
      respond: (cmd) => {
        if (cmd === 'help') {
          return 'Perintah tersedia: ls -la, cat /var/log/syslog | grep error, tail /var/log/syslog, systemctl status ssh, pwd, clear';
        }
        if (cmd === 'ls -la' || cmd === 'ls -al') {
          return `total 24\ndrwxr-xr-x 4 siswa siswa 4096 Dec 18 01:00 .\n-rw------- 1 siswa siswa  220 Dec 18 01:00 .bashrc\ndrwxr-xr-x 2 siswa siswa 4096 Dec 18 01:00 konfigurasi`;
        }
        if (cmd.includes('syslog') && cmd.includes('|') && cmd.includes('grep') && cmd.includes('error')) {
          return `[ERROR] Dec 18 00:55:12 sshd[412]: Failed password for invalid user admin\n[ERROR] Dec 18 00:58:03 nginx[501]: bind() to 0.0.0.0:80 failed`;
        }
        if (cmd.startsWith('tail') && cmd.includes('syslog')) {
          return `Dec 18 01:00:01 server systemd[1]: Started OpenSSH server daemon.\nDec 18 01:00:05 server kernel: eth0 link up (${ip})`;
        }
        if (cmd.startsWith('systemctl status') && cmd.includes('ssh')) {
          return `● ssh.service - OpenBSD Secure Shell server\n   Active: active (running) since Fri 2026-12-18 01:00:01 WIB\n   Main PID: 412 (sshd)`;
        }
        if (cmd === 'pwd') return '/home/siswa';
        return `bash: ${cmd}: perintah tidak dikenali di lab ATP-02. Ketik "help".`;
      },
    };
  }

  // Default: ATP-01 (Pra-ASJ)
  return {
    title: 'Lab Dasar Pra-ASJ',
    welcome: 'Selamat datang di Lab ATP-01! Selesaikan 3 misi perintah dasar jaringan & folder.',
    chips: ['help', 'ls', 'mkdir asj', 'cd asj', 'pwd', 'ip a', `ping 192.168.10.254`, 'clear'],
    missions: [
      {
        id: 'ip-a',
        label: 'Periksa alamat IP server (ip a)',
        hint: 'ip a',
        match: (c) => c === 'ip a' || c === 'ip addr',
      },
      {
        id: 'mkdir-asj',
        label: 'Buat folder kerja bernama "asj"',
        hint: 'mkdir asj',
        match: (c) => c === 'mkdir asj',
      },
      {
        id: 'ping-gw',
        label: 'Uji koneksi ke gateway (ping 192.168.10.254)',
        hint: 'ping 192.168.10.254',
        match: (c) => c.startsWith('ping ') && c.includes('192.168.10.'),
      },
    ],
    respond: (cmd) => {
      if (cmd === 'help') return 'Perintah tersedia: help, ls, mkdir asj, cd asj, pwd, ip a, ping 192.168.10.254, clear';
      if (cmd === 'ls') return 'tugas   dokumentasi   asj';
      if (cmd === 'mkdir asj') return 'Folder "asj" berhasil dibuat.';
      if (cmd === 'cd asj') return 'Masuk ke direktori ~/asj';
      if (cmd === 'pwd') return '/home/siswa';
      if (cmd === 'ip a' || cmd === 'ip addr') {
        return `2: eth0: <BROADCAST,MULTICAST,UP>\n    inet ${ip}/24 brd 192.168.10.255 scope global eth0`;
      }
      if (cmd.startsWith('ping ')) {
        const target = cmd.replace('ping ', '').trim();
        return `PING ${target}: 64 bytes icmp_seq=1 ttl=64 time=0.41 ms\nPING ${target}: 64 bytes icmp_seq=2 ttl=64 time=0.39 ms\n--- koneksi berhasil! ---`;
      }
      return `bash: ${cmd}: perintah tidak ditemukan. Ketik "help".`;
    },
  };
}

export default function TerminalSim({ kodeModul = 'ATP-01' }: { kodeModul?: string }) {
  const [student, setStudent] = useState<{ nisn: string; nama: string; kelas: string; no_absen: number } | null>(null);
  const [input, setInput] = useState('');
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [lockedScore, setLockedScore] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!student?.nisn) {
      setLockedScore(null);
      return;
    }
    fetch(`${API_BASE}/api/student/progress?nisn=${encodeURIComponent(student.nisn)}`)
      .then((r) => r.json())
      .then((d) => {
        const found = (d.labProgress || []).find((l: any) => l.kode_modul === kodeModul.toUpperCase());
        setLockedScore(found ? Number(found.skor_lab) : null);
      })
      .catch(() => {});
  }, [student?.nisn, kodeModul]);

  const absen = student?.no_absen || 1;
  const ip = `192.168.10.${absen}`;
  const config = getLabConfig(kodeModul, ip);

  const [lines, setLines] = useState<string[]>([config.welcome]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncStudent = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        setStudent(raw ? JSON.parse(raw) : null);
      } catch {
        setStudent(null);
      }
    };
    syncStudent();
    window.addEventListener('asj-student-changed', syncStudent);
    return () => window.removeEventListener('asj-student-changed', syncStudent);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const skorLab = Math.round((doneIds.length / config.missions.length) * 100);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    if (cmd === 'clear') {
      setLines([config.welcome]);
      setInput('');
      return;
    }

    const output = config.respond(cmd, ip);
    setLines((prev) => [...prev, `siswa@lab-asj:~$ ${cmd}`, output]);

    const newDone = [...doneIds];
    config.missions.forEach((m) => {
      if (m.match(cmd) && !newDone.includes(m.id)) {
        newDone.push(m.id);
      }
    });
    if (newDone.length !== doneIds.length) {
      setDoneIds(newDone);
    }
    setInput('');
  };

  const handleSaveLab = async () => {
    if (!student?.nisn) {
      setSaveMsg('Pilih identitas siswa (Kelas & Nama) terlebih dahulu di bar atas!');
      return;
    }
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch(`${API_BASE}/api/lab-submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nisn: student.nisn,
          kode_modul: kodeModul.toUpperCase(),
          misi_selesai: doneIds.length,
          total_misi: config.missions.length,
          skor_lab: skorLab,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan skor lab.');
      setLockedScore((prev) => (prev === null ? skorLab : Math.max(prev, skorLab)));
      setSaveMsg(`Tersimpan! Skor Lab ${kodeModul}: ${skorLab}/100 (Mode Latihan aktif).`);
    } catch (err: any) {
      setSaveMsg(`Catatan: ${err.message} (Backend /api/lab-submit akan aktif setelah worker di-update).`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="clay-card border border-cyan-500/30 overflow-hidden">
      {/* Header Misi Lab */}
      <div className="p-4 sm:p-5 bg-slate-950/90 border-b border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-white">
            <Terminal size={16} className="text-cyan-300" />
            <span>{config.title}</span>
          </div>
          {lockedScore !== null ? (
            <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 font-bold">
              Mode Latihan (Sandbox) • Nilai Resmi: {lockedScore}/100
            </span>
          ) : null}
          <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
            Skor Lab: {skorLab} / 100 ({doneIds.length}/{config.missions.length} Misi)
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-2">
          {config.missions.map((m) => {
            const ok = doneIds.includes(m.id);
            return (
              <div
                key={m.id}
                className={`text-xs px-3 py-2 rounded-xl border flex items-center gap-2 transition ${
                  ok
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300'
                }`}
              >
                {ok ? (
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <Circle size={14} className="text-slate-500 shrink-0" />
                )}
                <span>{m.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tombol Ketuk Cepat */}
      <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-400 mr-1">Ketuk Cepat:</span>
        {config.chips.map((chip) => (
          <button
            key={chip}
            onClick={() => runCommand(chip)}
            className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-cyan-300 hover:border-cyan-400 active:scale-95 transition"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Layar Terminal */}
      <div className="p-4 bg-[#070b14] font-mono-code text-xs sm:text-sm text-slate-200 h-60 overflow-y-auto space-y-2 whitespace-pre-wrap">
        {lines.map((line, i) => (
          <div key={i} className={line.startsWith('siswa@lab-asj') ? 'text-emerald-300 font-bold' : 'text-slate-300'}>
            {line}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input & Simpan Skor Lab */}
      <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex-1 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ketik perintah lalu Enter..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono-code text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="clay-btn-cyber px-4 py-2 text-xs font-extrabold"
          >
            Jalankan
          </button>
        </form>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSaveLab}
            disabled={saving || doneIds.length === 0 || lockedScore !== null}
            className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-500/30 disabled:opacity-40 transition"
          >
            <Send size={13} /> {lockedScore !== null ? 'Nilai Terkunci (Latihan)' : saving ? 'Menyimpan...' : 'Simpan Skor Lab'}
          </button>
          <button
            type="button"
            onClick={() => {
              setDoneIds([]);
              setLines([config.welcome]);
              setSaveMsg(null);
            }}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
            title="Reset lab"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {saveMsg && (
        <div className="px-4 py-2 text-xs bg-slate-900 border-t border-slate-800 text-cyan-200">
          {saveMsg}
        </div>
      )}
    </div>
  );
}
