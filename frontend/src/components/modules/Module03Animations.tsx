import React, { useState } from 'react';

export const PemantikFhsAnim: React.FC = () => {
  const [selected, setSelected] = useState<'etc' | 'var' | 'home' | 'bin'>('etc');

  const dirs = {
    etc: {
      path: '/etc',
      ruang: 'Lemari SOP & Aturan',
      isi: 'interfaces, sshd_config, passwd',
      waktu: '1 detik ketemu',
      color: '#fbbf24',
      textClass: 'text-amber-300',
    },
    var: {
      path: '/var/log',
      ruang: 'Buku Tamu & CCTV',
      isi: 'syslog, auth.log, nginx/',
      waktu: '1 detik ketemu',
      color: '#e879f9',
      textClass: 'text-fuchsia-300',
    },
    home: {
      path: '/home',
      ruang: 'Meja / Loker Karyawan',
      isi: 'siswa/, dokumen/, tugas/',
      waktu: '1 detik ketemu',
      color: '#34d399',
      textClass: 'text-emerald-300',
    },
    bin: {
      path: '/bin',
      ruang: 'Kotak Perkakas Dasar',
      isi: 'ls, cp, mv, cat, mkdir',
      waktu: '1 detik ketemu',
      color: '#38bdf8',
      textClass: 'text-sky-300',
    },
  };

  const active = dirs[selected];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-200">
          Pilih Lemari (Direktori FHS) untuk Mencari Berkas Server:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['etc', 'var', 'home', 'bin'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`px-3 py-1 rounded-md text-xs font-mono font-bold border transition ${
                selected === key
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {dirs[key].path}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 280 120" className="w-full h-28 rounded-lg bg-slate-900/80 border border-slate-800">
          <rect x="115" y="10" width="50" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="140" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">/</text>

          {[
            { key: 'etc', x: 35, label: '/etc' },
            { key: 'var', x: 105, label: '/var' },
            { key: 'home', x: 175, label: '/home' },
            { key: 'bin', x: 245, label: '/bin' },
          ].map((node) => {
            const isSel = selected === node.key;
            return (
              <g key={node.key}>
                <line
                  x1="140"
                  y1="34"
                  x2={node.x}
                  y2="72"
                  stroke={isSel ? active.color : '#334155'}
                  strokeWidth={isSel ? '2.5' : '1.5'}
                />
                <rect
                  x={node.x - 28}
                  y="72"
                  width="56"
                  height="28"
                  rx="6"
                  fill={isSel ? '#1e293b' : '#0f172a'}
                  stroke={isSel ? active.color : '#475569'}
                  strokeWidth={isSel ? '2' : '1'}
                />
                <text
                  x={node.x}
                  y="90"
                  textAnchor="middle"
                  fill={isSel ? '#ffffff' : '#94a3b8'}
                  fontSize="10"
                  fontWeight="bold"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="space-y-1.5 text-xs">
          <div className={`text-sm font-mono font-bold ${active.textClass}`}>
            {active.path} — {active.ruang}
          </div>
          <p className="text-slate-300">
            Contoh isi: <span className="font-mono text-slate-100">{active.isi}</span>
          </p>
          <p className="text-emerald-300 font-semibold">
            Hasil pencarian teknisi: {active.waktu}
          </p>
        </div>
      </div>
    </div>
  );
};

interface AspekItem {
  id: string;
  label: string;
  dijelaskan: string;
  dianalogikan: string;
  detailInteraksi: string;
  aksiLabel: string;
  kiriA: string;
  kiriB: string;
  kananA: string;
  kananB: string;
}

const ASPEK_LIST: AspekItem[] = [
  {
    id: 'root',
    label: '1. Root (/) & FHS',
    dijelaskan: 'Di Linux tidak ada drive C:\\ atau D:\\. Seluruh berkas, perangkat, dan folder berakar dari satu direktori puncak yaitu / (root) sesuai standar FHS.',
    dianalogikan: 'Seperti satu gedung kantor besar dengan satu lobi utama (/), tempat semua ruangan berada di bawah satu atap.',
    detailInteraksi: 'Setiap direktori punya peran tetap di hampir semua distro Linux server.',
    aksiLabel: 'Ubah Tampilan (Windows vs Linux)',
    kiriA: 'C:\\Windows',
    kiriB: '/ (Root)',
    kananA: 'D:\\Data',
    kananB: '/home & /var',
  },
  {
    id: 'etc-var',
    label: '2. /etc & /var',
    dijelaskan: 'Direktori /etc menyimpan file konfigurasi layanan server, sedangkan /var menyimpan data yang terus berubah seperti catatan log (/var/log) dan situs web (/var/www).',
    dianalogikan: '/etc adalah buku aturan/SOP perusahaan yang jarang diubah, sedangkan /var adalah buku tamu & rekaman CCTV yang terus terisi setiap menit.',
    detailInteraksi: 'Saat terjadi gangguan layanan, teknisi biasanya memeriksa /etc lalu mengecek /var/log.',
    aksiLabel: 'Sorot Konfigurasi vs Log',
    kiriA: '/etc/ssh',
    kiriB: '/var/log',
    kananA: 'Aturan',
    kananB: 'Aktivitas',
  },
  {
    id: 'home-bin',
    label: '3. /home & /bin',
    dijelaskan: 'Folder /home adalah ruang kerja pribadi setiap pengguna biasa, sementara /bin berisi perintah dasar sistem yang bisa dijalankan untuk navigasi dan pengelolaan berkas.',
    dianalogikan: '/home seperti loker pribadi tiap karyawan, dan /bin seperti rak perkakas kerja bersama yang siap dipakai.',
    detailInteraksi: 'Simbol ~ pada terminal selalu merujuk ke direktori home pengguna aktif.',
    aksiLabel: 'Ganti Fokus (/home ↔ /bin)',
    kiriA: '/home/siswa',
    kiriB: '/bin',
    kananA: 'Berkas Kerja',
    kananB: 'Perkakas CLI',
  },
  {
    id: 'path',
    label: '4. Absolut vs Relatif',
    dijelaskan: 'Path absolut selalu dimulai dari / (contoh: /etc/ssh), sedangkan path relatif dihitung dari posisi folder saat ini (contoh: cd .. untuk naik satu tingkat).',
    dianalogikan: 'Path absolut seperti alamat lengkap dari nama negara sampai nomor rumah, sedangkan path relatif seperti bilang "belok ke ruangan sebelah".',
    detailInteraksi: 'Perintah pwd membantu memastikan posisi direktori kita saat memakai path relatif.',
    aksiLabel: 'Bandingkan Absolut ↔ Relatif',
    kiriA: '/etc/ssh',
    kiriB: './dokumen',
    kananA: 'Dari /',
    kananB: 'Dari Posisi Kini',
  },
];

export const KonsepIntiModul03: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('root');
  const [toggled, setToggled] = useState<boolean>(false);

  const active = ASPEK_LIST.find((a) => a.id === activeId) ?? ASPEK_LIST[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ASPEK_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveId(item.id);
              setToggled(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              activeId === item.id
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <div className="space-y-3 text-xs">
          <div>
            <div className="font-bold text-cyan-300 mb-1">Dijelaskan</div>
            <p className="text-slate-200 leading-relaxed">{active.dijelaskan}</p>
          </div>
          <div>
            <div className="font-bold text-amber-300 mb-1">Dianalogikan</div>
            <p className="text-slate-300 leading-relaxed">{active.dianalogikan}</p>
          </div>
        </div>

        <div className="space-y-3 text-xs flex flex-col justify-between">
          <div>
            <div className="font-bold text-emerald-300 mb-2">Digambarkan &amp; Dianimasikan</div>
            <svg viewBox="0 0 260 90" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
              <rect
                x="14"
                y="24"
                width="82"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#34d399' : '#38bdf8'}
                strokeWidth="2"
              />
              <text x="55" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {toggled ? active.kiriB : active.kiriA}
              </text>

              <line
                x1="96"
                y1="45"
                x2="164"
                y2="45"
                stroke={toggled ? '#34d399' : '#64748b'}
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              <rect
                x="164"
                y="24"
                width="82"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#a78bfa' : '#475569'}
                strokeWidth="2"
              />
              <text x="205" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {toggled ? active.kananB : active.kananA}
              </text>
            </svg>
            <p className="text-slate-400 mt-2">{active.detailInteraksi}</p>
          </div>

          <button
            type="button"
            onClick={() => setToggled((prev) => !prev)}
            className="self-start px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold hover:bg-cyan-500/30 transition"
          >
            {active.aksiLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
