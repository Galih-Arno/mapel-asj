import React, { useState } from 'react';

interface Partition {
  mount: string;
  size: number;
  min: number;
  color: string;
  fungsi: string;
}

const TOTAL_DISK = 40;

export const PemantikLvmAnim: React.FC = () => {
  const [osMode, setOsMode] = useState<'debian' | 'ubuntu'>('debian');
  const [parts, setParts] = useState<Partition[]>([
    { mount: '/boot', size: 1, min: 1, color: '#38bdf8', fungsi: 'Kernel & bootloader' },
    { mount: '/', size: 12, min: 8, color: '#22d3ee', fungsi: 'Sistem OS & paket inti' },
    { mount: '/var', size: 10, min: 5, color: '#e879f9', fungsi: 'Log, web & database' },
    { mount: '/home', size: 7, min: 2, color: '#34d399', fungsi: 'Data kerja pengguna' },
    { mount: 'swap', size: 4, min: 2, color: '#fbbf24', fungsi: 'Cadangan memori RAM' },
  ]);

  const used = parts.reduce((acc, p) => acc + p.size, 0);
  const remaining = TOTAL_DISK - used;
  const isOver = remaining < 0;

  const updateSize = (mount: string, val: number) => {
    setParts((prev) =>
      prev.map((p) => (p.mount === mount ? { ...p, size: val } : p))
    );
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setOsMode('debian')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              osMode === 'debian'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Debian 12 Server (CLI)
          </button>
          <button
            type="button"
            onClick={() => setOsMode('ubuntu')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              osMode === 'ubuntu'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ubuntu Server (CLI)
          </button>
        </div>

        <span
          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md border ${
            isOver
              ? 'bg-rose-950/50 border-rose-500/40 text-rose-300'
              : 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
          }`}
        >
          {isOver ? `Kelebihan: ${Math.abs(remaining)} GB` : `Sisa Ruang VG (LVM): ${remaining} GB`}
        </span>
      </div>

      {/* Bar visual kapasitas disk */}
      <div className="w-full h-7 rounded-lg bg-slate-900 border border-slate-800 overflow-hidden flex">
        {parts.map((p) => {
          const pct = Math.max(0, (p.size / TOTAL_DISK) * 100);
          return (
            <div
              key={p.mount}
              style={{ width: `${pct}%`, backgroundColor: p.color }}
              className="h-full transition-all duration-200 flex items-center justify-center text-[10px] font-mono font-extrabold text-slate-950 truncate px-1"
              title={`${p.mount}: ${p.size} GB`}
            >
              {p.size >= 4 ? `${p.mount} ${p.size}G` : p.mount}
            </div>
          );
        })}
      </div>

      {/* Slider tiap partisi */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
        {parts.map((p) => (
          <div key={p.mount} className="rounded-lg bg-slate-900/80 border border-slate-800 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between font-mono font-bold">
              <span style={{ color: p.color }}>{p.mount}</span>
              <span className="text-slate-200">{p.size}G</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-snug">{p.fungsi}</p>
            <input
              type="range"
              min={p.min}
              max={18}
              value={p.size}
              onChange={(e) => updateSize(p.mount, Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        {osMode === 'debian' ? (
          <>
            <strong className="text-rose-300">Debian 12 CLI:</strong> Sangat ringan dan stabil untuk jangka panjang. Installer menyediakan opsi <em>Guided - use entire disk and set up LVM</em> serta konfigurasi jaringan klasik.
          </>
        ) : (
          <>
            <strong className="text-amber-300">Ubuntu Server CLI:</strong> Berbasis Debian dengan dukungan paket &amp; kernel lebih baru. Saat instalasi, LVM aktif secara default dan pengaturan jaringan menggunakan Netplan.
          </>
        )}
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
    id: 'distro',
    label: '1. Debian 12 vs Ubuntu CLI',
    dijelaskan: 'Debian 12 dan Ubuntu Server sama-sama memakai manajer paket APT dan perintah Linux yang identik. Debian fokus pada stabilitas murni, sedangkan Ubuntu Server sering dipilih untuk cloud karena pembaruan kernel dan tooling lebih cepat.',
    dianalogikan: 'Seperti dua mobil dari satu pabrikan: setir dan pedalnya sama (APT & Bash), hanya fitur bawaan dan jadwal perawatannya yang sedikit berbeda.',
    detailInteraksi: 'Menguasai perintah dasar di Debian 12 otomatis membuatmu langsung bisa mengoperasikan Ubuntu Server CLI.',
    aksiLabel: 'Bandingkan Debian ↔ Ubuntu',
    kiriA: 'Debian 12',
    kiriB: 'Ubuntu CLI',
    kananA: 'Sangat Stabil',
    kananB: 'Cloud-Ready',
  },
  {
    id: 'vm',
    label: '2. Alokasi Resource VM',
    dijelaskan: 'Sebelum instalasi OS server di VirtualBox atau Proxmox VE, teknisi menentukan jumlah vCPU, RAM, ukuran disk virtual, dan mode adapter jaringan (Host-Only/Bridge).',
    dianalogikan: 'Seperti memesan ruang kantor virtual: jangan terlalu sempit agar layanan tidak macet, tapi jangan menghabiskan seluruh gedung.',
    detailInteraksi: 'Untuk praktikum server CLI ringan, alokasi awal 1–2 vCPU, 1–2 GB RAM, dan 20–40 GB disk sudah mencukupi.',
    aksiLabel: 'Ganti Profil (Lab ↔ Produksi)',
    kiriA: 'Lab 2GB RAM',
    kiriB: 'Prod 16GB RAM',
    kananA: '20-40G Disk',
    kananB: '200G+ NVMe',
  },
  {
    id: 'partisi',
    label: '3. Skema Partisi Server',
    dijelaskan: 'Server memisahkan partisi /, /boot, /var, /home, dan swap agar jika log atau database di /var penuh, sistem operasi utama di / tidak ikut macet.',
    dianalogikan: 'Seperti menyekat ruang dapur, gudang, dan kamar tidur di satu rumah supaya barang gudang yang meluap tidak menutup pintu utama.',
    detailInteraksi: 'Partisi swap bekerja sebagai memori cadangan saat RAM fisik mulai penuh.',
    aksiLabel: 'Lihat Dampak (Satu ↔ Pisah)',
    kiriA: '1 Partisi (/)',
    kiriB: 'Pisah /var',
    kananA: 'Log Penuh=Hang',
    kananB: 'OS Tetap Aman',
  },
  {
    id: 'lvm',
    label: '4. Fleksibilitas LVM',
    dijelaskan: 'Logical Volume Manager (LVM) menggabungkan disk fisik (PV) menjadi satu kolam ruang (VG) lalu membaginya ke partisi fleksibel (LV) yang bisa diperbesar tanpa instal ulang.',
    dianalogikan: 'Seperti dinding kamar geser (partisi fleksibel) di dalam satu ruangan besar sehingga ukuran kamar bisa diubah kapan saja.',
    detailInteraksi: 'Menyisakan ruang kosong di Volume Group (VG) memudahkan ekspansi /var saat data server tumbuh.',
    aksiLabel: 'Simulasikan Alur PV → VG → LV',
    kiriA: 'Disk Fisik (PV)',
    kiriB: 'Pool (VG)',
    kananA: 'Statis / Kaku',
    kananB: 'LV Fleksibel',
  },
];

export const KonsepIntiModul05: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('distro');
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
