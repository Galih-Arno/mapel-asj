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
};
