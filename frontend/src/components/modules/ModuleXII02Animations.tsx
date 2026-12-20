import React, { useState } from 'react';

type HostType = 'shared' | 'vps' | 'dedicated';

const HOST_MAP: Record<HostType, { title: string; cost: string; iso: string; root: string; note: string; boxes: string[] }> = {
  shared: {
    title: 'Shared Hosting',
    cost: 'Murah (Patungan)',
    iso: 'Rendah (Berbagi OS/CPU/RAM)',
    root: 'Tidak Ada Akses Root',
    note: 'Satu server fisik dipakai puluhan akun website sekaligus melalui Control Panel (cPanel/aaPanel/ISPConfig). Cocok untuk profil UMKM atau blog pemula.',
    boxes: ['Web A', 'Web B', 'Web C', 'Web D'],
  },
  vps: {
    title: 'VPS (Virtual Private Server)',
    cost: 'Menengah (Fleksibel)',
    iso: 'Tinggi (VM Terpisah)',
    root: 'Akses Root Penuh',
    note: 'Satu server fisik dibagi menjadi beberapa server virtual mandiri (misal Proxmox VE). Bebas instal stack aplikasi dan atur firewall sendiri.',
    boxes: ['VM 1 (Root)', 'VM 2 (Root)'],
  },
  dedicated: {
    title: 'Dedicated Server',
    cost: 'Tinggi (Eksklusif)',
    iso: 'Maksimal (100% Fisik)',
    root: 'Kendali Penuh Hardware',
    note: 'Satu unit server fisik hanya untuk 1 klien/perusahaan tanpa berbagi beban. Ideal untuk bank, e-commerce besar, atau data center sekolah.',
    boxes: ['100% CPU, RAM & Disk Milik 1 Klien'],
  },
};

export const PemantikHostingAnim: React.FC = () => {
  const [type, setType] = useState<HostType>('shared');
  const cur = HOST_MAP[type];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['shared', 'vps', 'dedicated'] as HostType[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              type === t
                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {HOST_MAP[t].title}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 space-y-3">
        <div className={`grid gap-2 ${type === 'shared' ? 'grid-cols-2 sm:grid-cols-4' : type === 'vps' ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {cur.boxes.map((b) => (
            <div key={b} className="rounded-lg border border-fuchsia-500/40 bg-slate-950 py-3 px-2 text-center font-mono text-xs font-bold text-fuchsia-200">
              {b}
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="rounded bg-slate-950 border border-slate-800 p-2">
            <span className="text-slate-400 block">Biaya</span>
            <span className="text-emerald-300 font-bold">{cur.cost}</span>
          </div>
          <div className="rounded bg-slate-950 border border-slate-800 p-2">
            <span className="text-slate-400 block">Isolasi</span>
            <span className="text-cyan-300 font-bold">{cur.iso}</span>
          </div>
          <div className="rounded bg-slate-950 border border-slate-800 p-2">
            <span className="text-slate-400 block">Kontrol</span>
            <span className="text-amber-300 font-bold">{cur.root}</span>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-300 leading-relaxed">{cur.note}</p>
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
    id: 'panel',
    label: '1. Control Panel Hosting',
    dijelaskan: 'Control Panel menyatukan pengelolaan domain, file web, database, SSL, dan email dalam antarmuka browser. Contoh berbayar: cPanel & Plesk; contoh open source: aaPanel, ISPConfig, dan Webmin.',
    dianalogikan: 'Seperti dasbor kokpit mobil modern: pengemudi cukup menekan tombol tanpa harus membuka kap mesin setiap kali ingin menyalakan AC.',
    detailInteraksi: 'Panel mempermudah operasional multi-klien, tetapi tetap memakai ruang RAM ekstra.',
    aksiLabel: 'Bandingkan (Berbayar ↔ Open Source)',
    kiriA: 'cPanel / Plesk',
    kiriB: 'aaPanel / ISPConfig',
    kananA: 'Lisensi Komersial',
    kananB: 'Gratis / Lab',
  },
  {
    id: 'tenant',
    label: '2. Konsep Multi-Tenant',
    dijelaskan: 'Pada Shared Hosting (multi-tenant), satu server Linux melayani banyak akun domain sekaligus dengan direktori /home atau /var/www yang terpisah per penyewa.',
    dianalogikan: 'Seperti satu gedung apartemen yang dihuni banyak penyewa dengan nomor kamar, meteran listrik, dan kunci pintu masing-masing.',
    detailInteraksi: 'Isolasi akun yang buruk dapat menyebabkan satu situs terinfeksi memengaruhi situs lain di server sama.',
    aksiLabel: 'Bandingkan (1 Server ↔ Banyak Akun)',
    kiriA: '1 Server Fisik',
    kiriB: 'Akun A, B, C',
    kananA: 'Sumber Daya Sama',
    kananB: 'Folder Terpisah',
  },
  {
    id: 'quota',
    label: '3. Disk Quota & Bandwidth',
    dijelaskan: 'Disk quota membatasi kapasitas penyimpanan per akun (misal maksimal 2 GB), sedangkan limit bandwidth mencegah satu situs menghabiskan seluruh trafik jaringan server.',
    dianalogikan: 'Seperti batas kuota air dan listrik per kamar kos agar tidak ada satu penghuni yang membuat penghuni lain kehabisan.',
    detailInteraksi: 'Di Linux, pembatasan kapasitas penyimpanan dikelola menggunakan utilitas quota.',
    aksiLabel: 'Bandingkan (Tanpa Kuota ↔ Dengan Kuota)',
    kiriA: 'Unlimited Risk',
    kiriB: 'Quota 2 GB',
    kananA: 'Disk Penuh 100%',
    kananB: 'Adil & Stabil',
  },
  {
    id: 'cligui',
    label: '4. CLI Murni vs Panel GUI',
    dijelaskan: 'CLI unggul dalam kecepatan automasi, efisiensi RAM, dan fleksibilitas troubleshooting mendalam. Control Panel unggul dalam kecepatan onboarding klien dan visualisasi manajemen situs.',
    dianalogikan: 'Seperti koki profesional yang tahu cara memotong manual (CLI) sekaligus memanfaatkan mesin serbaguna (Control Panel) saat melayani banyak pesanan.',
    detailInteraksi: 'SysAdmin tetap wajib paham CLI saat panel web gagal diakses.',
    aksiLabel: 'Bandingkan (CLI Murni ↔ Panel Web)',
    kiriA: 'Terminal CLI',
    kiriB: 'Control Panel',
    kananA: 'Hemat Resource',
    kananB: 'Visual & Cepat',
  },
];

export const KonsepIntiXII02: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('panel');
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
