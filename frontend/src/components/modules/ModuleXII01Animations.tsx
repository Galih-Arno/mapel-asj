import React, { useState } from 'react';

const CLI_STAGES = [
  { label: '1. Navigasi FHS', cmd: 'cd /var/log && ls -lh', desc: 'Masuk langsung ke pusat log server (/var/log) dan periksa ukuran berkas secara cepat.' },
  { label: '2. Filter Log', cmd: 'tail -n 20 syslog | grep -i error', desc: 'Saring 20 baris terakhir log menggunakan pipe (|) dan grep untuk menemukan baris error.' },
  { label: '3. Cek Service', cmd: 'systemctl status nginx', desc: 'Pastikan layanan web berstatus active (running) atau identifikasi pesan gagal startup.' },
  { label: '4. Cek Port & IP', cmd: 'ss -tuln && ip -br a', desc: 'Verifikasi antarmuka IP aktif dan port layanan (22/80/443) benar-benar mendengarkan.' },
];

export const PemantikCliRefreshAnim: React.FC = () => {
  const [idx, setIdx] = useState<number>(0);
  const cur = CLI_STAGES[idx];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {CLI_STAGES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border transition ${
              idx === i
                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                : i < idx
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 420 96" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
        {[
          { x: 10, t: 'FHS', s: '/etc /var', i: 0 },
          { x: 112, t: 'Filter', s: 'grep | tail', i: 1 },
          { x: 214, t: 'Service', s: 'systemctl', i: 2 },
          { x: 316, t: 'Network', s: 'ip / ss', i: 3 },
        ].map((n, i) => (
          <g key={n.t}>
            <rect
              x={n.x}
              y="22"
              width="94"
              height="52"
              rx="8"
              fill="#0f172a"
              stroke={idx === n.i ? '#e879f9' : i < idx ? '#34d399' : '#475569'}
              strokeWidth={idx === n.i ? '2.5' : '1.5'}
            />
            <text x={n.x + 47} y="45" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">{n.t}</text>
            <text x={n.x + 47} y="61" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">{n.s}</text>
            {i < 3 && <line x1={n.x + 94} y1="48" x2={n.x + 102} y2="48" stroke={i < idx ? '#34d399' : '#64748b'} strokeWidth="2" />}
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="space-y-1 max-w-xl">
          <p className="text-slate-200 leading-relaxed">
            <span className="font-bold text-fuchsia-300">{cur.label}:</span> {cur.desc}
          </p>
          <p className="font-mono text-[11px] text-emerald-300">$ {cur.cmd}</p>
        </div>
        <button
          type="button"
          onClick={() => setIdx((p) => (p + 1) % CLI_STAGES.length)}
          className="px-3 py-1.5 rounded-lg bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-200 font-bold hover:bg-fuchsia-500/30 transition shrink-0"
        >
          {idx < 3 ? 'Langkah Berikutnya →' : 'Ulangi Alur'}
        </button>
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
    id: 'fhs',
    label: '1. FHS & Navigasi Cepat',
    dijelaskan: 'Sebelum mengelola server hosting & Proxmox, admin harus hafal lokasi utama FHS: /etc (konfigurasi), /var/log (log layanan), /var/www (berkas web), dan /home (data user).',
    dianalogikan: 'Seperti peta ruangan bengkel: kunci ada di laci alat (/etc), buku catatan rusak di meja log (/var/log), dan hasil proyek di etalase (/var/www).',
    detailInteraksi: 'Gunakan path absolut (diawali /) saat menulis skrip atau menjalankan perintah antar-direktori.',
    aksiLabel: 'Tukar Fokus (/etc ↔ /var/log)',
    kiriA: '/etc/*',
    kiriB: '/var/log/*',
    kananA: 'File Konfigurasi',
    kananB: 'Catatan Kejadian',
  },
  {
    id: 'text',
    label: '2. Manipulasi Teks & Pipe',
    dijelaskan: 'Operator pipe (|) menghubungkan output satu perintah ke perintah lain. Kombinasi grep (pencarian pola), awk (ambil kolom), dan tail -f (pantau live) mempercepat audit server.',
    dianalogikan: 'Seperti menyaring pasir memakai ayakan bertingkat agar butiran emas (baris error) langsung terlihat tanpa membaca ribuan baris normal.',
    detailInteraksi: 'Tekan Ctrl+C untuk menghentikan pemantauan langsung tail -f.',
    aksiLabel: 'Bandingkan (grep ↔ tail -f)',
    kiriA: 'grep "error"',
    kiriB: 'tail -f log',
    kananA: 'Saring Pola',
    kananB: 'Pantau Live',
  },
  {
    id: 'perm',
    label: '3. Hak Akses (chmod/chown)',
    dijelaskan: 'Di server produksi hosting, kesalahan izin (chmod 777 atau salah owner) menjadi sumber utama error 403 Forbidden maupun celah keamanan.',
    dianalogikan: 'Seperti kunci lemari arsip: staf umum cukup membaca (4), pemilik bisa mengedit (6), dan skrip/folder butuh izin masuk (7/5).',
    detailInteraksi: 'Standar aman folder web: 755 dan file web: 644.',
    aksiLabel: 'Bandingkan (644 ↔ 755)',
    kiriA: 'chmod 644',
    kiriB: 'chmod 755',
    kananA: 'File Konfig/Web',
    kananB: 'Folder / Skrip',
  },
  {
    id: 'net',
    label: '4. systemctl & Jaringan',
    dijelaskan: 'Perintah systemctl mengelola daemon (start/stop/restart/status). Utilitas ip, ss -tuln, dan ping memastikan jalur jaringan dan port layanan aktif sebelum menyalahkan aplikasi.',
    dianalogikan: 'Seperti memeriksa sekring listrik (systemctl) dan colokan kabel (ip/ss) sebelum membongkar televisi.',
    detailInteraksi: 'Periksa ss -tuln untuk memastikan layanan benar-benar mendengar di port yang benar.',
    aksiLabel: 'Bandingkan (systemctl ↔ ss -tuln)',
    kiriA: 'systemctl',
    kiriB: 'ss -tuln',
    kananA: 'Status Daemon',
    kananB: 'Port Terbuka',
  },
];

export const KonsepIntiXII01: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('fhs');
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
                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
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
            <div className="font-bold text-fuchsia-300 mb-1">Dijelaskan</div>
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
              <rect x="14" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#34d399' : '#e879f9'} strokeWidth="2" />
              <text x="58" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">{toggled ? active.kiriB : active.kiriA}</text>
              <line x1="102" y1="45" x2="158" y2="45" stroke={toggled ? '#34d399' : '#64748b'} strokeWidth="2" strokeDasharray="5 4" />
              <rect x="158" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#38bdf8' : '#475569'} strokeWidth="2" />
              <text x="202" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">{toggled ? active.kananB : active.kananA}</text>
            </svg>
            <p className="text-slate-400 mt-2">{active.detailInteraksi}</p>
          </div>
          <button
            type="button"
            onClick={() => setToggled((p) => !p)}
            className="self-start px-3 py-1.5 rounded-lg bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-200 font-bold hover:bg-fuchsia-500/30 transition"
          >
            {active.aksiLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
