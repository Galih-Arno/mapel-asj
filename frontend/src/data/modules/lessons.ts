export interface LessonContent {
  kode: string;
  pemantik: string;
  tujuan: string[];
  konsepInti: { judul: string; isi: string }[];
  langkahCli: { perintah: string; fungsi: string }[];
  troubleshooting: { error: string; solusi: string }[];
  refleksi: string[];
}

export const LESSON_CONTENT: Record<string, LessonContent> = {
  'ATP-01': {
    kode: 'ATP-01',
    pemantik:
      'Bayangkan server sekolah atau Google harus melayani ratusan hingga ribuan pengguna sekaligus. Mengapa teknisi server justru memilih layar hitam penuh teks (CLI) daripada tampilan grafis (GUI) seperti Windows 11?',
    tujuan: [
      'Menjelaskan peran 4 komponen utama komputer server: CPU, RAM, Storage, dan NIC.',
      'Membandingkan efisiensi OS Desktop (GUI) vs OS Server (CLI) dalam penggunaan sumber daya.',
      'Memetakan alamat IP lokal unik (192.168.10.<absen>) agar tidak bentrok di jaringan lab.',
    ],
    konsepInti: [
      {
        judul: 'Desktop (GUI) vs Server (CLI)',
        isi: 'OS Desktop mengutamakan tampilan visual sehingga memakan banyak RAM/CPU untuk grafis. OS Server (Debian 12) memakai CLI agar hampir 100% resource fokus melayani permintaan jaringan secara stabil 24/7.',
      },
      {
        judul: 'Analogi Komplek Perumahan untuk Alamat IP',
        isi: 'Network (192.168.10.0) adalah nama komplek, Host (.1–.254) adalah nomor rumah unik tiap siswa (sesuai nomor absen), dan Gateway (.254) adalah pintu gerbang utama untuk keluar ke jaringan lain/internet.',
      },
    ],
    langkahCli: [
      { perintah: 'ip a', fungsi: 'Menampilkan seluruh antarmuka jaringan (NIC) dan alamat IP aktif server.' },
      { perintah: 'mkdir asj', fungsi: 'Membuat direktori kerja baru bernama "asj" untuk menyimpan berkas praktikum.' },
      { perintah: 'ping 192.168.10.254', fungsi: 'Menguji konektivitas jaringan dari server menuju router/gateway lokal.' },
    ],
    troubleshooting: [
      { error: 'Network is unreachable', solusi: 'Pastikan kabel/adapter virtual aktif dan alamat IP gateway berada pada satu segmen jaringan (192.168.10.x).' },
      { error: 'Duplicate IP address', solusi: 'Selalu gunakan Generator IP sesuai nomor absen masing-masing—jangan memakai IP yang sama dengan teman.' },
    ],
    refleksi: [
      'Apa dampak yang terjadi di lab jika dua komputer menggunakan nomor IP yang sama persis?',
      'Komponen perangkat keras mana yang paling cepat penuh jika server dipaksa menjalankan antarmuka grafis berat?',
    ],
  },
  'XI-MODUL-02': {
    kode: 'XI-MODUL-02',
    pemantik:
      'Sebuah server sekolah dengan RAM terbatas harus melayani ratusan siswa yang login bersamaan. Saat dipasang antarmuka grafis (GUI), server cepat melambat dan macet—mengapa berpindah ke mode teks (CLI) langsung membuatnya lega dan stabil?',
    tujuan: [
      'Menjelaskan peran Network Operating System (NOS) dan kernel dalam melayani banyak klien jaringan.',
      'Membandingkan arsitektur OS Desktop (GUI) dan OS Server (CLI) beserta kelebihan masing-masing.',
      'Menganalisis efisiensi pemakaian RAM/CPU dan peran daemon/service di latar belakang.',
      'Mengenali cara kerja shell, arti prompt user biasa ($) vs root (#), dan sistem multi-user.',
    ],
    konsepInti: [
      {
        judul: 'NOS & Kernel',
        isi: 'Network Operating System mengelola perangkat keras sekaligus menyediakan layanan jaringan (DHCP, DNS, Web) bagi banyak klien melalui jembatan utama bernama kernel.',
      },
      {
        judul: 'Arsitektur GUI vs CLI',
        isi: 'GUI menonjolkan visual jendela dan mouse, sedangkan CLI memakai baris perintah teks yang ringan, cepat, dan mudah diotomasi dari jarak jauh.',
      },
      {
        judul: 'Efisiensi Sumber Daya & Daemon',
        isi: 'Tanpa beban grafis, hampir seluruh RAM dan CPU dapat difokuskan untuk layanan latar belakang (daemon) agar server tetap stabil 24/7.',
      },
      {
        judul: 'Shell & Multi-User',
        isi: 'Shell menerjemahkan perintah teks pengguna ke kernel, sementara sistem multi-user memisahkan hak akses antar-akun ($ untuk user biasa, # untuk root).',
      },
    ],
    langkahCli: [
      { perintah: 'uname -a', fungsi: 'Menampilkan informasi kernel dan arsitektur sistem operasi server.' },
      { perintah: 'free -h', fungsi: 'Memeriksa total dan sisa penggunaan RAM dalam format yang mudah dibaca.' },
      { perintah: 'whoami', fungsi: 'Mengetahui nama akun pengguna yang sedang aktif di sesi terminal.' },
      { perintah: 'systemctl status ssh', fungsi: 'Mengecek apakah layanan (daemon) SSH sedang berjalan aktif atau berhenti.' },
    ],
    troubleshooting: [
      { error: 'Permission denied', solusi: 'Perintah membutuhkan hak akses administrator (root). Periksa prompt ($) atau (#) dan gunakan akun berhak akses.' },
      { error: 'Unit ... could not be found', solusi: 'Nama layanan salah ketik atau paket layanan tersebut belum terpasang di server.' },
    ],
    refleksi: [
      'Menurutmu, dalam situasi apa sebuah server tetap membutuhkan tampilan GUI, dan kapan wajib memakai CLI?',
      'Mengapa sistem operasi server memisahkan hak akses antara pengguna biasa ($) dan administrator root (#)?',
    ],
  },
  'XI-MODUL-03': {
    kode: 'XI-MODUL-03',
    pemantik:
      'Saat server mengalami gangguan, kamu harus mencari file pengaturan jaringan dan catatan error di antara ribuan file. Tanpa mengenal struktur direktori standar Linux (FHS), teknisi akan membuang banyak waktu membuka folder satu per satu.',
    tujuan: [
      'Memahami konsep satu direktori puncak (/) dan standar hierarki berkas Linux (FHS).',
      'Membedakan fungsi direktori konfigurasi (/etc) dan direktori data dinamis/log (/var).',
      'Mengenali ruang kerja pengguna (/home) dan lokasi perintah dasar sistem (/bin).',
      'Menggunakan path absolut dan path relatif untuk berpindah serta melihat isi direktori dengan tepat.',
    ],
    konsepInti: [
      {
        judul: 'Struktur Root (/) & FHS',
        isi: 'Linux tidak memakai huruf drive seperti C:\\. Semua file dan perangkat berada di bawah satu direktori puncak / mengikuti aturan Filesystem Hierarchy Standard (FHS).',
      },
      {
        judul: 'Direktori Konfigurasi (/etc) & Log (/var)',
        isi: 'Folder /etc menyimpan aturan konfigurasi layanan server, sementara /var menyimpan berkas yang terus berubah seperti catatan log (/var/log) dan web (/var/www).',
      },
      {
        judul: 'Ruang Kerja (/home) & Perkakas (/bin)',
        isi: 'Folder /home memisahkan berkas kerja tiap pengguna biasa, sedangkan /bin memuat program dasar CLI yang dipakai sehari-hari.',
      },
      {
        judul: 'Path Absolut vs Relatif',
        isi: 'Path absolut selalu dimulai dari tanda /, sedangkan path relatif dihitung dari lokasi direktori aktif saat ini.',
      },
    ],
    langkahCli: [
      { perintah: 'pwd', fungsi: 'Menampilkan lokasi direktori aktif saat ini secara lengkap.' },
      { perintah: 'ls -la', fungsi: 'Menampilkan seluruh isi direktori termasuk file tersembunyi beserta hak aksesnya.' },
      { perintah: 'cd /etc', fungsi: 'Berpindah ke direktori konfigurasi sistem menggunakan path absolut.' },
      { perintah: 'mkdir proyek', fungsi: 'Membuat folder kerja baru di dalam direktori aktif.' },
    ],
    troubleshooting: [
      { error: 'No such file or directory', solusi: 'Periksa ejaan nama folder (Linux membedakan huruf besar/kecil) dan pastikan posisi direktori dengan pwd.' },
      { error: 'Permission denied', solusi: 'Pengguna biasa tidak diizinkan masuk atau mengubah direktori khusus milik administrator (root).' },
    ],
    refleksi: [
      'Mengapa standar FHS sangat membantu teknisi saat harus memperbaiki server Linux yang baru pertama kali ia pegang?',
      'Kapan sebaiknya kamu menuliskan path absolut dan kapan lebih praktis memakai path relatif?',
    ],
  },
  'XI-MODUL-04': {
    kode: 'XI-MODUL-04',
    pemantik:
      'File log server dapat berisi ribuan baris aktivitas per jam. Jika web server tiba-tiba gagal berjalan, bagaimana teknisi menemukan satu baris penyebab error dalam hitungan detik tanpa membaca seluruh file dari atas sampai bawah?',
    tujuan: [
      'Membedakan fungsi perintah pembaca teks: cat, less, head, dan tail.',
      'Menjelaskan cara kerja pipe (|) untuk mengalirkan hasil perintah ke perintah berikutnya.',
      'Menggunakan grep untuk menyaring baris log atau teks sesuai kata kunci tertentu.',
      'Memeriksa status layanan server dan membaca catatan kesalahan pada direktori log.',
    ],
    konsepInti: [
      {
        judul: 'Manipulasi & Pembacaan Berkas Teks',
        isi: 'Gunakan cat untuk file pendek, less untuk membaca bertahap, head untuk bagian awal, dan tail untuk melihat baris terbaru pada log.',
      },
      {
        judul: 'Aliran Pipe (|)',
        isi: 'Pipe meneruskan output perintah pertama langsung menjadi input perintah kedua sehingga proses penyaringan data menjadi sangat cepat.',
      },
      {
        judul: 'Filter Kata Kunci (grep)',
        isi: 'Perintah grep membantu teknisi menyorot baris yang relevan seperti pesan error atau failed dari tumpukan teks yang panjang.',
      },
      {
        judul: 'Status Layanan & Log Server',
        isi: 'Pemeriksaan layanan lewat systemctl dan pelacakan /var/log/ selalu berjalan berpasangan saat mendiagnosis gangguan server.',
      },
    ],
    langkahCli: [
      { perintah: 'tail -n 20 /var/log/syslog', fungsi: 'Menampilkan 20 baris catatan log terbaru dari sistem.' },
      { perintah: 'cat /var/log/syslog | grep -i error', fungsi: 'Mengalirkan isi log lalu menyaring baris yang mengandung kata error.' },
      { perintah: 'systemctl status ssh', fungsi: 'Mengecek apakah layanan SSH berjalan aktif beserta cuplikan log terakhirnya.' },
      { perintah: 'less /etc/passwd', fungsi: 'Membaca daftar akun pengguna per halaman dengan rapi.' },
    ],
    troubleshooting: [
      { error: 'Output kosong saat memakai grep', solusi: 'Periksa ejaan kata kunci dan tambahkan opsi -i agar pencarian tidak peka huruf besar/kecil.' },
      { error: 'Permission denied saat membaca log', solusi: 'Sebagian log keamanan di /var/log/ hanya bisa dibuka oleh administrator (root/sudo).' },
    ],
    refleksi: [
      'Mengapa kombinasi pipe (|) dan grep jauh lebih efisien dibanding membaca file log satu per satu?',
      'Kapan kamu lebih memilih memakai tail dibanding cat saat memeriksa masalah pada server produksi?',
    ],
  },
  'XI-MODUL-05': {
    kode: 'XI-MODUL-05',
    pemantik:
      'Saat server produksi baru dipasang, semua data sistem, log, dan website sering digabung dalam satu partisi besar. Ketika file log membengkak dan memenuhi disk, seluruh server ikut berhenti—bagaimana partisi LVM pada Debian 12 dan Ubuntu Server CLI mencegah hal itu?',
    tujuan: [
      'Membandingkan karakteristik dasar instalasi Debian 12 CLI dan Ubuntu Server CLI.',
      'Merencanakan alokasi resource mesin virtual (vCPU, RAM, Disk, dan adapter jaringan).',
      'Memahami fungsi partisi penting server: /boot, /, /var, /home, dan swap.',
      'Menjelaskan keunggulan LVM (PV, VG, LV) untuk ekspansi penyimpanan tanpa instal ulang OS.',
    ],
    konsepInti: [
      {
        judul: 'Debian 12 CLI vs Ubuntu Server CLI',
        isi: 'Keduanya berasal dari keluarga Debian dan memakai manajer paket APT yang sama. Debian 12 menonjolkan stabilitas murni, sedangkan Ubuntu Server banyak dipakai di cloud dengan dukungan paket dan Netplan yang modern.',
      },
      {
        judul: 'Alokasi Mesin Virtual (VM)',
        isi: 'Sebelum instalasi OS server di VirtualBox atau Proxmox VE, sesuaikan vCPU, RAM, disk, dan mode jaringan agar layanan berjalan lancar tanpa memboroskan resource host.',
      },
      {
        judul: 'Skema Partisi Terpisah',
        isi: 'Memisahkan /var (log, web, database) dari / (sistem inti) memastikan sistem operasi tetap aman meski data layanan suatu saat penuh.',
      },
      {
        judul: 'Fleksibilitas LVM',
        isi: 'LVM mengelompokkan disk fisik (PV) menjadi Volume Group (VG) lalu membaginya ke Logical Volume (LV) yang ukurannya bisa diperluas kapan saja.',
      },
    ],
    langkahCli: [
      { perintah: 'lsblk', fungsi: 'Menampilkan struktur disk, partisi, dan volume LVM yang terpasang pada server.' },
      { perintah: 'df -h', fungsi: 'Memeriksa pemakaian serta sisa kapasitas ruang penyimpanan tiap partisi.' },
      { perintah: 'free -h', fungsi: 'Melihat jumlah RAM dan partisi swap yang aktif digunakan sistem.' },
      { perintah: 'cat /etc/os-release', fungsi: 'Memastikan nama dan versi OS server yang sedang berjalan (Debian 12 atau Ubuntu).' },
    ],
    troubleshooting: [
      { error: 'No space left on device', solusi: 'Periksa partisi mana yang penuh dengan df -h, bersihkan log lama atau perluas LV dari sisa ruang Volume Group.' },
      { error: 'Kernel panic / gagal boot setelah partisi', solusi: 'Pastikan partisi /boot tidak terhapus dan bootloader (GRUB) terpasang pada disk utama server.' },
    ],
    refleksi: [
      'Mengapa partisi /var sebaiknya dipisahkan dari partisi root (/) pada server produksi?',
      'Jika perusahaanmu ingin memilih antara Debian 12 CLI dan Ubuntu Server CLI, mana yang kamu pilih dan apa alasannya?',
    ],
  },
  'XI-MODUL-06': {
    kode: 'XI-MODUL-06',
    pemantik:
      'Bayangkan server sekolah menggunakan IP otomatis dari DHCP. Setiap kali listrik padam dan server menyala ulang, alamat IP-nya ikut berubah sehingga seluruh komputer klien gagal menemukan web dan layanan sekolah—mengapa IP statis dan repositori APT wajib disiapkan sejak awal?',
    tujuan: [
      'Menjelaskan alasan server produksi wajib memakai IP statis dibanding IP dinamis (DHCP).',
      'Mengenali lokasi file konfigurasi IP statis pada Debian 12 (/etc/network/interfaces) dan Ubuntu Server CLI (Netplan).',
      'Memahami fungsi repositori APT serta perbedaan perintah apt update dan apt upgrade.',
      'Menggunakan utilitas diagnostik jaringan dasar (ip, ping, ss) untuk memverifikasi konektivitas server.',
    ],
    konsepInti: [
      {
        judul: 'IP Statis vs IP Dinamis',
        isi: 'IP dinamis praktis untuk perangkat klien, tetapi server harus memiliki alamat tetap (IP statis) beserta Gateway dan DNS agar layanan selalu dapat diakses.',
      },
      {
        judul: 'Konfigurasi Jaringan Debian 12 & Ubuntu CLI',
        isi: 'Debian 12 memakai /etc/network/interfaces, sedangkan Ubuntu Server CLI memakai file YAML di /etc/netplan/. Keduanya mengatur alamat IP, netmask, gateway, dan DNS.',
      },
      {
        judul: 'Repositori APT',
        isi: 'APT mengambil aplikasi server dari alamat repositori di /etc/apt/sources.list. Jalankan apt update untuk menyegarkan daftar paket sebelum melakukan instalasi atau upgrade.',
      },
      {
        judul: 'Diagnostik Konektivitas',
        isi: 'Perintah ip a memeriksa antarmuka & IP aktif, ping menguji jalur ke gateway/internet, dan ss -tlnp menampilkan port layanan yang sedang aktif.',
      },
    ],
    langkahCli: [
      { perintah: 'ip a', fungsi: 'Memeriksa nama antarmuka jaringan (interface) dan alamat IP aktif server.' },
      { perintah: 'ping -c 4 192.168.10.254', fungsi: 'Mengirim 4 paket uji ke gateway untuk memastikan koneksi jaringan lokal terhubung.' },
      { perintah: 'ss -tlnp', fungsi: 'Melihat daftar port TCP layanan server yang sedang aktif mendengarkan koneksi.' },
      { perintah: 'apt update', fungsi: 'Memperbarui indeks katalog paket terbaru dari repositori server Debian/Ubuntu.' },
    ],
    troubleshooting: [
      { error: 'Temporary failure in name resolution', solusi: 'Koneksi ke IP mungkin normal, tetapi alamat DNS server belum terisi atau salah pada konfigurasi jaringan.' },
      { error: 'Unable to locate package', solusi: 'Katalog paket lokal masih kosong atau alamat repositori belum benar; jalankan apt update dan cek /etc/apt/sources.list.' },
    ],
    refleksi: [
      'Apa perbedaan risiko jika sebuah komputer siswa memakai IP DHCP dibanding sebuah server DNS memakai IP DHCP?',
      'Mengapa seorang teknisi sebaiknya menjalankan apt update terlebih dahulu sebelum memasang paket baru?',
    ],
  },
  'XI-MODUL-07': {
    kode: 'XI-MODUL-07',
    pemantik:
      'Satu server sekolah dipakai bersama oleh admin, guru, dan siswa. Jika semua file diberi izin penuh agar "tidak ribet", siapa pun bisa menghapus konfigurasi penting atau membaca data rahasia—bagaimana Linux mengatur akun, grup, dan hak akses agar aman?',
    tujuan: [
      'Memahami fungsi file /etc/passwd dan /etc/shadow dalam pengelolaan akun Linux.',
      'Menjelaskan peran grup kerja dan wewenang sementara menggunakan sudo.',
      'Menerapkan prinsip Least Privilege dengan menghitung nilai izin chmod (rwx ↔ oktal).',
      'Mengubah kepemilikan file/direktori menggunakan perintah chown sesuai kebutuhan divisi.',
    ],
    konsepInti: [
      {
        judul: 'Manajemen Akun & /etc/passwd',
        isi: 'Setiap pengguna memiliki akun terpisah agar aktivitas tercatat jelas. Informasi akun disimpan di /etc/passwd, sedangkan hash kata sandi disimpan aman di /etc/shadow.',
      },
      {
        judul: 'Grup & Hak Akses sudo',
        isi: 'Grup memudahkan pembagian akses untuk satu tim kerja. Hak sudo mengizinkan akun terpercaya menjalankan perintah admin tanpa login langsung sebagai root.',
      },
      {
        judul: 'Least Privilege & chmod',
        isi: 'Berikan izin seminimal mungkin: Read (4), Write (2), Execute (1). Gunakan 755 untuk folder/script, 644 untuk file konfigurasi umum, dan 600 untuk file rahasia.',
      },
      {
        judul: 'Kepemilikan File (chown)',
        isi: 'Perintah chown mengatur siapa pemilik (owner) dan grup yang memegang kendali atas sebuah file atau direktori server.',
      },
    ],
    langkahCli: [
      { perintah: 'sudo useradd -m staf', fungsi: 'Membuat akun pengguna baru bernama "staf" beserta direktori home-nya.' },
      { perintah: 'sudo passwd staf', fungsi: 'Menetapkan atau mengganti kata sandi untuk akun pengguna "staf".' },
      { perintah: 'chmod 600 id_rsa', fungsi: 'Mengunci file kunci privat agar hanya pemiliknya yang dapat membaca dan menulis.' },
      { perintah: 'sudo chown staf:staf laporan.txt', fungsi: 'Mengubah pemilik dan grup file menjadi milik akun "staf".' },
    ],
    troubleshooting: [
      { error: 'Permission denied', solusi: 'Periksa pemilik dan bit izin file dengan ls -l. Pastikan akun memiliki hak r/w/x atau gunakan sudo jika berwenang.' },
      { error: 'Permissions 0644 are too open', solusi: 'Kunci privat SSH terlalu terbuka bagi pengguna lain; perketat izinnya menjadi 600.' },
    ],
    refleksi: [
      'Mengapa memberi izin chmod 777 dianggap sebagai kebiasaan buruk di server produksi?',
      'Bagaimana prinsip Least Privilege melindungi data penting ketika ada satu akun staf yang diretas?',
    ],
  },
  'XI-MODUL-08': {
    kode: 'XI-MODUL-08',
    pemantik:
      'Server sekolah berada di ruang terkunci, jadi admin mengelolanya dari laptop lewat jaringan. Jika masih memakai Telnet, password langsung terbaca oleh penyadap—bagaimana OpenSSH melindungi akses jarak jauh sekaligus menjaga cadangan konfigurasi?',
    tujuan: [
      'Membedakan keamanan komunikasi Telnet (teks polos) dengan OpenSSH (terenkripsi).',
      'Menerapkan hardening dasar OpenSSH pada /etc/ssh/sshd_config (ganti port dan nonaktifkan login root).',
      'Menjelaskan cara kerja autentikasi kunci publik/privat (SSH Key-Based Authentication).',
      'Membuat cadangan direktori konfigurasi penting menggunakan tar/rsync serta snapshot VM.',
    ],
    konsepInti: [
      {
        judul: 'Telnet vs OpenSSH',
        isi: 'Telnet mengirim data dan kata sandi tanpa enkripsi di port 23. OpenSSH mengenkripsi seluruh sesi remote di port 22 sehingga aman dari penyadapan jaringan.',
      },
      {
        judul: 'SSH Hardening Dasar',
        isi: 'Mengganti port default dan menyetel PermitRootLogin no di /etc/ssh/sshd_config menekan risiko serangan bot otomatis (brute-force) pada akun root.',
      },
      {
        judul: 'SSH Key-Based Authentication',
        isi: 'Public key dipasang di server (~/.ssh/authorized_keys), sedangkan private key disimpan rapat di perangkat admin dengan izin chmod 600.',
      },
      {
        judul: 'Snapshot VM & Backup',
        isi: 'Snapshot VM memudahkan rollback cepat sebelum mengubah konfigurasi. Arsip tar atau rsync menyimpan salinan folder /etc sebagai cadangan aman.',
      },
    ],
    langkahCli: [
      { perintah: 'systemctl status ssh', fungsi: 'Memeriksa apakah layanan OpenSSH Server sedang aktif berjalan.' },
      { perintah: 'sudo nano /etc/ssh/sshd_config', fungsi: 'Membuka berkas konfigurasi SSH untuk mengubah port dan PermitRootLogin.' },
      { perintah: 'ssh-keygen -t ed25519', fungsi: 'Membuat pasangan kunci publik dan privat SSH yang modern dan aman.' },
      { perintah: 'tar -czf backup-etc.tar.gz /etc/ssh', fungsi: 'Mengarsipkan dan mengompresi konfigurasi SSH sebagai cadangan.' },
    ],
    troubleshooting: [
      { error: 'Connection refused', solusi: 'Pastikan layanan ssh aktif dan port yang dituju klien sama dengan Port di /etc/ssh/sshd_config.' },
      { error: 'Permission denied (publickey)', solusi: 'Periksa izin folder ~/.ssh (700) dan file authorized_keys (600) di sisi server.' },
    ],
    refleksi: [
      'Mengapa menonaktifkan PermitRootLogin wajib didahului dengan memastikan akun biasa sudah memiliki akses sudo?',
      'Apa perbedaan fungsi antara snapshot VM dan backup konfigurasi menggunakan tar/rsync?',
    ],
  },
  'XI-MODUL-09': {
    kode: 'XI-MODUL-09',
    pemantik:
      'Bayangkan sebuah lab sekolah memiliki 36 komputer dan puluhan HP siswa. Mengatur alamat IP satu per satu secara manual sangat rawan bentrok dan membuang waktu—bagaimana DHCP Server membagikan alamat IP otomatis secara tertib?',
    tujuan: [
      'Menjelaskan urutan siklus paket DORA (Discover, Offer, Request, Acknowledge) pada DHCP.',
      'Merancang rentang pool IP, gateway, DNS, dan default-lease-time pada konfigurasi DHCP.',
      'Menerapkan Static IP Binding berbasis MAC Address untuk perangkat penting seperti printer jaringan.',
      'Memantau daftar sewa IP aktif di dhcpd.leases dan mengidentifikasi bahaya Rogue DHCP Server.',
    ],
    konsepInti: [
      {
        judul: 'Siklus Paket DORA',
        isi: 'Klien meminta IP lewat 4 langkah berurutan: Discover (broadcast), Offer (tawaran IP dari server), Request (pilihan klien), dan Acknowledge (konfirmasi akhir).',
      },
      {
        judul: 'Pool Dinamis & Lease Time',
        isi: 'Range/pool menentukan rentang IP yang tersedia bagi klien, sedangkan default-lease-time menentukan durasi peminjaman sebelum diperbarui.',
      },
      {
        judul: 'Static IP Binding (MAC)',
        isi: 'Mengikat MAC Address perangkat penting ke satu IP tetap (fixed-address) agar alamat printer, AP, atau server tidak berubah saat restart.',
      },
      {
        judul: 'Berkas Leases & Keamanan',
        isi: 'Seluruh sewa IP aktif tercatat di /var/lib/dhcp/dhcpd.leases. Rogue DHCP Server berbahaya karena dapat mengirim gateway atau DNS palsu ke klien.',
      },
    ],
    langkahCli: [
      { perintah: 'cat /etc/dhcp/dhcpd.conf', fungsi: 'Memeriksa konfigurasi subnet, range pool, gateway, dan static binding DHCP.' },
      { perintah: 'systemctl status isc-dhcp-server', fungsi: 'Memastikan layanan ISC DHCP Server aktif berjalan pada UDP port 67.' },
      { perintah: 'cat /var/lib/dhcp/dhcpd.leases', fungsi: 'Melihat daftar alamat IP yang sedang aktif disewa oleh perangkat klien.' },
      { perintah: 'dhclient -v enp0s3', fungsi: 'Menguji permintaan alamat IP dinamis dari sisi klien beserta log siklus DORA.' },
    ],
    troubleshooting: [
      { error: 'No subnet declaration for enp0s3', solusi: 'Pastikan alamat IP antarmuka server berada di segmen jaringan yang sama dengan blok subnet di dhcpd.conf.' },
      { error: 'IP Conflict / Klien dapat gateway salah', solusi: 'Periksa apakah ada perangkat Rogue DHCP lain yang aktif membagikan IP di jaringan lokal.' },
    ],
    refleksi: [
      'Mengapa printer jaringan atau server sebaiknya memakai Static IP Binding dibanding IP pool dinamis biasa?',
      'Apa risiko keamanan yang terjadi jika sebuah Rogue DHCP Server menyala di jaringan sekolah?',
    ],
  },
  'XI-MODUL-10': {
    kode: 'XI-MODUL-10',
    pemantik:
      'Manusia mudah mengingat nama seperti portal.sekolah.local dibanding deretan angka 192.168.10.1. Bagaimana DNS Server menerjemahkan nama domain ke alamat IP (dan sebaliknya) dengan cepat di jaringan lokal?',
    tujuan: [
      'Menjelaskan hierarki DNS mulai dari Root, TLD, hingga Authoritative Name Server.',
      'Membedakan fungsi Forward Lookup Zone (domain ke IP) dan Reverse Lookup Zone (IP ke domain).',
      'Mengidentifikasi fungsi Resource Record SOA, NS, A, PTR, CNAME, dan MX.',
      'Memvalidasi sintaks konfigurasi BIND9 menggunakan named-checkconf dan menguji resolusi dengan dig/nslookup.',
    ],
    konsepInti: [
      {
        judul: 'Hierarki DNS',
        isi: 'DNS tersusun berjenjang dari Root (.), TLD (.com/.id/.local), hingga server otoritatif yang menyimpan data IP asli sebuah domain.',
      },
      {
        judul: 'Forward & Reverse Zone',
        isi: 'Forward Zone memetakan nama domain menjadi alamat IPv4 (record A), sedangkan Reverse Zone memetakan IPv4 kembali menjadi nama domain (record PTR).',
      },
      {
        judul: 'Resource Record Inti',
        isi: 'SOA mencatat informasi utama zona, NS menunjuk server DNS, A dan PTR untuk resolusi dua arah, CNAME untuk alias, serta MX untuk mail server.',
      },
      {
        judul: 'Validasi & Pengujian',
        isi: 'Selalu jalankan named-checkconf dan named-checkzone sebelum restart bind9, lalu uji hasil query dengan nslookup atau dig.',
      },
    ],
    langkahCli: [
      { perintah: 'named-checkconf', fungsi: 'Memeriksa sintaks berkas konfigurasi utama BIND9 dari kesalahan ketik.' },
      { perintah: 'systemctl status bind9', fungsi: 'Memastikan layanan DNS Server BIND9 berjalan normal pada port 53.' },
      { perintah: 'nslookup www.lab.local', fungsi: 'Menguji apakah server DNS berhasil menerjemahkan domain ke IPv4.' },
      { perintah: 'dig -x 192.168.10.1', fungsi: 'Menguji resolusi balik (Reverse Lookup / record PTR) dari IP ke domain.' },
    ],
    troubleshooting: [
      { error: 'NXDOMAIN (Non-Existent Domain)', solusi: 'Periksa kembali ejaan nama record pada file Forward Zone dan pastikan serial SOA sudah dinaikkan.' },
      { error: 'Job for named.service failed', solusi: 'Jalankan named-checkconf untuk melihat baris yang kekurangan tanda titik-koma atau kurung kurawal.' },
    ],
    refleksi: [
      'Mengapa setiap perubahan file zona DNS sebaiknya selalu diperiksa dengan named-checkconf sebelum layanan di-restart?',
      'Apa perbedaan fungsi antara record A, CNAME, dan MX pada sebuah domain perusahaan?',
    ],
  },
  'XI-MODUL-11': {
    kode: 'XI-MODUL-11',
    pemantik:
      'Tim desain memakai Windows dan tim server memakai Linux, keduanya perlu saling bertukar berkas proyek setiap hari tanpa memakai flashdisk. Bagaimana File Server mengatur berbagi berkas lintas OS secara aman?',
    tujuan: [
      'Membandingkan keamanan dan cara kerja FTP (port 21/20), SFTP (SSH port 22), dan Samba/SMB (port 445).',
      'Menjelaskan fungsi chroot jail untuk mengunci direktori pengguna FTP.',
      'Menganalisis pembagian hak akses Read-Only (RO) dan Read-Write (RW) lintas divisi.',
      'Memvalidasi konfigurasi berbagi berkas Samba menggunakan testparm dan smbclient.',
    ],
    konsepInti: [
      {
        judul: 'FTP & chroot jail',
        isi: 'FTP memakai port 21 (perintah) dan 20 (data) dalam teks polos. chroot jail mengurung user agar tidak dapat keluar dari folder home miliknya.',
      },
      {
        judul: 'SFTP Terenkripsi',
        isi: 'SFTP berjalan di atas SSH (port 22) sehingga login dan seluruh data yang ditransfer terenkripsi penuh tanpa perlu membuka port tambahan.',
      },
      {
        judul: 'Samba (SMB Lintas OS)',
        isi: 'Samba memungkinkan folder server Linux dibuka langsung melalui Windows File Explorer lewat protokol SMB (port 445).',
      },
      {
        judul: 'Izin Read-Only & Read-Write',
        isi: 'Pisahkan akun atau grup yang hanya boleh membaca (RO) dengan yang berwenang mengubah dan menghapus berkas (RW).',
      },
    ],
    langkahCli: [
      { perintah: 'testparm -s', fungsi: 'Memeriksa kebenaran sintaks berkas /etc/samba/smb.conf.' },
      { perintah: 'systemctl status smbd', fungsi: 'Memastikan layanan Samba SMB aktif berjalan pada port 445.' },
      { perintah: 'smbclient -L localhost', fungsi: 'Menampilkan daftar folder berbagi yang aktif pada server Samba.' },
      { perintah: 'sftp staf@192.168.10.1', fungsi: 'Membuka sesi transfer berkas terenkripsi menggunakan protokol SFTP.' },
    ],
    troubleshooting: [
      { error: 'Access Denied pada folder Samba', solusi: 'Periksa kecocokan izin Linux (chmod/chown) dengan pengaturan valid users dan read only di smb.conf.' },
      { error: 'Connection refused saat akses SFTP', solusi: 'Pastikan layanan OpenSSH Server aktif dan port 22 tidak diblokir firewall.' },
    ],
    refleksi: [
      'Mengapa SFTP lebih direkomendasikan daripada FTP biasa untuk mentransfer berkas sensitif di jaringan?',
      'Bagaimana penerapan izin Read-Only melindungi dokumen resmi perusahaan dari penghapusan tidak sengaja?',
    ],
  },
  'XI-MODUL-12': {
    kode: 'XI-MODUL-12',
    pemantik:
      'Satu server Debian di sekolah ingin dipakai untuk membuka banyak situs web sekaligus—seperti portal utama dan profil jurusan—dengan koneksi aman bergembok (HTTPS). Bagaimana Virtual Host dan SSL/TLS mewujudkannya?',
    tujuan: [
      'Menjelaskan siklus Request-Response HTTP/HTTPS serta arti kode status 200, 403, 404, dan 500.',
      'Membedakan karakteristik dasar Web Server Apache2 dan Nginx.',
      'Menerapkan konsep Virtual Host agar satu alamat IP dapat melayani beberapa domain lokal.',
      'Menjelaskan fungsi Self-Signed SSL/TLS untuk mengenkripsi komunikasi web di jaringan lab.',
    ],
    konsepInti: [
      { judul: 'HTTP/HTTPS & Kode Status', isi: 'Status 200 berarti sukses, 403 izin ditolak, 404 berkas tidak ditemukan, dan 500 kesalahan internal server.' },
      { judul: 'Apache2 vs Nginx', isi: 'Apache2 fleksibel dengan modul dan .htaccess; Nginx ringan dan hemat RAM untuk trafik tinggi serta reverse proxy.' },
      { judul: 'Virtual Host', isi: 'Mengarahkan beberapa nama domain berbeda di satu IP ke folder DocumentRoot masing-masing.' },
      { judul: 'Self-Signed SSL/TLS', isi: 'Mengenkripsi HTTP (port 80) menjadi HTTPS (port 443) untuk lingkungan pengujian lokal.' },
    ],
    langkahCli: [
      { perintah: 'systemctl status apache2', fungsi: 'Memeriksa status layanan Web Server Apache2 pada port 80/443.' },
      { perintah: 'apache2ctl configtest', fungsi: 'Memvalidasi sintaks konfigurasi Virtual Host sebelum layanan di-reload.' },
      { perintah: 'ss -tuln', fungsi: 'Memastikan port HTTP (80) dan HTTPS (443) sedang terbuka dan mendengarkan.' },
      { perintah: 'curl -I http://localhost', fungsi: 'Melihat header balasan HTTP beserta kode status dari Web Server.' },
    ],
    troubleshooting: [
      { error: '403 Forbidden', solusi: 'Periksa kepemilikan dan izin chmod/chown pada folder /var/www serta direktif Require all granted.' },
      { error: '404 Not Found', solusi: 'Pastikan berkas index.html/index.php benar-benar ada di jalur DocumentRoot yang dikonfigurasi.' },
    ],
    refleksi: [
      'Apa perbedaan penyebab utama antara kode status HTTP 403, 404, dan 500?',
      'Mengapa satu server fisik dapat menjalankan banyak website berbeda domain secara bersamaan?',
    ],
  },
  'XI-MODUL-13': {
    kode: 'XI-MODUL-13',
    pemantik:
      'Situs web statis hanya menampilkan teks tetap, sedangkan portal sekolah butuh menyimpan data siswa, jadwal, dan nilai secara dinamis. Bagaimana MariaDB menyimpan dan mengamankan data tersebut dari akses yang tidak sah?',
    tujuan: [
      'Menjelaskan fungsi pengamanan awal MariaDB menggunakan mysql_secure_installation.',
      'Menerapkan prinsip Least Privilege dengan membuat user khusus database bagi aplikasi web.',
      'Memahami peran port TCP 3306 dan alasan MariaDB default mengikat ke localhost (127.0.0.1).',
      'Mendiagnosis pesan error koneksi basis data seperti Access denied for user.',
    ],
    konsepInti: [
      { judul: 'Pengamanan Awal MariaDB', isi: 'mysql_secure_installation menghapus user anonim, database test, dan mengamankan akun root.' },
      { judul: 'User & Privileges', isi: 'Jangan gunakan root untuk aplikasi web; buat user khusus yang hanya punya izin ke satu database target.' },
      { judul: 'Port 3306 & Localhost', isi: 'MariaDB berjalan di TCP port 3306 dan default hanya menerima koneksi lokal agar tidak terekspos bebas.' },
      { judul: 'Flush Privileges', isi: 'Setiap perubahan izin user perlu dimuat ulang agar langsung berlaku pada sesi koneksi baru.' },
    ],
    langkahCli: [
      { perintah: 'systemctl status mariadb', fungsi: 'Memastikan layanan basis data MariaDB aktif berjalan.' },
      { perintah: 'mysql -u root -e "SHOW DATABASES;"', fungsi: 'Menampilkan daftar seluruh basis data yang tersedia di server.' },
      { perintah: 'ss -tuln', fungsi: 'Memverifikasi port TCP 3306 aktif dan mendengarkan koneksi lokal.' },
    ],
    troubleshooting: [
      { error: 'Access denied for user', solusi: 'Periksa kembali username, password, kecocokan host (localhost), dan hak akses GRANT.' },
      { error: 'Can’t connect to local MySQL server', solusi: 'Pastikan layanan mariadb sudah berjalan menggunakan systemctl.' },
    ],
    refleksi: [
      'Mengapa menghubungkan aplikasi web memakai user root dianggap sangat berbahaya?',
      'Mengapa MariaDB sebaiknya hanya mendengarkan di 127.0.0.1 jika aplikasi web berada di server yang sama?',
    ],
  },
  'XI-MODUL-14': {
    kode: 'XI-MODUL-14',
    pemantik:
      'Setiap guru dan staf sekolah membutuhkan alamat email resmi berdomain lokal agar tidak bercampur dengan akun pribadi. Bagaimana Postfix, Dovecot, DNS MX Record, dan Roundcube bekerja sama mengantar surat digital tersebut?',
    tujuan: [
      'Membedakan peran MUA (Roundcube), MTA (Postfix), dan MDA (Dovecot) dalam ekosistem Mail Server.',
      'Membandingkan fungsi protokol SMTP (25/587), POP3 (110), dan IMAP (143).',
      'Menghubungkan Mail Server dengan konfigurasi MX Record pada DNS Server.',
      'Membaca dan menganalisis log pengiriman email di /var/log/mail.log.',
    ],
    konsepInti: [
      { judul: 'Arsitektur MUA / MTA / MDA', isi: 'MUA untuk menulis/membaca email, MTA (Postfix) untuk mengirim/meneruskan, dan MDA (Dovecot) untuk menyimpan kotak masuk.' },
      { judul: 'SMTP vs POP3 vs IMAP', isi: 'SMTP mengirim pesan; POP3 mengunduh ke perangkat lokal; IMAP menyinkronkan email langsung di server.' },
      { judul: 'MX Record DNS', isi: 'Record MX memberi tahu server lain alamat Mail Server tujuan untuk domain tersebut.' },
      { judul: 'Log Pengiriman', isi: '/var/log/mail.log mencatat status sent (berhasil) maupun bounced (gagal terkirim).' },
    ],
    langkahCli: [
      { perintah: 'systemctl status postfix', fungsi: 'Memeriksa apakah layanan pengirim email Postfix (SMTP) aktif.' },
      { perintah: 'systemctl status dovecot', fungsi: 'Memeriksa apakah layanan penerima/kotak masuk Dovecot (IMAP/POP3) aktif.' },
      { perintah: 'tail -n 5 /var/log/mail.log', fungsi: 'Menampilkan 5 baris terakhir riwayat pengiriman atau error email.' },
    ],
    troubleshooting: [
      { error: 'status=bounced / Relay access denied', solusi: 'Periksa daftar domain mydestination di Postfix serta validitas record MX di DNS BIND9.' },
      { error: 'Login failed di Roundcube', solusi: 'Pastikan layanan dovecot aktif dan akun Linux penerima sudah memiliki direktori Maildir.' },
    ],
    refleksi: [
      'Mengapa protokol IMAP lebih cocok untuk pengguna yang membuka email dari HP sekaligus laptop dibanding POP3?',
      'Apa yang terjadi jika Mail Server sudah aktif tetapi DNS belum memiliki MX Record?',
    ],
  },
  'XII-MODUL-01': {
    kode: 'XII-MODUL-01',
    pemantik:
      'Memasuki Kelas 12, server yang dikelola semakin kompleks (hosting, Proxmox, Docker, VPN). Sebelum menyentuh alat-alat besar tersebut, seberapa tajam refleks CLI Anda untuk menavigasi FHS, menyaring log, dan mengecek port yang macet?',
    tujuan: [
      'Menavigasi struktur direktori FHS (/etc, /var/log, /var/www, /home) dengan cepat menggunakan CLI.',
      'Menyaring informasi penting dari berkas log memakai kombinasi pipe (|), grep, dan tail.',
      'Menerapkan ulang hak akses aman (644 untuk berkas, 755 untuk folder/skrip).',
      'Memverifikasi status daemon dan port jaringan menggunakan systemctl, ip, dan ss.',
    ],
    konsepInti: [
      { judul: 'FHS & Navigasi Cepat', isi: 'Pahami lokasi konfigurasi (/etc), catatan kejadian (/var/log), dan data situs (/var/www).' },
      { judul: 'Filter Log (pipe & grep)', isi: 'Gabungkan perintah dengan tanda pipe (|) agar pencarian baris error pada log ribuan baris selesai dalam sekejap.' },
      { judul: 'Hak Akses Produksi', isi: 'Terapkan 644 untuk file umum/web, 755 untuk folder/skrip, dan hindari chmod 777.' },
      { judul: 'Cek Service & Port', isi: 'Pastikan layanan aktif lewat systemctl dan port benar-benar mendengarkan lewat ss -tuln.' },
    ],
    langkahCli: [
      { perintah: 'ip -br a', fungsi: 'Menampilkan ringkasan alamat IP dan status seluruh antarmuka jaringan.' },
      { perintah: 'ss -tuln', fungsi: 'Melihat daftar port TCP/UDP yang sedang aktif mendengarkan koneksi.' },
      { perintah: 'tail -n 20 /var/log/syslog | grep -i error', fungsi: 'Menyaring pesan error pada 20 baris terakhir log sistem.' },
    ],
    troubleshooting: [
      { error: 'Permission denied saat membaca log', solusi: 'Gunakan hak akses sudo untuk membaca berkas log sistem yang dilindungi.' },
      { error: 'Layanan tidak bisa diakses dari klien', solusi: 'Cek berurutan: ip -br a, systemctl status, lalu ss -tuln.' },
    ],
    refleksi: [
      'Mengapa seorang admin server wajib menguasai CLI dasar meski di Kelas 12 nanti akan memakai Control Panel?',
      'Kombinasi perintah apa yang paling cepat untuk mencari penyebab error di file log yang sangat panjang?',
    ],
  },
  'XII-MODUL-02': {
    kode: 'XII-MODUL-02',
    pemantik:
      'Sebuah agensi web mengelola 30 website UMKM di satu server. Jika semua domain, SSL, email, dan database diketik manual setiap hari, prosesnya rawan salah—bagaimana Control Panel dan Shared Hosting mempermudah pengelolaan multi-tenant?',
    tujuan: [
      'Membandingkan arsitektur, biaya, isolasi, dan akses root pada Shared Hosting, VPS, dan Dedicated Server.',
      'Mengenali contoh Control Panel komersial (cPanel/Plesk) dan open source (aaPanel/ISPConfig/Webmin).',
      'Menjelaskan fungsi disk quota dan batas bandwidth pada lingkungan multi-tenant.',
      'Menilai kapan sebaiknya menggunakan CLI murni dan kapan memakai Control Panel GUI.',
    ],
    konsepInti: [
      { judul: 'Shared vs VPS vs Dedicated', isi: 'Shared berbagi resource tanpa akses root; VPS terisolasi dengan akses root; Dedicated eksklusif 1 server fisik.' },
      { judul: 'Control Panel Hosting', isi: 'Menyediakan pengelolaan domain, file, SSL, DB, dan email lewat antarmuka web terpadu.' },
      { judul: 'Disk Quota & Bandwidth', isi: 'Mencegah satu akun penyewa menghabiskan kapasitas disk atau trafik seluruh server.' },
      { judul: 'CLI vs Panel GUI', isi: 'CLI efisien dan fleksibel untuk troubleshooting; Panel GUI mempercepat manajemen multi-klien.' },
    ],
    langkahCli: [
      { perintah: 'df -h', fungsi: 'Memeriksa sisa ruang penyimpanan pada seluruh partisi server hosting.' },
      { perintah: 'free -h', fungsi: 'Melihat penggunaan RAM dan swap oleh panel serta situs web klien.' },
      { perintah: 'du -sh /var/www/*', fungsi: 'Mengecek ukuran penggunaan disk masing-masing direktori situs.' },
    ],
    troubleshooting: [
      { error: 'Disk quota exceeded', solusi: 'Periksa berkas log atau backup lama di folder akun penyewa dan sesuaikan batas kuota.' },
      { error: 'Panel web lambat / tidak terbuka', solusi: 'Cek sisa RAM (free -h) dan pastikan port panel tidak terblokir firewall.' },
    ],
    refleksi: [
      'Kapan sebuah bisnis sebaiknya berpindah dari Shared Hosting ke VPS atau Dedicated Server?',
      'Apa risiko utama jika admin server hosting tidak memasang disk quota pada lingkungan multi-tenant?',
    ],
  },
  'XII-MODUL-03': {
    kode: 'XII-MODUL-03',
    pemantik:
      'Satu server fisik modern punya 64 GB RAM dan puluhan core CPU—sayang sekali jika hanya dipakai untuk satu layanan. Bagaimana Proxmox VE mengubah satu mesin fisik menjadi banyak server virtual (VPS) yang mandiri dan efisien?',
    tujuan: [
      'Membedakan arsitektur Hypervisor Tipe 1 (Bare-Metal/Proxmox VE) dan Tipe 2 (Hosted/VirtualBox).',
      'Menjelaskan perbedaan Managed VPS dan Unmanaged VPS.',
      'Menganalisis risiko overselling CPU/RAM pada layanan VPS.',
      'Menerapkan konsep Template, Cloning, dan Snapshot VM untuk efisiensi deployment dan rollback.',
    ],
    konsepInti: [
      { judul: 'Hypervisor Tipe 1 vs Tipe 2', isi: 'Tipe 1 berjalan langsung di atas hardware fisik (standar data center); Tipe 2 berjalan di atas OS desktop.' },
      { judul: 'Managed vs Unmanaged VPS', isi: 'Unmanaged memberi kendali root penuh kepada admin; Managed dibantu pemeliharaan OS oleh penyedia.' },
      { judul: 'Overselling & Headroom', isi: 'Hindari alokasi berlebihan yang memicu noisy neighbor; sisakan minimal 20% kapasitas untuk host.' },
      { judul: 'Template, Clone & Snapshot', isi: 'Mempercepat pembuatan VM baru dan menyediakan titik rollback aman sebelum perubahan besar.' },
    ],
    langkahCli: [
      { perintah: 'lscpu', fungsi: 'Melihat jumlah core CPU fisik dan dukungan virtualisasi (VT-x/AMD-V).' },
      { perintah: 'free -h', fungsi: 'Memeriksa total RAM host yang tersedia untuk dibagi ke VM.' },
      { perintah: 'lsblk', fungsi: 'Menampilkan daftar disk fisik dan volume penyimpanan VM.' },
    ],
    troubleshooting: [
      { error: 'KVM virtualization not supported', solusi: 'Aktifkan fitur VT-x (Intel) atau AMD-V (AMD) pada pengaturan BIOS/UEFI server.' },
      { error: 'Performa seluruh VM melambat drastis', solusi: 'Audit alokasi CPU/RAM untuk mendeteksi gejala overselling atau satu VM yang memakan beban I/O.' },
    ],
    refleksi: [
      'Mengapa Hypervisor Tipe 1 (seperti Proxmox VE) lebih dipilih untuk server produksi dibanding Tipe 2 (VirtualBox)?',
      'Mengapa menyisakan ruang cadangan (headroom) RAM/CPU pada server host sangat penting saat mengelola banyak VPS?',
    ],
  },
  'XII-MODUL-04': {
    kode: 'XII-MODUL-04',
    pemantik:
      'Setiap kali membuat layanan web baru memakai VM penuh, satu server langsung kehabisan RAM hanya untuk OS tamu yang berulang-ulang. Bagaimana Docker Container menjalankan banyak aplikasi terisolasi jauh lebih ringan dan cepat?',
    tujuan: [
      'Membandingkan arsitektur Virtual Machine (Guest OS) dan Docker Container (berbagi kernel host).',
      'Membedakan konsep Docker Image, Container, Port Mapping (-p), dan Volume.',
      'Menjalankan dan memantau container aktif melalui perintah CLI Docker.',
      'Menjelaskan pentingnya Volume agar data database tidak hilang saat container dihapus.',
    ],
    konsepInti: [
      { judul: 'VM vs Container', isi: 'VM memvirtualisasi hardware dengan Guest OS penuh; Container berbagi kernel host sehingga jauh lebih hemat RAM dan cepat menyala.' },
      { judul: 'Image & Container', isi: 'Image adalah cetakan read-only aplikasi; Container adalah proses aktif yang berjalan dari Image.' },
      { judul: 'Port Mapping (-p)', isi: 'Menghubungkan port pada server host ke port layanan di dalam container yang terisolasi.' },
      { judul: 'Docker Volume', isi: 'Menyimpan data penting secara persisten di disk host agar tidak hilang saat container dihapus.' },
    ],
    langkahCli: [
      { perintah: 'docker images', fungsi: 'Menampilkan daftar image lokal yang tersimpan di server.' },
      { perintah: 'docker ps', fungsi: 'Melihat container yang sedang berjalan beserta status dan port mapping-nya.' },
      { perintah: 'docker run -d -p 8080:80 nginx', fungsi: 'Menjalankan container Nginx di latar belakang pada port 8080 host.' },
    ],
    troubleshooting: [
      { error: 'port is already allocated', solusi: 'Ubah nomor port sisi host ke port kosong lain atau hentikan layanan yang sedang memakai port tersebut.' },
      { error: 'Data hilang setelah docker rm', solusi: 'Gunakan Docker Volume atau bind-mount untuk direktori data penting seperti database.' },
    ],
    refleksi: [
      'Mengapa Docker Container dapat menyala jauh lebih cepat dibanding sebuah Virtual Machine?',
      'Mengapa aplikasi database di dalam Docker wajib dipasang Volume?',
    ],
  },
  'XII-MODUL-05': {
    kode: 'XII-MODUL-05',
    pemantik:
      'Tim admin sedang bekerja dari rumah (WFH) dan perlu mengakses server database serta dashboard Proxmox sekolah secara aman tanpa membuka port sensitif ke internet publik. Bagaimana WireGuard/OpenVPN menciptakan jalur privat terenkripsi?',
    tujuan: [
      'Menjelaskan mengapa protokol legacy PPTP ditinggalkan dan industri beralih ke WireGuard/OpenVPN.',
      'Memahami mekanisme tunneling, enkapsulasi, serta pasangan kunci Public/Private Key.',
      'Menjelaskan fungsi IP Forwarding dan NAT Masquerading agar klien VPN dapat menjangkau LAN internal.',
      'Membedakan skenario Remote Access VPN dan Site-to-Site VPN.',
    ],
    konsepInti: [
      { judul: 'PPTP vs Modern VPN', isi: 'PPTP memiliki enkripsi lemah; WireGuard dan OpenVPN memakai kriptografi modern yang jauh lebih aman.' },
      { judul: 'Tunneling & Kunci Klien', isi: 'Membungkus paket internal ke dalam terowongan UDP terenkripsi berbasis pasangan Public dan Private Key.' },
      { judul: 'IP Forwarding & NAT', isi: 'Mengizinkan server VPN meneruskan paket klien menuju segmen jaringan lokal di belakangnya.' },
      { judul: 'Remote vs Site-to-Site', isi: 'Remote Access untuk satu perangkat ke LAN; Site-to-Site untuk menghubungkan antar-kantor.' },
    ],
    langkahCli: [
      { perintah: 'wg show', fungsi: 'Memeriksa antarmuka tunnel WireGuard, port, dan status peer yang terhubung.' },
      { perintah: 'sysctl net.ipv4.ip_forward', fungsi: 'Memverifikasi apakah kernel mengizinkan penerusan paket antar-antarmuka.' },
      { perintah: 'traceroute 192.168.10.1', fungsi: 'Melacak jalur hop paket sebelum dan sesudah koneksi VPN aktif.' },
    ],
    troubleshooting: [
      { error: 'Klien terhubung VPN tapi tidak bisa ping LAN', solusi: 'Aktifkan net.ipv4.ip_forward=1 dan periksa aturan NAT Masquerading di server VPN.' },
      { error: 'Handshake tidak terjadi', solusi: 'Pastikan port UDP VPN terbuka di firewall serta pasangan Public/Private Key sudah sesuai.' },
    ],
    refleksi: [
      'Mengapa protokol PPTP tidak lagi layak digunakan untuk kebutuhan jaringan kantor modern?',
      'Apa fungsi mengaktifkan IP Forwarding pada server VPN?',
    ],
  },
  'XII-MODUL-06': {
    kode: 'XII-MODUL-06',
    pemantik:
      'Begitu sebuah server terhubung ke internet publik, dalam hitungan menit ribuan bot otomatis langsung memindai port dan mencoba menebak password SSH. Bagaimana UFW dan Fail2Ban membangun benteng pertahanan berlapis?',
    tujuan: [
      'Menjelaskan tiga pilar keamanan informasi CIA Triad (Confidentiality, Integrity, Availability).',
      'Menerapkan prinsip Default Deny Policy dan Attack Surface Reduction menggunakan UFW.',
      'Memahami alur penyaringan paket Netfilter (INPUT, OUTPUT, FORWARD).',
      'Menggunakan Fail2Ban untuk memblokir otomatis IP penyerang brute-force.',
    ],
    konsepInti: [
      { judul: 'CIA Triad', isi: 'Menjaga kerahasiaan (C), keutuhan (I), dan ketersediaan (A) data serta layanan server.' },
      { judul: 'Default Deny Policy', isi: 'Tutup seluruh port masuk secara default, lalu izinkan hanya port yang benar-benar dibutuhkan.' },
      { judul: 'Netfilter / UFW', isi: 'UFW mempermudah pengelolaan aturan firewall Linux di atas iptables/nftables.' },
      { judul: 'Fail2Ban', isi: 'Memantau log autentikasi dan mem-ban sementara IP yang berulang kali gagal login.' },
    ],
    langkahCli: [
      { perintah: 'sudo ufw status', fungsi: 'Menampilkan status firewall dan daftar port yang diizinkan atau ditolak.' },
      { perintah: 'sudo fail2ban-client status sshd', fungsi: 'Melihat jumlah dan daftar IP yang sedang diblokir pada jail SSH.' },
      { perintah: 'ss -tuln', fungsi: 'Memeriksa port aktif untuk memastikan tidak ada layanan tak terpakai yang terbuka.' },
    ],
    troubleshooting: [
      { error: 'Admin ikut terkunci setelah ufw enable', solusi: 'Selalu tambahkan aturan allow untuk port SSH (beserta port custom-nya) sebelum mengaktifkan UFW.' },
      { error: 'Fail2Ban tidak memblokir IP', solusi: 'Pastikan layanan fail2ban aktif, jail sshd enabled, dan jalur log autentikasi sudah benar.' },
    ],
    refleksi: [
      'Mengapa prinsip Default Deny lebih aman daripada Default Allow pada server publik?',
      'Bagaimana Fail2Ban bekerja sama dengan firewall untuk menghentikan serangan brute-force?',
    ],
  },
  'XII-MODUL-07': {
    kode: 'XII-MODUL-07',
    pemantik:
      'Suatu pagi server sekolah mendadak tidak dapat diakses karena partisi disk penuh dan database ikut rusak. Bagaimana sistem monitoring proaktif, backup otomatis aturan 3-2-1, serta SOP Disaster Recovery mencegah bencana permanen?',
    tujuan: [
      'Membedakan pemantauan reaktif dan proaktif beserta peran protokol SNMP.',
      'Membandingkan strategi Full, Incremental, dan Differential Backup.',
      'Menerapkan aturan backup 3-2-1 serta penjadwalan otomatis menggunakan cron.',
      'Menyusun langkah uji restore dan dokumen SOP Disaster Recovery Plan (DRP).',
    ],
    konsepInti: [
      { judul: 'Monitoring & SNMP', isi: 'Memantau beban CPU, RAM, Disk, dan uptime secara real-time lengkap dengan peringatan ambang batas.' },
      { judul: 'Jenis Backup', isi: 'Full menyalin seluruh data; Incremental hanya perubahan sejak backup terakhir.' },
      { judul: 'Aturan 3-2-1 & Cron', isi: '3 salinan data, 2 media berbeda, 1 di lokasi off-site; dijalankan otomatis via cron.' },
      { judul: 'Uji Restore & DRP', isi: 'Backup wajib diuji restore agar target waktu pemulihan (RTO) terjamin saat darurat.' },
    ],
    langkahCli: [
      { perintah: 'df -h', fungsi: 'Memeriksa sisa kapasitas penyimpanan disk pada setiap partisi server.' },
      { perintah: 'crontab -l', fungsi: 'Melihat jadwal otomasi backup yang sedang aktif pada akun pengguna.' },
      { perintah: 'mysqldump -u root -p db_app > backup.sql', fungsi: 'Mengekspor salinan basis data MariaDB ke dalam berkas SQL untuk dicadangkan.' },
    ],
    troubleshooting: [
      { error: 'Skrip cron tidak berjalan', solusi: 'Gunakan path absolut pada skrip, pastikan izin eksekusi aktif, dan cek log cron.' },
      { error: 'File backup corrupt saat restore', solusi: 'Jadwalkan uji restore berkala di server uji dan cek ukuran serta checksum arsip.' },
    ],
    refleksi: [
      'Mengapa aturan backup 3-2-1 mewajibkan 1 salinan disimpan di lokasi off-site?',
      'Mengapa backup yang belum pernah diuji restore dianggap berisiko?',
    ],
  },
  'XII-MODUL-08': {
    kode: 'XII-MODUL-08',
    pemantik:
      'Situs web produksi mendadak menampilkan Error 502 Bad Gateway padahal server masih menyala. Bagaimana seorang SysAdmin melacak akar masalah lintas layanan secara sistematis melalui bukti log?',
    tujuan: [
      'Mengenali lokasi penyimpanan log sistem di /var/log/ dan penggunaan journalctl.',
      'Menyaring baris log besar secara cepat menggunakan kombinasi grep, awk, dan tail -f.',
      'Menerapkan alur troubleshooting sistematis lintas layanan (DNS, Firewall, Web, Database).',
      'Menyusun catatan Root Cause dan Changelog 1 halaman setelah perbaikan selesai.',
    ],
    konsepInti: [
      { judul: 'Lokasi Log & journalctl', isi: 'Log layanan tersimpan di /var/log/ atau dikelola terstruktur oleh systemd journalctl.' },
      { judul: 'Filter Log Cepat', isi: 'Kombinasi tail -f, grep, dan awk menyaring ribuan baris menjadi bukti akurat dalam hitungan detik.' },
      { judul: 'Diagnosis Lintas Lapis', isi: 'Telusuri berurutan dari jaringan/DNS → firewall → layanan web → database.' },
      { judul: 'Root Cause & Changelog', isi: 'Dokumentasikan penyebab utama dan perbaikan agar masalah tidak terulang.' },
    ],
    langkahCli: [
      { perintah: 'tail -f /var/log/nginx/error.log', fungsi: 'Memantau pesan kesalahan server web secara real-time.' },
      { perintah: 'journalctl -u ssh -n 30', fungsi: 'Menampilkan 30 baris log terbaru khusus layanan SSH.' },
      { perintah: 'grep -i "failed" /var/log/auth.log', fungsi: 'Menyaring percobaan autentikasi gagal di log keamanan.' },
    ],
    troubleshooting: [
      { error: 'File log terlalu besar dan lambat dibuka', solusi: 'Gunakan tail, grep, atau journalctl dengan batas waktu daripada membuka seluruh file di editor.' },
      { error: 'Masalah kembali muncul setelah reboot', solusi: 'Pastikan layanan di-enable di systemd dan perubahan konfigurasi sudah disimpan permanen.' },
    ],
    refleksi: [
      'Mengapa menebak masalah dengan me-restart server berulang kali tidak disarankan?',
      'Informasi apa saja yang wajib dicatat dalam dokumen Changelog setelah insiden selesai?',
    ],
  },
  'XII-MODUL-09': {
    kode: 'XII-MODUL-09',
    pemantik:
      'Sebuah UMKM lokal membutuhkan infrastruktur Mini Cloud yang hemat biaya, aman dari serangan bot, mudah dipantau, dan memiliki cadangan data otomatis. Bagaimana Anda merangkai seluruh kompetensi ASJ menjadi satu solusi siap produksi?',
    tujuan: [
      'Menganalisis kebutuhan klien (RFP) dan merancang diagram topologi beserta IP Plan.',
      'Mengintegrasikan web dan database di dalam Docker Container di balik Nginx Reverse Proxy HTTPS.',
      'Mengamankan akses administrasi server memakai WireGuard VPN, UFW Default Deny, dan Fail2Ban.',
      'Membuktikan monitoring aktif, uji restore backup 3-2-1, serta menyerahkan dokumentasi 1 halaman.',
    ],
    konsepInti: [
      { judul: 'RFP & Desain Topologi', isi: 'Merencanakan alokasi sumber daya, IP Addressing Plan, dan daftar port sebelum implementasi.' },
      { judul: 'Docker & Reverse Proxy', isi: 'Mengisolasi aplikasi web + DB di container dengan Volume persisten di belakang Nginx HTTPS.' },
      { judul: 'Hardening Berlapis', isi: 'Membatasi akses admin hanya lewat VPN WireGuard serta menutup port tak terpakai via UFW + Fail2Ban.' },
      { judul: 'Handover Industri', isi: 'Menyerahkan bukti grafik monitoring, hasil uji restore, dan dokumentasi topologi 1 halaman.' },
    ],
    langkahCli: [
      { perintah: 'docker ps', fungsi: 'Memverifikasi seluruh container aplikasi dan database berstatus running.' },
      { perintah: 'sudo ufw status', fungsi: 'Memastikan hanya port publik yang diperlukan saja yang dibuka.' },
      { perintah: 'wg show', fungsi: 'Membuktikan jalur administrasi VPN WireGuard aktif dan terhubung.' },
    ],
    troubleshooting: [
      { error: 'Reverse proxy menampilkan 502 Bad Gateway', solusi: 'Pastikan container target berjalan dan port internal pada konfigurasi proxy sudah sesuai.' },
      { error: 'Admin tidak bisa SSH lewat VPN', solusi: 'Periksa aturan UFW untuk interface VPN dan pastikan peer WireGuard sudah handshake.' },
    ],
    refleksi: [
      'Bagian mana dari arsitektur Mini Cloud yang menurutmu paling krusial untuk keamanan data klien?',
      'Jika klien meminta kapasitas server ditingkatkan dua kali lipat, langkah apa yang kamu lakukan?',
    ],
  },
};
