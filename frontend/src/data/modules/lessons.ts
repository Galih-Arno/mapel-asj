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
      'Mengapa server Google atau server sekolah tidak memakai Windows 11 dengan wallpaper bagus dan mouse, melainkan layar hitam penuh teks (CLI)?',
    tujuan: [
      'Membedakan fungsi CPU, RAM, Storage, dan NIC pada komputer server.',
      'Menjelaskan alasan efisiensi OS Server berbasis CLI dibanding OS Desktop (GUI).',
      'Memetakan alamat IP lokal unik berdasarkan nomor absen agar tidak bentrok di lab.',
    ],
    konsepInti: [
      {
        judul: 'Desktop (GUI) vs Server (CLI)',
        isi: 'OS Desktop mengutamakan kenyamanan visual (boros RAM/CPU untuk grafis). OS Server memakai CLI agar hampir 100% RAM dan CPU fokus melayani ribuan koneksi pengguna secara stabil 24/7.',
      },
      {
        judul: 'Analogi Alamat IP Lokal',
        isi: 'Network (192.168.10.0) ibarat nama kompleks perumahan, Host (.1 s.d. .254) adalah nomor rumah unik tiap siswa, dan Gateway (.254) adalah pintu gerbang keluar ke jaringan lain.',
      },
    ],
    langkahCli: [
      { perintah: 'ip a', fungsi: 'Menampilkan seluruh antarmuka jaringan (NIC) dan alamat IP aktif server.' },
      { perintah: 'mkdir asj', fungsi: 'Membuat direktori kerja baru bernama "asj" untuk menyimpan file praktikum.' },
      { perintah: 'ping 192.168.10.254', fungsi: 'Menguji apakah server sudah terhubung ke router/gateway lokal.' },
    ],
    troubleshooting: [
      { error: 'Network is unreachable', solusi: 'Pastikan kabel/adapter virtual aktif dan IP gateway sudah satu segmen (192.168.10.x).' },
      { error: 'Duplicate IP address', solusi: 'Gunakan Generator IP sesuai nomor absen sendiri—jangan menyamakan IP dengan teman.' },
    ],
    refleksi: [
      'Apa yang terjadi jika dua komputer di lab memakai nomor IP yang sama persis?',
      'Komponen hardware apa yang paling cepat habis jika server menjalankan antarmuka grafis berat?',
    ],
  },
  'ATP-02': {
    kode: 'ATP-02',
    pemantik:
      'Di Windows ada drive C:, D:, dan E:. Di Linux tidak ada huruf drive—lalu di mana semua file sistem, konfigurasi layanan, dan log kesalahan disimpan?',
    tujuan: [
      'Memahami struktur Filesystem Hierarchy Standard (FHS): /, /etc, /var, dan /home.',
      'Menguasai navigasi direktori, pencarian log dengan grep & pipe (|), serta cek status layanan.',
      'Membaca pesan log sistem untuk mendeteksi error lebih cepat.',
    ],
    konsepInti: [
      {
        judul: 'Pohon Direktori Tunggal (FHS)',
        isi: 'Semua file Linux berakar dari "/". Folder "/etc" menyimpan konfigurasi layanan, "/var/log" menyimpan catatan error & aktivitas, sedangkan "/home" adalah ruang kerja tiap pengguna.',
      },
      {
        judul: 'Kekuatan Pipe (|) & Filter Log',
        isi: 'Daripada membaca ribuan baris log manual, perintah pipe (|) mengalirkan output ke grep untuk langsung menyaring baris yang mengandung kata "error" atau "failed".',
      },
    ],
    langkahCli: [
      { perintah: 'ls -la /etc', fungsi: 'Melihat daftar file dan folder konfigurasi lengkap beserta hak aksesnya.' },
      { perintah: 'cat /var/log/syslog | grep error', fungsi: 'Membaca log sistem lalu menyaring hanya baris yang bermasalah.' },
      { perintah: 'systemctl status ssh', fungsi: 'Memeriksa apakah layanan remote SSH sedang aktif (running) atau mati.' },
    ],
    troubleshooting: [
      { error: 'No such file or directory', solusi: 'Cek ulang ejaan huruf besar/kecil (Linux bersifat case-sensitive) dan posisi direktori dengan pwd.' },
      { error: 'Permission denied', solusi: 'File konfigurasi sistem di /etc membutuhkan hak akses administrator (sudo).' },
    ],
    refleksi: [
      'Mengapa file konfigurasi dan file log dipisahkan di /etc dan /var/log?',
      'Perintah apa yang paling menghemat waktumu saat mencari satu baris error di log panjang?',
    ],
  },
};
