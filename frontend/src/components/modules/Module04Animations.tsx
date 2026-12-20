import React, { useState } from 'react';

const SAMPLE_LOGS = [
  { id: 1, level: 'INFO', msg: 'systemd: Started OpenSSH server daemon.' },
  { id: 2, level: 'INFO', msg: 'cron: Running scheduled backup task.' },
  { id: 3, level: 'ERROR', msg: 'sshd: Failed password for root from 192.168.10.99' },
  { id: 4, level: 'INFO', msg: 'kernel: eth0 link becomes ready.' },
  { id: 5, level: 'WARN', msg: 'disk: /var usage reached 82% threshold.' },
  { id: 6, level: 'ERROR', msg: 'nginx: bind() to 0.0.0.0:80 failed (Address in use)' },
];

export const PemantikPipeAnim: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'ERROR' | 'WARN'>('ALL');

  const filtered = filter === 'ALL'
    ? SAMPLE_LOGS
    : SAMPLE_LOGS.filter((line) => line.level === filter);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-200">
          Simulasi Penyaring Log Server (Manual vs Pipe + grep):
        </span>
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'ALL', label: 'Tanpa Filter (Semua)' },
            { id: 'ERROR', label: 'Saring ERROR' },
            { id: 'WARN', label: 'Saring WARN' },
          ] as const).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-3 py-1 rounded-md text-xs font-bold border transition ${
                filter === btn.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 280 110" className="w-full h-28 rounded-lg bg-slate-900/80 border border-slate-800">
          <rect x="12" y="34" width="64" height="42" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="44" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="bold">Log File</text>
          <text x="44" y="66" textAnchor="middle" fill="#94a3b8" fontSize="8">6 baris</text>

          <line x1="76" y1="55" x2="108" y2="55" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />

          <rect x="108" y="34" width="64" height="42" rx="6" fill="#0f172a" stroke={filter === 'ALL' ? '#64748b' : '#fbbf24'} strokeWidth="2" />
          <text x="140" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="bold">
            {filter === 'ALL' ? 'Tanpa |' : 'Pipe |'}
          </text>
          <text x="140" y="66" textAnchor="middle" fill="#fbbf24" fontSize="8">
            {filter === 'ALL' ? 'Lewat semua' : `grep ${filter}`}
          </text>

          <line x1="172" y1="55" x2="204" y2="55" stroke={filter === 'ALL' ? '#64748b' : '#34d399'} strokeWidth="2" strokeDasharray="4 3" />

          <rect x="204" y="34" width="64" height="42" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
          <text x="236" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="bold">Hasil</text>
          <text x="236" y="66" textAnchor="middle" fill="#34d399" fontSize="8">{filtered.length} baris</text>
        </svg>

        <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 font-mono text-[11px] space-y-1 max-h-28 overflow-y-auto">
          {filtered.map((line) => (
            <div
              key={line.id}
              className={
                line.level === 'ERROR'
                  ? 'text-rose-300'
                  : line.level === 'WARN'
                  ? 'text-amber-300'
                  : 'text-slate-400'
              }
            >
              [{line.level}] {line.msg}
            </div>
          ))}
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
    id: 'baca',
    label: '1. Baca Berkas Teks',
    dijelaskan: 'Server dikelola lewat file teks. Perintah cat menampilkan seluruh isi, less membaca per halaman, head melihat baris awal, dan tail melihat baris terbaru di akhir file.',
    dianalogikan: 'Seperti membaca buku tebal: head membuka halaman depan, tail membuka halaman terakhir, dan less memakai pembatas halaman.',
    detailInteraksi: 'Untuk log server yang terus bertambah, tail jauh lebih efisien daripada cat.',
    aksiLabel: 'Ganti Fokus (cat ↔ tail)',
    kiriA: 'cat (Semua)',
    kiriB: 'tail (Akhir)',
    kananA: '1000+ baris',
    kananB: '10 baris baru',
  },
  {
    id: 'pipe',
    label: '2. Aliran Pipe (|)',
    dijelaskan: 'Simbol pipe (|) menyambungkan output dari perintah pertama menjadi input bagi perintah kedua sehingga beberapa alat kecil dapat bekerja berantai.',
    dianalogikan: 'Seperti pipa air atau ban berjalan di pabrik: bahan dari meja 1 langsung mengalir ke mesin pemilah di meja 2.',
    detailInteraksi: 'Pipe membuat teknisi bisa menggabungkan perintah secara fleksibel tanpa membuat file sementara.',
    aksiLabel: 'Aktifkan Aliran Pipe',
    kiriA: 'Output A',
    kiriB: 'A | B',
    kananA: 'Layar Penuh',
    kananB: 'Input B',
  },
  {
    id: 'grep',
    label: '3. Filter grep',
    dijelaskan: 'Perintah grep menyaring baris teks yang cocok dengan kata kunci tertentu (misalnya "error", "failed", atau nama layanan).',
    dianalogikan: 'Seperti stabilo atau fitur Ctrl+F yang langsung menandai kalimat penting di antara ratusan halaman laporan.',
    detailInteraksi: 'Tambahkan opsi -i pada grep bila ingin pencarian tidak membedakan huruf besar dan kecil.',
    aksiLabel: 'Ubah Mode (Normal ↔ -i)',
    kiriA: 'grep error',
    kiriB: 'grep -i error',
    kananA: 'Peka Kapital',
    kananB: 'Bebas Kapital',
  },
  {
    id: 'log',
    label: '4. Log & Systemctl',
    dijelaskan: 'Catatan aktivitas layanan tersimpan di /var/log/, sedangkan status dan kendali daemon (start, stop, restart, status) dikelola melalui systemctl.',
    dianalogikan: 'systemctl adalah saklar mesin, sedangkan /var/log adalah kotak hitam pesawat yang merekam alasan mesin berhenti.',
    detailInteraksi: 'Saat layanan mati, teknisi mengecek status dengan systemctl lalu mencari pesan error di log.',
    aksiLabel: 'Bandingkan (Status ↔ Log)',
    kiriA: 'systemctl',
    kiriB: '/var/log/',
    kananA: 'Kendali Servis',
    kananB: 'Rekam Jejak',
  },
];

export const KonsepIntiModul04: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('baca');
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
