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
};
