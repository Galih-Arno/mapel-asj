import { neon } from '@neondatabase/serverless';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

function isAuthorizedGuru(request, env) {
  if (!env.GURU_KEY) return false;
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim() === env.GURU_KEY;
  }
  const url = new URL(request.url);
  return url.searchParams.get('key') === env.GURU_KEY;
}

// =========================================================
// BANK SOAL & KUNCI JAWABAN (SERVER-SIDE ONLY)
// Kunci jawaban TIDAK PERNAH dikirim ke browser siswa.
// =========================================================
const QUIZ_BANK = {
            'ATP-06': [
    { id: 1, q: 'Record DNS yang berfungsi memetakan nama domain menjadi alamat IPv4 adalah...', options: ['PTR', 'A', 'MX', 'SOA'], answer: 1, explain: 'Record A (Address) digunakan pada Forward Lookup Zone untuk mengubah domain menjadi IPv4.' },
    { id: 2, q: 'Zona DNS yang digunakan untuk menerjemahkan alamat IP kembali menjadi nama domain adalah...', options: ['Forward Zone', 'Reverse Zone', 'Root Zone', 'DMZ Zone'], answer: 1, explain: 'Reverse Lookup Zone menggunakan record PTR untuk resolusi IP ke domain.' },
    { id: 3, q: 'Perintah bawaan BIND9 untuk memeriksa kebenaran sintaks file konfigurasi utama sebelum restart layanan adalah...', options: ['named-checkconf', 'apt upgrade', 'chmod 755', 'rm -rf'], answer: 0, explain: 'named-checkconf mendeteksi kesalahan titik-koma atau kurung kurawal pada named.conf.' },
    { id: 4, q: 'Record DNS yang wajib ada agar domain mampu menerima email ke Mail Server yang tepat adalah...', options: ['A', 'CNAME', 'MX', 'TXT'], answer: 2, explain: 'MX (Mail Exchanger) menunjuk server tujuan pengiriman surat elektronik.' },
    { id: 5, q: 'Perintah di Linux/Windows untuk menguji apakah DNS Server berhasil menerjemahkan domain adalah...', options: ['nslookup', 'lsblk', 'passwd', 'tar'], answer: 0, explain: 'nslookup (dan dig) menampilkan hasil query DNS beserta IP server penjawabnya.' },
  ],
  'ATP-07': [
    { id: 1, q: 'Protokol berbagi berkas yang berjalan terenkripsi penuh di atas OpenSSH (port 22) adalah...', options: ['FTP', 'Telnet', 'SFTP', 'HTTP'], answer: 2, explain: 'SFTP mengenkripsi login dan seluruh isi berkas saat transit menggunakan SSH.' },
    { id: 2, q: 'Layanan pada Linux yang memungkinkan berbagi folder secara langsung ke File Explorer Windows adalah...', options: ['BIND9', 'Samba (SMB)', 'Postfix', 'DHCP'], answer: 1, explain: 'Samba mengimplementasikan protokol SMB/CIFS sehingga Linux dan Windows saling berbagi berkas.' },
    { id: 3, q: 'Fungsi utama fitur chroot jail pada konfigurasi FTP Server (ProFTPD) adalah...', options: ['Menghapus file otomatis', 'Mengunci user agar tidak bisa keluar dari direktori home miliknya', 'Membuka port 443', 'Mempercepat RAM'], answer: 1, explain: 'chroot jail mencegah user FTP melihat atau mengubah file sistem di luar foldernya.' },
    { id: 4, q: 'File konfigurasi utama layanan Samba pada Debian 12 terletak di...', options: ['/etc/samba/smb.conf', '/etc/dhcp/dhcpd.conf', '/etc/ssh/sshd_config', '/var/log/syslog'], answer: 0, explain: 'Seluruh definisi share dan hak akses RO/RW Samba diatur di /etc/samba/smb.conf.' },
    { id: 5, q: 'Perintah untuk menguji validitas sintaks konfigurasi Samba sebelum me-restart layanan adalah...', options: ['testparm', 'nslookup', 'ping', 'dhclient'], answer: 0, explain: 'testparm memeriksa isi /etc/samba/smb.conf dari kesalahan penulisan parameter.' },
  ],
    'ATP-09': [
    { id: 1, q: 'Perintah awal yang wajib dijalankan untuk mengamankan instalasi MariaDB/MySQL adalah...', options: ['mysql_secure_installation', 'apt remove mariadb', 'chmod 777 /var/lib/mysql', 'ping 127.0.0.1'], answer: 0, explain: 'mysql_secure_installation menghapus user anonim, database test, dan mengamankan akun root.' },
    { id: 2, q: 'Nomor port default yang digunakan oleh layanan database MariaDB/MySQL adalah...', options: ['22', '80', '3306', '5432'], answer: 2, explain: 'MariaDB dan MySQL secara default mendengarkan koneksi pada port TCP 3306.' },
    { id: 3, q: 'Praktik terbaik saat menghubungkan aplikasi web ke database MariaDB adalah...', options: ['Memakai user root tanpa password', 'Membuat user khusus dengan izin terbatas hanya pada database aplikasi tersebut', 'Menaruh password di halaman HTML publik', 'Menonaktifkan firewall'], answer: 1, explain: 'Prinsip Least Privilege membatasi dampak jika aplikasi web mengalami celah keamanan.' },
    { id: 4, q: 'Perintah SQL untuk menerapkan perubahan hak akses user di MariaDB adalah...', options: ['FLUSH PRIVILEGES;', 'DROP TABLE;', 'RESTART OS;', 'SHOW LOGS;'], answer: 0, explain: 'FLUSH PRIVILEGES memerintahkan server database memuat ulang tabel hak akses.' },
    { id: 5, q: 'Pesan error "Access denied for user" pada aplikasi web umumnya disebabkan oleh...', options: ['Monitor mati', 'Kesalahan username/password atau host izin user MariaDB', 'Kabel VGA longgar', 'DNS tidak punya MX record'], answer: 1, explain: 'Server database menolak koneksi karena kredensial tidak cocok atau hak akses belum diberikan.' },
  ],
  'ATP-10': [
    { id: 1, q: 'Protokol yang digunakan untuk mengirim surat elektronik (email) antar Mail Server adalah...', options: ['IMAP', 'POP3', 'SMTP', 'HTTP'], answer: 2, explain: 'SMTP (Simple Mail Transfer Protocol) menangani pengiriman email di port 25/587.' },
    { id: 2, q: 'Perbedaan utama antara protokol IMAP dan POP3 adalah...', options: ['IMAP menyinkronkan email langsung di server, sedangkan POP3 umumnya mengunduh ke perangkat lokal', 'POP3 hanya bisa mengirim email', 'IMAP tidak memakai port jaringan', 'Tidak ada perbedaan'], answer: 0, explain: 'IMAP cocok dipakai multi-perangkat karena status baca/folder tetap sinkron di server.' },
    { id: 3, q: 'Pada arsitektur Mail Server Debian, perangkat lunak yang berperan sebagai MTA (pengirim/penerus email) adalah...', options: ['Postfix', 'BIND9', 'Apache2', 'Samba'], answer: 0, explain: 'Postfix bertindak sebagai Mail Transfer Agent (MTA), sedangkan Dovecot sebagai MDA.' },
    { id: 4, q: 'Record DNS yang wajib dikonfigurasi agar server lain mengetahui tujuan pengiriman email domain adalah...', options: ['PTR', 'MX', 'CNAME', 'SOA'], answer: 1, explain: 'MX (Mail Exchanger) menunjuk hostname Mail Server penerima email untuk domain tersebut.' },
    { id: 5, q: 'File log utama di Debian untuk melacak penyebab email gagal terkirim (bounce) adalah...', options: ['/var/log/mail.log', '/etc/passwd', '/etc/fstab', '/home/mail.txt'], answer: 0, explain: 'Postfix dan Dovecot mencatat aktivitas pengiriman serta pesan error ke /var/log/mail.log.' },
  ],
    'ATP-12': [
    { id: 1, q: 'Perbedaan mendasar antara Virtual Machine (VM) dan Docker Container adalah...', options: ['Container berbagi kernel OS host sehingga jauh lebih ringan & cepat', 'VM tidak membutuhkan RAM', 'Container hanya berjalan di Windows', 'Tidak ada perbedaan'], answer: 0, explain: 'VM menjalankan OS penuh terisolasi, sedangkan Container berbagi kernel OS host.' },
    { id: 2, q: 'Proxmox VE termasuk ke dalam jenis hypervisor...', options: ['Tipe 1 (Bare-Metal)', 'Tipe 2 (Hosted)', 'Tipe 3 (Browser)', 'Tidak termasuk hypervisor'], answer: 0, explain: 'Proxmox VE berjalan langsung di atas perangkat keras fisik (Bare-Metal).' },
    { id: 3, q: 'Arti flag "-p 8080:80" pada perintah docker run adalah...', options: ['Memetakan port 8080 host ke port 80 di dalam container', 'Menghapus port 80', 'Membatasi RAM 80MB', 'Mengubah IP server'], answer: 0, explain: 'Port mapping membuat layanan di dalam container dapat diakses dari luar melalui port 8080 host.' },
    { id: 4, q: 'Risiko utama dari praktik overselling CPU/RAM berlebihan pada server VPS adalah...', options: ['Performa semua VPS klien melambat drastis saat beban puncak', 'Ukuran monitor membesar', 'Kabel LAN putus', 'Password root hilang'], answer: 0, explain: 'Overselling berlebihan memicu perebutan resource antar-VM (noisy neighbor).' },
    { id: 5, q: 'Perintah Docker untuk melihat daftar container yang sedang berjalan saat ini adalah...', options: ['docker ps', 'docker rm', 'docker stop', 'apt update'], answer: 0, explain: 'docker ps menampilkan status, ID, image, dan mapping port dari container aktif.' },
  ],
  'ATP-13': [
    { id: 1, q: 'Tiga pilar utama keamanan informasi yang dikenal dengan istilah CIA Triad adalah...', options: ['Confidentiality, Integrity, Availability', 'Central, Internet, Access', 'Copy, Insert, Archive', 'Cloud, IP, Admin'], answer: 0, explain: 'CIA Triad adalah kerangka dasar perlindungan kerahasiaan, keutuhan, dan ketersediaan data.' },
    { id: 2, q: 'Mengapa protokol VPN lama seperti PPTP sudah tidak direkomendasikan dan industri beralih ke WireGuard atau OpenVPN?', options: ['PPTP memiliki celah enkripsi lemah dan mudah dibobol', 'WireGuard tidak bisa lewat internet', 'OpenVPN tidak butuh kunci', 'PPTP terlalu cepat'], answer: 0, explain: 'WireGuard & OpenVPN memakai kriptografi modern yang jauh lebih aman dan tahan serangan.' },
    { id: 3, q: 'Prinsip "Default Deny" pada aturan firewall (UFW/iptables) berarti...', options: ['Semua port/trafik masuk ditolak kecuali yang diizinkan secara eksplisit', 'Semua port dibuka bebas', 'Server dimatikan setiap malam', 'Hanya admin root yang boleh internetan'], answer: 0, explain: 'Default Deny memperkecil attack surface server dengan menutup seluruh port yang tidak perlu.' },
    { id: 4, q: 'Fungsi utama layanan Fail2Ban pada server Linux publik adalah...', options: ['Memblokir otomatis IP yang berulang kali gagal login (brute-force)', 'Menghapus file backup', 'Membuat domain DNS', 'Membagi IP DHCP'], answer: 0, explain: 'Fail2Ban membaca log autentikasi dan menambahkan aturan ban sementara pada firewall.' },
    { id: 5, q: 'Perintah untuk memeriksa status dan daftar aturan firewall UFW yang aktif adalah...', options: ['sudo ufw status', 'lsblk', 'df -h', 'cat /etc/hostname'], answer: 0, explain: 'sudo ufw status menampilkan apakah firewall aktif beserta daftar port yang diizinkan/ditolak.' },
  ],
  'ATP-14': [
    { id: 1, q: 'Arti dari aturan strategi pencadangan data "Backup 3-2-1" adalah...', options: ['3 salinan data, 2 media penyimpanan berbeda, 1 disimpan di lokasi off-site', '3 server, 2 admin, 1 kabel', '3 kali sehari, 2 jam sekali, 1 menit', '3 password berbeda'], answer: 0, explain: 'Aturan 3-2-1 melindungi data dari kerusakan perangkat maupun bencana fisik di ruang server.' },
    { id: 2, q: 'Layanan penjadwal otomatis di Linux untuk menjalankan skrip backup setiap malam adalah...', options: ['cron', 'ping', 'chmod', 'nslookup'], answer: 0, explain: 'cron (dikelola lewat crontab -e) mengeksekusi skrip secara berkala sesuai jadwal.' },
    { id: 3, q: 'Protokol standar industri yang digunakan oleh Zabbix atau Cacti untuk mengumpulkan metrik kinerja perangkat jaringan adalah...', options: ['SNMP', 'SMTP', 'FTP', 'POP3'], answer: 0, explain: 'SNMP (Simple Network Management Protocol) mengumpulkan metrik CPU, RAM, trafik, dan uptime.' },
    { id: 4, q: 'Perintah modern berbasis systemd di Debian 12 untuk memeriksa log kegagalan sebuah layanan secara cepat adalah...', options: ['journalctl -u nama_layanan', 'rm -rf /var/log', 'passwd', 'mkdir log'], answer: 0, explain: 'journalctl -u menyaring catatan log khusus untuk unit service tertentu.' },
    { id: 5, q: 'Saat melakukan troubleshooting web sekolah yang tidak bisa diakses, urutan pengecekan yang paling sistematis adalah...', options: ['Lapisan jaringan/IP → DNS → Firewall/Port → Status layanan Web/DB & Log', 'Langsung instal ulang OS', 'Hapus seluruh database', 'Ganti kabel monitor'], answer: 0, explain: 'Pendekatan bottom-up (jaringan hingga aplikasi) menemukan akar masalah jauh lebih cepat.' },
  ],
  'ATP-11': [
    { id: 1, q: 'Layanan hosting di mana banyak situs web berbagi satu sistem operasi dan sumber daya CPU/RAM yang sama disebut...', options: ['Shared Hosting', 'Dedicated Server', 'Colocation', 'Edge Node'], answer: 0, explain: 'Shared Hosting paling ekonomis namun resource dibagi bersama pengguna lain.' },
    { id: 2, q: 'Contoh control panel hosting sumber terbuka (open-source) yang umum dipraktikkan di server Linux adalah...', options: ['aaPanel / ISPConfig / Webmin', 'Microsoft Word', 'Photoshop', 'Winamp'], answer: 0, explain: 'aaPanel, ISPConfig, dan Webmin menyediakan antarmuka web untuk mengelola layanan server Linux.' },
    { id: 3, q: 'Tujuan utama pengaturan disk quota pada server hosting multi-tenant adalah...', options: ['Mencegah satu akun klien menghabiskan seluruh ruang penyimpanan server', 'Mematikan SSH otomatis', 'Mengubah IP Address klien', 'Mempercepat kabel LAN'], answer: 0, explain: 'Disk quota menjaga keadilan dan stabilitas ruang disk bagi seluruh pengguna.' },
    { id: 4, q: 'Kapan sebuah perusahaan lebih tepat memilih Dedicated Server dibanding Shared Hosting?', options: ['Saat baru membuat blog pribadi kecil', 'Saat memiliki trafik tinggi dan butuh isolasi performa serta kontrol penuh 1 server fisik', 'Saat tidak punya domain', 'Saat hanya menyimpan 1 file teks'], answer: 1, explain: 'Dedicated Server memberikan seluruh resource fisik untuk 1 organisasi tanpa berbagi.' },
    { id: 5, q: 'Perintah Linux untuk mengecek sisa kapasitas penyimpanan disk pada server hosting adalah...', options: ['df -h', 'free -m', 'passwd', 'ls -l'], answer: 0, explain: 'df -h menampilkan ukuran, pemakaian, dan sisa ruang disk dalam format mudah dibaca.' },
  ],
  'ATP-08': [
    { id: 1, q: 'Kode status HTTP yang menandakan permintaan berhasil dan halaman web ditemukan adalah...', options: ['200 OK', '403 Forbidden', '404 Not Found', '500 Internal Server Error'], answer: 0, explain: '200 OK adalah respons sukses standar dari web server.' },
    { id: 2, q: 'Teknologi pada Apache2/Nginx yang memungkinkan satu server fisik melayani banyak domain web berbeda sekaligus adalah...', options: ['Static Binding', 'Name-Based Virtual Host', 'Reverse Zone', 'Swap Space'], answer: 1, explain: 'Virtual Host membaca header Host dari browser untuk menentukan folder web mana yang ditampilkan.' },
    { id: 3, q: 'Port standar yang digunakan oleh layanan web terenkripsi HTTPS (SSL/TLS) adalah...', options: ['21', '22', '80', '443'], answer: 3, explain: 'HTTP berjalan di port 80, sedangkan HTTPS berjalan terenkripsi di port 443.' },
    { id: 4, q: 'Kode status 403 Forbidden umumnya muncul pada web server ketika...', options: ['Server kehabisan listrik', 'Hak akses folder/file web menolak pembacaan oleh web server', 'Kabel LAN putus', 'Browser belum di-update'], answer: 1, explain: '403 berarti permintaan sampai ke server, tetapi ditolak karena izin akses (permission).' },
    { id: 5, q: 'Perintah untuk memeriksa sintaks konfigurasi Apache2 sebelum melakukan reload layanan adalah...', options: ['apache2ctl configtest', 'ls -la', 'fdisk -l', 'cat /etc/passwd'], answer: 0, explain: 'apache2ctl configtest menampilkan "Syntax OK" jika tidak ada kesalahan konfigurasi.' },
  ],
  'ATP-05': [
    {
      id: 1,
      q: 'Urutan yang benar pada siklus paket DORA saat perangkat klien meminta IP otomatis ke DHCP Server adalah...',
      options: [
        'Discover → Offer → Request → Acknowledge',
        'Offer → Discover → Acknowledge → Request',
        'Request → Offer → Discover → Acknowledge',
        'Discover → Request → Offer → Acknowledge',
      ],
      answer: 0,
      explain: 'Klien mengirim Discover, server membalas Offer, klien memilih dengan Request, lalu server mengonfirmasi dengan Acknowledge.',
    },
    {
      id: 2,
      q: 'Parameter pada konfigurasi DHCP Server yang menentukan lamanya waktu sewa sebuah alamat IP oleh klien adalah...',
      options: ['range', 'option routers', 'default-lease-time', 'fixed-address'],
      answer: 2,
      explain: 'default-lease-time mengatur durasi (dalam detik) sebuah alamat IP boleh dipinjam sebelum harus diperbarui.',
    },
    {
      id: 3,
      q: 'Agar sebuah printer jaringan selalu mendapatkan alamat IP yang sama setiap kali menyala, fitur DHCP yang digunakan adalah...',
      options: ['Dynamic Pool', 'Static IP Binding berbasis MAC Address', 'Broadcast Storm', 'NAT Masquerading'],
      answer: 1,
      explain: 'Static IP Binding mengikat 1 MAC Address tertentu ke 1 alamat IP tetap (fixed-address).',
    },
    {
      id: 4,
      q: 'Risiko utama jika ada perangkat lain di jaringan yang tidak sah ikut membagikan IP otomatis (Rogue DHCP Server) adalah...',
      options: [
        'Ukuran hardisk server bertambah',
        'Klien menerima gateway/DNS palsu sehingga koneksi putus atau rawan disadap',
        'Layar monitor berubah warna',
        'Port SSH otomatis berubah ke 2222',
      ],
      answer: 1,
      explain: 'Rogue DHCP dapat mengarahkan trafik klien ke gateway palsu (serangan Man-in-the-Middle).',
    },
    {
      id: 5,
      q: 'File di server Debian yang mencatat daftar alamat IP yang sedang aktif disewa oleh klien ISC DHCP adalah...',
      options: ['/var/lib/dhcp/dhcpd.leases', '/etc/network/interfaces', '/var/log/mail.log', '/etc/passwd'],
      answer: 0,
      explain: 'ISC DHCP Server menyimpan catatan sewa aktif di /var/lib/dhcp/dhcpd.leases.',
    },
  ],
  'ATP-04': [
    {
      id: 1,
      q: 'Makna dari angka hak akses "chmod 644" pada sebuah file konfigurasi Linux adalah...',
      options: [
        'Owner: rwx, Group: rwx, Others: rwx',
        'Owner: rw-, Group: r--, Others: r--',
        'Owner: r--, Group: ---, Others: ---',
        'Owner: r-x, Group: r-x, Others: ---',
      ],
      answer: 1,
      explain: '6 = read(4)+write(2) untuk owner, 4 = read(4) untuk group, dan 4 = read(4) untuk others.',
    },
    {
      id: 2,
      q: 'Mengapa layanan OpenSSH jauh lebih direkomendasikan dibandingkan Telnet untuk kendali server jarak jauh?',
      options: [
        'Telnet hanya berjalan di Windows',
        'OpenSSH mengenkripsi seluruh data login & perintah yang dikirim',
        'OpenSSH tidak membutuhkan IP Address',
        'Telnet membutuhkan kapasitas disk lebih besar',
      ],
      answer: 1,
      explain: 'Telnet mengirim username dan password dalam bentuk plaintext (tanpa enkripsi), sehingga rawan disadap (sniffing).',
    },
    {
      id: 3,
      q: 'Nilai izin yang wajib diberikan pada file kunci privat SSH (~/.ssh/id_rsa) agar tidak ditolak oleh OpenSSH adalah...',
      options: ['777', '644', '600', '755'],
      answer: 2,
      explain: 'Kunci privat hanya boleh dibaca dan ditulis oleh pemiliknya sendiri (chmod 600).',
    },
    {
      id: 4,
      q: 'Pengaturan pada /etc/ssh/sshd_config yang mencegah peretas login langsung sebagai akun administrator tertinggi adalah...',
      options: ['PermitRootLogin no', 'AllowUsers root', 'Port 22', 'PasswordAuthentication yes'],
      answer: 0,
      explain: 'PermitRootLogin no memaksa admin masuk dengan akun biasa terlebih dahulu lalu memakai sudo.',
    },
    {
      id: 5,
      q: 'Perintah Linux untuk mengarsipkan sekaligus mengompresi direktori /etc menjadi satu file .tar.gz adalah...',
      options: ['tar -czf backup-etc.tar.gz /etc', 'rm -rf /etc', 'ls -la /etc', 'chmod 755 /etc'],
      answer: 0,
      explain: 'Opsi -c (create), -z (gzip), dan -f (file) pada tar membuat arsip terkompresi.',
    },
  ],
  'ATP-03': [
    {
      id: 1,
      q: 'Keunggulan utama menggunakan skema LVM (Logical Volume Manager) saat instalasi Debian 12 Server adalah...',
      options: [
        'Mempercepat kecepatan internet otomatis',
        'Ukuran partisi mudah diperbesar/diatur ulang tanpa instal ulang OS',
        'Menghapus kebutuhan RAM pada server',
        'Menonaktifkan firewall bawaan',
      ],
      answer: 1,
      explain: 'LVM memungkinkan administrator memperluas kapasitas partisi seperti /var dari ruang kosong Volume Group tanpa downtime panjang.',
    },
    {
      id: 2,
      q: 'Pada Debian 12, file konfigurasi utama untuk menetapkan alamat IP statis secara permanen adalah...',
      options: ['/etc/network/interfaces', '/var/log/ip.conf', '/home/network.txt', '/etc/apt/sources.list'],
      answer: 0,
      explain: 'Konfigurasi antarmuka jaringan permanen pada Debian klasik disimpan di /etc/network/interfaces.',
    },
    {
      id: 3,
      q: 'Perintah yang wajib dijalankan pertama kali sebelum menginstal paket baru agar server mengenal versi terbaru dari repositori adalah...',
      options: ['apt remove', 'apt update', 'lsblk', 'rm -rf'],
      answer: 1,
      explain: 'apt update menyegarkan daftar indeks paket dari repositori di /etc/apt/sources.list.',
    },
    {
      id: 4,
      q: 'Partisi mana yang berfungsi sebagai memori virtual cadangan ketika kapasitas RAM fisik server mulai penuh?',
      options: ['/boot', '/home', 'swap', '/etc'],
      answer: 2,
      explain: 'Partisi swap dipakai kernel Linux sebagai ruang tambahan sementara saat RAM utama penuh.',
    },
    {
      id: 5,
      q: 'Perintah modern di Debian 12 untuk memeriksa daftar port TCP/UDP yang sedang aktif mendengarkan koneksi adalah...',
      options: ['ss -tuln', 'mkdir -p', 'cat /etc/hostname', 'pwd'],
      answer: 0,
      explain: 'ss -tuln menampilkan socket TCP/UDP yang berstatus LISTEN secara cepat dan ringkas.',
    },
  ],
  'ATP-02': [
    {
      id: 1,
      q: 'Pada standar direktori Linux (FHS), file konfigurasi layanan server seperti SSH dan jaringan umumnya disimpan di dalam direktori...',
      options: ['/home', '/etc', '/bin', '/tmp'],
      answer: 1,
      explain: 'Direktori /etc menyimpan hampir seluruh file konfigurasi sistem dan layanan server.',
    },
    {
      id: 2,
      q: 'Untuk memeriksa catatan log aktivitas atau pesan error pada server Linux, direktori yang paling sering dibuka adalah...',
      options: ['/var/log', '/root', '/home/log', '/etc/log'],
      answer: 0,
      explain: 'Direktori /var/log menyimpan data log dinamis sistem dan berbagai layanan server.',
    },
    {
      id: 3,
      q: 'Perintah yang tepat untuk menyaring baris yang mengandung kata "error" dari file syslog menggunakan pipe adalah...',
      options: [
        'cat /var/log/syslog | grep error',
        'mv /var/log/syslog error',
        'mkdir grep error',
        'tail /etc/error',
      ],
      answer: 0,
      explain: 'Simbol pipe (|) meneruskan output cat ke grep untuk menyaring kata "error".',
    },
    {
      id: 4,
      q: 'Perintah modern di Debian 12 untuk memeriksa apakah suatu layanan server sedang berjalan aktif adalah...',
      options: ['systemctl status nama_layanan', 'ls nama_layanan', 'cd nama_layanan', 'nano nama_layanan'],
      answer: 0,
      explain: 'systemctl status menampilkan kondisi aktif/gagal beserta cuplikan log layanan.',
    },
    {
      id: 5,
      q: 'Perintah untuk menampilkan 10 baris terakhir dari sebuah file teks atau log adalah...',
      options: ['head', 'tail', 'cp', 'pwd'],
      answer: 1,
      explain: 'tail menampilkan bagian akhir file (default 10 baris), sangat berguna memantau log terbaru.',
    },
  ],
  'ATP-01': [
    {
      id: 1,
      q: 'Mengapa sebagian besar server Linux lebih sering dioperasikan menggunakan CLI (layar teks) dibanding GUI?',
      options: [
        'Agar tampilan lebih berwarna-warni',
        'Lebih hemat penggunaan RAM/CPU dan lebih stabil',
        'Karena server tidak bisa memakai keyboard',
        'Supaya file tidak bisa dihapus',
      ],
      answer: 1,
    },
    {
      id: 2,
      q: 'Dalam analogi perumahan, alamat IP lokal (IP Address) komputer paling tepat disamakan dengan...',
      options: [
        'Nama jalan besar',
        'Warna cat rumah',
        'Nomor rumah unik agar paket tidak salah kirim',
        'Jenis pintu gerbang',
      ],
      answer: 2,
    },
    {
      id: 3,
      q: 'Apa yang terjadi jika dua komputer di jaringan lokal yang sama memakai alamat IP yang persis sama?',
      options: [
        'Kecepatan internet menjadi dua kali lipat',
        'Terjadi konflik IP sehingga koneksi terganggu',
        'Komputer otomatis membuat folder baru',
        'Tidak terjadi masalah apa pun',
      ],
      answer: 1,
    },
    {
      id: 4,
      q: 'Perintah dasar di terminal untuk membuat folder baru bernama "tugas" adalah...',
      options: ['ls tugas', 'cd tugas', 'mkdir tugas', 'pwd tugas'],
      answer: 2,
    },
    {
      id: 5,
      q: 'Komponen komputer yang berfungsi sebagai tempat penyimpanan data sementara saat program sedang berjalan adalah...',
      options: ['RAM', 'Monitor', 'Mouse', 'Kabel LAN'],
      answer: 0,
    },
  ],
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const sql = neon(env.DATABASE_URL);

    try {
      // =====================================================
      // A. ENDPOINT PUBLIK (SISWA)
      // =====================================================

      // 1. Daftar siswa per kelas (Cascading Dropdown)
      if (url.pathname === '/api/students' && request.method === 'GET') {
        const kelas = url.searchParams.get('kelas');
        if (!kelas) {
          const classes = await sql`SELECT DISTINCT kelas FROM students ORDER BY kelas`;
          return jsonResponse({ classes: classes.map((c) => c.kelas) });
        }
        const students = await sql`
          SELECT nisn, no_absen, nama
          FROM students
          WHERE kelas = ${kelas}
          ORDER BY no_absen ASC
        `;
        return jsonResponse({ students });
      }

      // 2. Daftar 14 modul beserta status buka/kunci per kelas
            // Ambil progres penyelesaian Kuis & Lab milik 1 siswa (publik, tanpa kunci jawaban)
      if (url.pathname === '/api/student/progress' && request.method === 'GET') {
        const nisn = url.searchParams.get('nisn');
        if (!nisn) {
          return jsonResponse({ error: 'Parameter nisn wajib diisi.' }, 400);
        }

        const [quizProgress, labProgress] = await Promise.all([
          sql`SELECT kode_modul, skor, created_at FROM quiz_logs WHERE nisn = ${nisn}`,
          sql`SELECT kode_modul, misi_selesai, total_misi, skor_lab, updated_at FROM lab_logs WHERE nisn = ${nisn}`,
        ]);

        return jsonResponse({ nisn, quizProgress, labProgress });
      }

      if (url.pathname === '/api/modules' && request.method === 'GET') {
        const kelas = url.searchParams.get('kelas') || 'XI TJKT 1';
        const modules = await sql`
          SELECT
            m.kode_modul,
            m.tingkat,
            m.semester,
            m.judul,
            m.tp_kode,
            m.lingkup_materi,
            m.urutan,
            COALESCE(a.is_unlocked, FALSE) AS is_unlocked,
            a.unlocked_at
          FROM modules m
          LEFT JOIN class_module_access a
            ON a.kode_modul = m.kode_modul AND a.kelas = ${kelas}
          ORDER BY m.urutan ASC
        `;
        return jsonResponse({ kelas, modules });
      }

      // 3. Ambil soal kuis (TANPA kunci jawaban)
      if (url.pathname.startsWith('/api/quiz/') && request.method === 'GET') {
        const kodeModul = decodeURIComponent(url.pathname.replace('/api/quiz/', '')).toUpperCase();
        const bank = QUIZ_BANK[kodeModul];
        if (!bank) {
          return jsonResponse({ error: `Soal untuk ${kodeModul} belum tersedia.` }, 404);
        }
        const publicQuestions = bank.map(({ id, q, options }) => ({ id, q, options }));
        return jsonResponse({ kode_modul: kodeModul, questions: publicQuestions });
      }

      // 4. Kirim jawaban & Server-Side Grading (Anti-Duplikat)
            // Simpan / Perbarui skor Lab Simulasi (TerminalSim)
      if (url.pathname === '/api/lab-submit' && request.method === 'POST') {
        const body = await request.json();
        const { nisn, kode_modul, misi_selesai = 0, total_misi = 1, skor_lab = 0 } = body;

        if (!nisn || !kode_modul) {
          return jsonResponse({ error: 'NISN dan kode_modul wajib diisi.' }, 400);
        }

        const cleanSkor = Math.max(0, Math.min(100, Math.round(Number(skor_lab) || 0)));
        const cleanDone = Math.max(0, Math.round(Number(misi_selesai) || 0));
        const cleanTotal = Math.max(1, Math.round(Number(total_misi) || 1));

        await sql`
          INSERT INTO lab_logs (nisn, kode_modul, misi_selesai, total_misi, skor_lab)
          VALUES (${nisn}, ${kode_modul}, ${cleanDone}, ${cleanTotal}, ${cleanSkor})
          ON CONFLICT (nisn, kode_modul) DO UPDATE SET
            misi_selesai = GREATEST(lab_logs.misi_selesai, EXCLUDED.misi_selesai),
            total_misi   = EXCLUDED.total_misi,
            skor_lab     = GREATEST(lab_logs.skor_lab, EXCLUDED.skor_lab),
            updated_at   = NOW()
        `;

        return jsonResponse({
          status: 'saved',
          skor_lab: cleanSkor,
          message: 'Skor lab berhasil disimpan!',
        });
      }

      if (url.pathname === '/api/submit' && request.method === 'POST') {
        const body = await request.json();
        const { nisn, kode_modul, answers, durasi_detik = 0, pindah_tab = 0 } = body;
        const mod = String(kode_modul || '').toUpperCase();

        if (!nisn || !mod || !Array.isArray(answers)) {
          return jsonResponse({ error: 'Data pengiriman tidak lengkap.' }, 400);
        }

        const bank = QUIZ_BANK[mod];
        if (!bank) {
          return jsonResponse({ error: `Bank soal ${mod} tidak ditemukan.` }, 404);
        }

        // Cek apakah siswa sudah pernah mengirim
        const existing = await sql`
          SELECT skor, created_at FROM quiz_logs
          WHERE nisn = ${nisn} AND kode_modul = ${mod}
        `;
        if (existing.length > 0) {
          return jsonResponse({
            status: 'duplicate',
            message: 'Nilai kamu untuk modul ini sudah tercatat dan terkunci.',
            skor: existing[0].skor,
          });
        }

        // Hitung skor DI SERVER (siswa tidak bisa memanipulasi skor)
        let correctCount = 0;
        for (let i = 0; i < bank.length; i++) {
          if (answers[i] === bank[i].answer) correctCount++;
        }
        const skor = Math.round((correctCount / bank.length) * 100);

        await sql`
          INSERT INTO quiz_logs (nisn, kode_modul, skor, percobaan_ke, durasi_detik, pindah_tab, is_remedial)
          VALUES (${nisn}, ${mod}, ${skor}, 1, ${Math.round(durasi_detik)}, ${Math.round(pindah_tab)}, FALSE)
        `;

        return jsonResponse({
          status: 'saved',
          message: 'Nilai berhasil direkam & terkunci di jurnal guru!',
          skor,
          benar: correctCount,
          total: bank.length,
        });
      }

      // =====================================================
      // B. ENDPOINT TERPROTEKSI (KHUSUS GURU)
      // =====================================================

      // 5. Verifikasi login Guru
      if (url.pathname === '/api/guru/login' && request.method === 'POST') {
        const body = await request.json();
        if (!env.GURU_KEY || body.password !== env.GURU_KEY) {
          return jsonResponse({ ok: false, error: 'Password guru salah.' }, 401);
        }
        return jsonResponse({ ok: true, token: env.GURU_KEY });
      }

      // 6. Buka / Kunci materi per kelas
      if (url.pathname === '/api/guru/module-access' && request.method === 'POST') {
        if (!isAuthorizedGuru(request, env)) {
          return jsonResponse({ error: 'Akses ditolak.' }, 403);
        }
        const { kelas, kode_modul, is_unlocked } = await request.json();
        if (!kelas || !kode_modul || typeof is_unlocked !== 'boolean') {
          return jsonResponse({ error: 'Parameter tidak valid.' }, 400);
        }

        await sql`
          INSERT INTO class_module_access (kelas, kode_modul, is_unlocked, unlocked_at)
          VALUES (${kelas}, ${kode_modul}, ${is_unlocked}, ${is_unlocked ? new Date().toISOString() : null})
          ON CONFLICT (kelas, kode_modul) DO UPDATE SET
            is_unlocked = EXCLUDED.is_unlocked,
            unlocked_at = EXCLUDED.unlocked_at
        `;
        return jsonResponse({ ok: true, kelas, kode_modul, is_unlocked });
      }

      // 7. Data Dashboard Guru (Matriks Siswa x Kuis/TP/STS/SAS)
      if (url.pathname === '/api/guru/dashboard' && request.method === 'GET') {
        if (!isAuthorizedGuru(request, env)) {
          return jsonResponse({ error: 'Akses ditolak.' }, 403);
        }
        const kelas = url.searchParams.get('kelas') || 'XI TJKT 1';

        const [students, modules, quizLogs, labLogs, manualGrades] = await Promise.all([
          sql`SELECT nisn, nis, no_absen, nama, kelas FROM students WHERE kelas = ${kelas} ORDER BY no_absen ASC`,
          sql`
            SELECT m.*, COALESCE(a.is_unlocked, FALSE) AS is_unlocked
            FROM modules m
            LEFT JOIN class_module_access a ON a.kode_modul = m.kode_modul AND a.kelas = ${kelas}
            ORDER BY m.urutan ASC
          `,
          sql`
            SELECT q.nisn, q.kode_modul, q.skor, q.durasi_detik, q.pindah_tab, q.created_at
            FROM quiz_logs q
            JOIN students s ON s.nisn = q.nisn
            WHERE s.kelas = ${kelas}
          `,
          sql`
            SELECT l.nisn, l.kode_modul, l.misi_selesai, l.total_misi, l.skor_lab, l.updated_at
            FROM lab_logs l
            JOIN students s ON s.nisn = l.nisn
            WHERE s.kelas = ${kelas}
          `,
          sql`
            SELECT g.nisn, g.kode_tp, g.nilai, g.catatan
            FROM teacher_grades g
            JOIN students s ON s.nisn = g.nisn
            WHERE s.kelas = ${kelas}
          `,
        ]);

        return jsonResponse({ kelas, students, modules, quizLogs, labLogs, manualGrades });
      }

      // 8. Input / Update nilai manual Guru (TP/STS/SAS)
      if (url.pathname === '/api/guru/manual-grade' && request.method === 'POST') {
        if (!isAuthorizedGuru(request, env)) {
          return jsonResponse({ error: 'Akses ditolak.' }, 403);
        }
        const { nisn, kode_tp, nilai, catatan = '' } = await request.json();
        if (!nisn || !kode_tp || typeof nilai !== 'number' || nilai < 0 || nilai > 100) {
          return jsonResponse({ error: 'Data nilai tidak valid (0–100).' }, 400);
        }

        await sql`
          INSERT INTO teacher_grades (nisn, kode_tp, nilai, catatan, updated_at)
          VALUES (${nisn}, ${kode_tp}, ${Math.round(nilai)}, ${catatan}, NOW())
          ON CONFLICT (nisn, kode_tp) DO UPDATE SET
            nilai = EXCLUDED.nilai,
            catatan = EXCLUDED.catatan,
            updated_at = NOW()
        `;
        return jsonResponse({ ok: true });
      }

      // 9. Reset percobaan kuis 1 siswa (Khusus Guru untuk Remedial)
      if (url.pathname === '/api/guru/reset-attempt' && request.method === 'DELETE') {
        if (!isAuthorizedGuru(request, env)) {
          return jsonResponse({ error: 'Akses ditolak.' }, 403);
        }
        const { nisn, kode_modul } = await request.json();
        if (!nisn || !kode_modul) {
          return jsonResponse({ error: 'NISN dan kode_modul wajib diisi.' }, 400);
        }

        await sql`DELETE FROM quiz_logs WHERE nisn = ${nisn} AND kode_modul = ${kode_modul}`;
        return jsonResponse({ ok: true, message: 'Percobaan siswa berhasil direset untuk remedial.' });
      }

      // 10. Ekspor Jurnal CSV (Khusus Guru)
      if (url.pathname === '/api/export-csv' && request.method === 'GET') {
        if (!isAuthorizedGuru(request, env)) {
          return new Response('Akses ditolak.', { status: 403 });
        }
        const kelas = url.searchParams.get('kelas');

        const students = kelas
          ? await sql`SELECT nisn, COALESCE(nis, '-') AS nis, no_absen, nama, kelas FROM students WHERE kelas = ${kelas} ORDER BY no_absen ASC`
          : await sql`SELECT nisn, COALESCE(nis, '-') AS nis, no_absen, nama, kelas FROM students ORDER BY kelas, no_absen ASC`;

        const [quizRows, labRows, gradeRows] = await Promise.all([
          sql`SELECT nisn, kode_modul, skor FROM quiz_logs`,
          sql`SELECT nisn, kode_modul, skor_lab FROM lab_logs`,
          sql`SELECT nisn, kode_tp, nilai FROM teacher_grades`,
        ]);

        const calcAvg = (arr) => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null;
        const getPred = (n) => n === null ? '-' : n >= 90 ? 'A' : n >= 80 ? 'B' : n >= 75 ? 'C' : 'D';

        const header = 'Kelas,No_Absen,NISN,NIS,Nama,Avg_Kuis_25,Avg_Lab_35,STS_20,SAS_20,Nilai_Akhir,Predikat';
        const csvRows = students.map((s) => {
          const qScores = quizRows.filter((q) => q.nisn === s.nisn).map((q) => Number(q.skor));
          const lScores = labRows.filter((l) => l.nisn === s.nisn).map((l) => Number(l.skor_lab));
          const avgQ = calcAvg(qScores);
          const avgL = calcAvg(lScores);
          const stsRow = gradeRows.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS');
          const sasRow = gradeRows.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS');
          const sts = stsRow?.nilai ?? null;
          const sas = sasRow?.nilai ?? null;

          let weighted = 0;
          let totalWeight = 0;
          if (avgQ !== null) { weighted += avgQ * 0.25; totalWeight += 0.25; }
          if (avgL !== null) { weighted += avgL * 0.35; totalWeight += 0.35; }
          if (sts !== null)  { weighted += Number(sts) * 0.20; totalWeight += 0.20; }
          if (sas !== null)  { weighted += Number(sas) * 0.20; totalWeight += 0.20; }
          const akhir = totalWeight > 0 ? Math.round(weighted / totalWeight) : null;

          return `"${s.kelas}",${s.no_absen},"${s.nisn}","${s.nis}","${s.nama.replace(/"/g, '""')}",${avgQ ?? ''},${avgL ?? ''},${sts ?? ''},${sas ?? ''},${akhir ?? ''},"${getPred(akhir)}"`;
        });

        return new Response([header, ...csvRows].join('\n'), {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="rekap-nilai-asj.csv"',
            ...CORS_HEADERS,
          },
        });
      }

      return jsonResponse({ ok: true, service: 'ASJ Lab Studio API v2' });
    } catch (err) {
      return jsonResponse({ error: err.message }, 500);
    }
  },
};
