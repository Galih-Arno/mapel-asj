import React, { useState } from 'react';

export const PemantikDbAnim: React.FC = () => {
  const [safeMode, setSafeMode] = useState<boolean>(true);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSafeMode(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              safeMode
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            User Khusus (Least Privilege)
          </button>
          <button
            type="button"
            onClick={() => setSafeMode(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !safeMode
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            User root (Berisiko)
          </button>
        </div>

        <span
          className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
            safeMode
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
          }`}
        >
          {safeMode ? 'AMAN (TERISOLASI)' : 'BAHAYA (AKSES PENUH)'}
        </span>
      </div>

      <svg viewBox="0 0 420 106" className="w-full h-28 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="10" y="28" width="94" height="50" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="57" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Browser</text>
        <text x="57" y="64" textAnchor="middle" fill="#94a3b8" fontSize="8">HTTP/HTTPS</text>

        <line x1="104" y1="53" x2="152" y2="53" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />

        <rect x="152" y="28" width="104" height="50" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
        <text x="204" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Web App</text>
        <text x="204" y="64" textAnchor="middle" fill={safeMode ? '#6ee7b7' : '#fda4af'} fontSize="8" fontFamily="monospace">
          {safeMode ? "user: 'webuser'" : "user: 'root'"}
        </text>

        <line x1="256" y1="53" x2="306" y2="53" stroke={safeMode ? '#34d399' : '#f43f5e'} strokeWidth="2.5" strokeDasharray="5 3" />
        <text x="281" y="42" textAnchor="middle" fill="#fcd34d" fontSize="7.5" fontFamily="monospace">:3306</text>

        <rect x="306" y="20" width="104" height="66" rx="8" fill="#0f172a" stroke={safeMode ? '#34d399' : '#f43f5e'} strokeWidth="2" />
        <text x="358" y="42" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">MariaDB</text>
        <text x="358" y="56" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">db_sekolah</text>
        <text x="358" y="72" textAnchor="middle" fill={safeMode ? '#34d399' : '#fda4af'} fontSize="7.5" fontFamily="monospace">
          {safeMode ? 'Hanya 1 DB' : 'SEMUA DB TERBUKA!'}
        </text>
      </svg>

      <p className={`text-[11px] leading-relaxed ${safeMode ? 'text-emerald-300' : 'text-rose-300 font-semibold'}`}>
        {safeMode
          ? 'Aplikasi web hanya memakai user khusus (webuser) dengan hak akses terbatas ke db_sekolah saja. Jika aplikasi diretas, database lain tetap aman.'
          : 'Memakai user root pada aplikasi web sangat berbahaya: satu celah SQL Injection dapat menghapus seluruh database di server.'}
      </p>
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
    id: 'secure',
    label: '1. Pengamanan Awal MariaDB',
    dijelaskan: 'Setelah MariaDB terpasang, jalankan mysql_secure_installation untuk menghapus akun anonim, menghapus database test, melarang login root jarak jauh, dan menyetel password root yang kuat.',
    dianalogikan: 'Seperti mengganti gembok bawaan pabrik dan menutup pintu belakang sebelum toko resmi dibuka untuk pelanggan.',
    detailInteraksi: 'Langkah ini wajib dilakukan sebelum membuat database produksi.',
    aksiLabel: 'Bandingkan (Default ↔ Hardened)',
    kiriA: 'Instalasi Baru',
    kiriB: 'Secure Install',
    kananA: 'Akun Anonim Ada',
    kananB: 'Aman Terkunci',
  },
  {
    id: 'priv',
    label: '2. User & Privileges',
    dijelaskan: 'Perintah CREATE USER dan GRANT mengatur siapa yang boleh mengakses suatu database beserta izinnya (SELECT, INSERT, UPDATE, DELETE). Akhiri dengan FLUSH PRIVILEGES agar izin segera aktif.',
    dianalogikan: 'Seperti memberi kartu akses staf gudang yang hanya bisa membuka lemari barang divisi miliknya sendiri.',
    detailInteraksi: 'Hindari memberikan GRANT ALL PRIVILEGES ON *.* kepada user aplikasi biasa.',
    aksiLabel: 'Bandingkan (User Khusus ↔ root)',
    kiriA: 'webuser@localhost',
    kiriB: 'root@%',
    kananA: '1 Database Saja',
    kananB: 'Bahaya Global',
  },
  {
    id: 'port',
    label: '3. Port 3306 & Koneksi Web',
    dijelaskan: 'MariaDB mendengarkan koneksi di TCP port 3306. Secara default hanya menerima koneksi dari localhost (127.0.0.1) agar database tidak langsung terekspos ke internet publik.',
    dianalogikan: 'Seperti dapur restoran yang hanya melayani pesanan dari pelayan di dalam gedung, bukan langsung dari orang lewat di jalan raya.',
    detailInteraksi: 'Aplikasi web PHP/Python/Node di server yang sama cukup terhubung lewat 127.0.0.1:3306.',
    aksiLabel: 'Bandingkan (Localhost ↔ Publik)',
    kiriA: '127.0.0.1:3306',
    kiriB: '0.0.0.0:3306',
    kananA: 'Khusus Internal',
    kananB: 'Perlu Firewall',
  },
  {
    id: 'trouble',
    label: '4. Audit Access Denied',
    dijelaskan: 'Pesan error "Access denied for user" muncul ketika username/password salah, host tidak cocok (misal localhost vs IP tertentu), atau user belum diberi izin GRANT ke database tujuan.',
    dianalogikan: 'Seperti kartu akses karyawan yang ditolak mesin karena salah PIN atau belum didaftarkan untuk membuka ruangan tersebut.',
    detailInteraksi: 'Periksa kembali daftar user, nama database, dan pastikan layanan mariadb berstatus active.',
    aksiLabel: 'Ubah Fokus (Status ↔ Hak Akses)',
    kiriA: 'mariadb.service',
    kiriB: 'SHOW GRANTS',
    kananA: 'Port 3306 Aktif',
    kananB: 'Cek Izin User',
  },
];

export const KonsepIntiModul13: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('secure');
  const [toggled, setToggled] = useState<boolean>(false);
  const active = ASPEK_LIST.find((a) => a.id === activeId) ?? ASPEK_LIST[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ASPEK_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => { setActiveId(item.id); setToggled(false); }}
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
              <rect x="14" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#34d399' : '#38bdf8'} strokeWidth="2" />
              <text x="58" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">
                {toggled ? active.kiriB : active.kiriA}
              </text>
              <line x1="102" y1="45" x2="158" y2="45" stroke={toggled ? '#34d399' : '#64748b'} strokeWidth="2" strokeDasharray="5 4" />
              <rect x="158" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#a78bfa' : '#475569'} strokeWidth="2" />
              <text x="202" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">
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
