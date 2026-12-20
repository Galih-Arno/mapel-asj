import React, { useState } from 'react';

export const PemantikNosAnim: React.FC = () => {
  const [mode, setMode] = useState<'gui' | 'cli'>('gui');
  const [load, setLoad] = useState<number>(3);

  const isGui = mode === 'gui';
  const ramUsed = isGui ? Math.min(98, 52 + load * 12) : Math.min(72, 12 + load * 6);
  const cpuUsed = isGui ? Math.min(99, 45 + load * 14) : Math.min(68, 8 + load * 5);
  const status = ramUsed > 85 ? 'Macet / Timeout!' : ramUsed > 60 ? 'Melambat' : 'Lancar & Stabil';
  const statusColor = ramUsed > 85 ? 'text-rose-300' : ramUsed > 60 ? 'text-amber-300' : 'text-emerald-300';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setMode('gui')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              isGui ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Server Pakai GUI (Desktop)
          </button>
          <button
            type="button"
            onClick={() => setMode('cli')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              !isGui ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Server Pakai CLI (Headless)
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span>Beban Klien:</span>
          <input
            type="range"
            min={1}
            max={4}
            value={load}
            onChange={(e) => setLoad(Number(e.target.value))}
            className="accent-cyan-400"
          />
          <span className="font-mono text-cyan-300">{load * 250} user</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 280 120" className="w-full h-28 rounded-lg bg-slate-900/80 border border-slate-800">
          <rect x="14" y="20" width="90" height="80" rx="8" fill="#0f172a" stroke={isGui ? '#fb7185' : '#34d399'} strokeWidth="2" />
          <text x="59" y="42" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
            {isGui ? 'OS + GUI' : 'OS + CLI'}
          </text>
          <rect x="26" y="54" width="66" height="10" rx="3" fill="#1e293b" />
          <rect x="26" y="54" width={Math.round(ramUsed * 0.66)} height="10" rx="3" fill={ramUsed > 85 ? '#fb7185' : '#38bdf8'} />
          <text x="59" y="80" textAnchor="middle" fill="#94a3b8" fontSize="9">RAM {ramUsed}%</text>

          {[0, 1, 2, 3].map((i) => {
            const active = i < load;
            return (
              <g key={i}>
                <line
                  x1="104"
                  y1="60"
                  x2="205"
                  y2={25 + i * 24}
                  stroke={active ? (isGui && ramUsed > 85 ? '#fb7185' : '#34d399') : '#334155'}
                  strokeWidth={active ? '2' : '1'}
                  strokeDasharray={active ? '4 4' : 'none'}
                />
                <circle cx="222" cy={25 + i * 24} r="10" fill={active ? '#1e293b' : '#0f172a'} stroke={active ? '#38bdf8' : '#334155'} />
                <text x="222" y={28 + i * 24} textAnchor="middle" fill={active ? '#e2e8f0' : '#475569'} fontSize="8">
                  K{i + 1}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Pemakaian RAM:</span>
            <span className="font-mono text-sky-300">{ramUsed}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className={`h-full transition-all duration-300 ${ramUsed > 85 ? 'bg-rose-500' : 'bg-sky-400'}`} style={{ width: `${ramUsed}%` }} />
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-slate-400">Pemakaian CPU:</span>
            <span className="font-mono text-amber-300">{cpuUsed}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className={`h-full transition-all duration-300 ${cpuUsed > 85 ? 'bg-rose-500' : 'bg-amber-400'}`} style={{ width: `${cpuUsed}%` }} />
          </div>
          <div className={`pt-2 font-bold ${statusColor}`}>Kondisi Layanan: {status}</div>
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
}

const ASPEK_LIST: AspekItem[] = [
  {
    id: 'nos',
    label: '1. NOS & Kernel',
    dijelaskan: 'Network Operating System (NOS) mengelola perangkat keras sekaligus menyediakan layanan jaringan (DHCP, DNS, Web) bagi banyak klien.',
    dianalogikan: 'Seperti manajer hotel yang mengatur listrik/air kamar (hardware) sekaligus melayani permintaan tamu dari luar (jaringan).',
    detailInteraksi: 'Kernel menjadi jembatan utama antara perangkat keras dan layanan daemon.',
    aksiLabel: 'Simulasikan Request Jaringan',
  },
  {
    id: 'gui-cli',
    label: '2. GUI vs CLI',
    dijelaskan: 'GUI memakai jendela grafis & mouse; CLI memakai baris perintah teks yang sangat hemat sumber daya dan mudah diotomasi.',
    dianalogikan: 'GUI seperti naik bus wisata penuh dekorasi, sedangkan CLI seperti motor sport ringan yang fokus pada kecepatan & efisiensi.',
    detailInteraksi: 'CLI memungkinkan satu baris perintah menggantikan puluhan klik menu.',
    aksiLabel: 'Bandingkan Beban Memori',
  },
  {
    id: 'resource',
    label: '3. Efisiensi Resource',
    dijelaskan: 'Tanpa desktop grafis, hampir seluruh RAM dan CPU dialokasikan untuk layanan (daemon) yang berjalan di latar belakang 24/7.',
    dianalogikan: 'Meja kerja yang tidak dipenuhi pajangan bisa menampung jauh lebih banyak berkas kerja penting.',
    detailInteraksi: 'Status layanan dicek secara teks menggunakan perintah manajemen service.',
    aksiLabel: 'Cek Beban Daemon',
  },
  {
    id: 'shell',
    label: '4. Shell & Multi-User',
    dijelaskan: 'Shell (seperti Bash) menerjemahkan perintah teks siswa ke kernel, sedangkan sistem multi-user memisahkan hak akses tiap pengguna.',
    dianalogikan: 'Shell seperti resepsionis penerjemah, dan multi-user seperti kartu akses kamar yang berbeda untuk tiap penghuni.',
    detailInteraksi: 'Prompt tanda "$" menandakan user biasa, sedangkan "#" menandakan root (admin).',
    aksiLabel: 'Ganti Mode User ($ / #)',
  },
];

export const KonsepIntiModul02: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('nos');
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
                x="16"
                y="24"
                width="70"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#34d399' : '#38bdf8'}
                strokeWidth="2"
              />
              <text x="51" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {active.id === 'shell' ? (toggled ? 'root #' : 'user $') : 'Input'}
              </text>

              <line
                x1="86"
                y1="45"
                x2="174"
                y2="45"
                stroke={toggled ? '#34d399' : '#64748b'}
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              <rect
                x="174"
                y="24"
                width="70"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#a78bfa' : '#475569'}
                strokeWidth="2"
              />
              <text x="209" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {active.id === 'gui-cli' ? (toggled ? 'CLI 12%' : 'GUI 64%') : 'Kernel'}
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
