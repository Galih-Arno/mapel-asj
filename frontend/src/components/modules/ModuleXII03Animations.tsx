import React, { useState } from 'react';

export const PemantikHypervisorAnim: React.FC = () => {
  const [type, setType] = useState<'t1' | 't2'>('t1');
  const isT1 = type === 't1';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setType('t1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              isT1 ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Tipe 1: Bare-Metal (Proxmox VE)
          </button>
          <button
            type="button"
            onClick={() => setType('t2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !isT1 ? 'bg-amber-950/60 border-amber-500/60 text-amber-200' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Tipe 2: Hosted (VirtualBox)
          </button>
        </div>

        <span className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
          isT1 ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' : 'bg-amber-950/60 border-amber-500/50 text-amber-300'
        }`}>
          {isT1 ? 'STANDAR DATA CENTER' : 'UNTUK BELAJAR / LAB PC'}
        </span>
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 space-y-1.5 text-center font-mono text-xs">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">VM 1 (Debian)</div>
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">VM 2 (Ubuntu)</div>
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">VM 3 (WinSvr)</div>
        </div>
        <div className={`rounded py-2 font-bold border ${isT1 ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200' : 'bg-fuchsia-950/50 border-fuchsia-500/50 text-fuchsia-200'}`}>
          {isT1 ? 'Hypervisor Tipe 1 (Proxmox VE / ESXi / KVM)' : 'Hypervisor Tipe 2 (VirtualBox / VMware Workstation)'}
        </div>
        {!isT1 && (
          <div className="rounded bg-amber-950/50 border border-amber-500/50 py-2 text-amber-200 font-bold">
            OS Host (Windows 11 / Linux Desktop) — Overhead RAM &amp; CPU
          </div>
        )}
        <div className="rounded bg-slate-950 border border-slate-700 py-2 text-slate-200 font-bold">
          Hardware Server Fisik (CPU • RAM • NVMe • NIC)
        </div>
      </div>

      <p className="text-[11px] text-slate-300 leading-relaxed">
        {isT1
          ? 'Hypervisor Tipe 1 terpasang langsung di atas hardware fisik tanpa OS desktop perantara, sehingga performa VM maksimal dan stabil untuk produksi.'
          : 'Hypervisor Tipe 2 berjalan sebagai aplikasi di atas OS desktop sehingga lebih mudah dipasang di laptop belajar, tetapi memiliki overhead sumber daya tambahan.'}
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
    id: 'type',
    label: '1. Hypervisor Tipe 1 vs 2',
    dijelaskan: 'Hypervisor Tipe 1 (bare-metal seperti Proxmox VE, KVM, ESXi) berjalan langsung di atas perangkat keras. Tipe 2 (hosted seperti VirtualBox) menumpang di atas OS host.',
    dianalogikan: 'Tipe 1 seperti pabrik yang langsung berdiri di atas pondasi beton; Tipe 2 seperti membangun bengkel di dalam rumah tinggal.',
    detailInteraksi: 'Proxmox VE diakses melalui antarmuka web port 8006.',
    aksiLabel: 'Bandingkan (Tipe 1 ↔ Tipe 2)',
    kiriA: 'Bare-Metal',
    kiriB: 'Hosted OS',
    kananA: 'Proxmox VE',
    kananB: 'VirtualBox',
  },
  {
    id: 'vps',
    label: '2. Managed vs Unmanaged VPS',
    dijelaskan: 'Pada Unmanaged VPS, penyedia hanya memberi server kosong berakses root—seluruh update, keamanan, dan backup diurus admin. Pada Managed VPS, pemeliharaan OS dibantu penyedia.',
    dianalogikan: 'Unmanaged seperti menyewa ruko kosong (bebas tata letak tapi urus listrik sendiri); Managed seperti kantor siap pakai dengan tim teknis gedung.',
    detailInteraksi: 'Lulusan TKJ dipersiapkan mampu mengelola Unmanaged VPS secara mandiri.',
    aksiLabel: 'Bandingkan (Unmanaged ↔ Managed)',
    kiriA: 'Unmanaged VPS',
    kiriB: 'Managed VPS',
    kananA: 'Full DIY Root',
    kananB: 'Dibantu Provider',
  },
  {
    id: 'oversell',
    label: '3. Alokasi & Risiko Overselling',
    dijelaskan: 'Alokasi vCPU, RAM, dan disk menentukan kapasitas tiap VM. Overselling berlebihan (menjual total resource virtual jauh melebihi kapasitas fisik) menyebabkan penurunan performa drastis (noisy neighbor).',
    dianalogikan: 'Seperti maskapai menjual 200 tiket untuk pesawat berkapasitas 120 kursi dengan asumsi sebagian penumpang tidak datang.',
    detailInteraksi: 'Selalu sisakan minimal 20% headroom RAM/CPU fisik bagi sistem host Proxmox.',
    aksiLabel: 'Bandingkan (Sehat ↔ Overselling)',
    kiriA: 'Headroom 20%',
    kiriB: 'Oversell 200%',
    kananA: 'VM Stabil',
    kananB: 'Noisy Neighbor',
  },
  {
    id: 'snap',
    label: '4. Template, Clone & Snapshot',
    dijelaskan: 'Template adalah VM induk bersih untuk membuat VM baru cepat lewat Cloning. Snapshot menyimpan titik keadaan VM sebelum update besar agar mudah rollback.',
    dianalogikan: 'Seperti mencetak banyak formulir dari satu master cetakan (Template) dan memotret posisi meja sebelum renovasi (Snapshot).',
    detailInteraksi: 'Hapus snapshot lama yang tidak terpakai agar kapasitas storage server tidak penuh.',
    aksiLabel: 'Bandingkan (Clone ↔ Snapshot)',
    kiriA: 'Template/Clone',
    kiriB: 'Snapshot VM',
    kananA: 'Deploy Cepat',
    kananB: 'Rollback Aman',
  },
];

export const KonsepIntiXII03: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('type');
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
