import React, { useState } from 'react';

export const PemantikDockerAnim: React.FC = () => {
  const [mode, setMode] = useState<'vm' | 'docker'>('docker');
  const isDocker = mode === 'docker';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('docker')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              isDocker
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Docker Container
          </button>
          <button
            type="button"
            onClick={() => setMode('vm')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !isDocker
                ? 'bg-amber-950/60 border-amber-500/60 text-amber-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Virtual Machine (VM)
          </button>
        </div>

        <span className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
          isDocker ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' : 'bg-amber-950/60 border-amber-500/50 text-amber-300'
        }`}>
          {isDocker ? 'RINGAN • STARTUP < 1 DETIK' : 'BERAT • ISOLASI PENUH'}
        </span>
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 space-y-1.5 text-center font-mono text-xs">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">App A (Nginx)</div>
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">App B (DB)</div>
          <div className="rounded bg-slate-950 border border-cyan-500/40 py-2 text-cyan-200 font-bold">App C (API)</div>
        </div>
        {!isDocker && (
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded bg-amber-950/50 border border-amber-500/50 py-1.5 text-amber-200 text-[10px] font-bold">Guest OS 1 (GB)</div>
            <div className="rounded bg-amber-950/50 border border-amber-500/50 py-1.5 text-amber-200 text-[10px] font-bold">Guest OS 2 (GB)</div>
            <div className="rounded bg-amber-950/50 border border-amber-500/50 py-1.5 text-amber-200 text-[10px] font-bold">Guest OS 3 (GB)</div>
          </div>
        )}
        <div className={`rounded py-2 font-bold border ${isDocker ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-200' : 'bg-fuchsia-950/50 border-fuchsia-500/50 text-fuchsia-200'}`}>
          {isDocker ? 'Docker Engine (Berbagi 1 Kernel OS Host)' : 'Hypervisor (Proxmox VE / KVM / VirtualBox)'}
        </div>
        <div className="rounded bg-slate-950 border border-slate-700 py-2 text-slate-200 font-bold">
          Host OS Linux &amp; Hardware Server Fisik
        </div>
      </div>

      <p className="text-[11px] text-slate-300 leading-relaxed">
        {isDocker
          ? 'Container tidak membawa Guest OS utuh per aplikasi, melainkan berbagi kernel OS host. Ukuran hanya puluhan MB dan langsung menyala dalam hitungan milidetik.'
          : 'Setiap VM menjalankan sistem operasi penuh beserta kernelnya sendiri. Isolasinya sangat kuat, tetapi memakan RAM dan ruang disk jauh lebih besar.'}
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
    id: 'vmc',
    label: '1. VM vs Container',
    dijelaskan: 'Virtual Machine melakukan virtualisasi tingkat perangkat keras (masing-masing membawa kernel OS), sedangkan Container melakukan virtualisasi tingkat sistem operasi dengan berbagi kernel host.',
    dianalogikan: 'VM seperti membangun rumah terpisah lengkap dengan pompa air dan listrik sendiri; Container seperti unit apartemen modern yang berbagi pipa air dan gardu listrik utama.',
    detailInteraksi: 'Keduanya sering dipakai bersamaan: Docker berjalan di dalam VM Proxmox.',
    aksiLabel: 'Bandingkan (VM ↔ Container)',
    kiriA: 'VM (Guest OS)',
    kiriB: 'Container',
    kananA: 'Ukuran GB',
    kananB: 'Ukuran MB',
  },
  {
    id: 'img',
    label: '2. Image & Container',
    dijelaskan: 'Image adalah cetakan aplikasi bersifat read-only (misal nginx:latest). Container adalah instance yang berjalan nyata hasil dari Image tersebut—satu Image bisa melahirkan banyak Container.',
    dianalogikan: 'Image seperti file desain/cetakan kue; Container adalah kue nyata yang sedang disajikan di atas piring.',
    detailInteraksi: 'Perintah docker images menampilkan daftar cetakan; docker ps menampilkan container aktif.',
    aksiLabel: 'Bandingkan (Image ↔ Container)',
    kiriA: 'Docker Image',
    kiriB: 'Container Aktif',
    kananA: 'Cetakan Statis',
    kananB: 'Proses Berjalan',
  },
  {
    id: 'port',
    label: '3. Port Mapping (-p)',
    dijelaskan: 'Secara default jaringan di dalam container terisolasi. Opsi -p host:container (misal -p 8080:80) meneruskan trafik dari port 8080 server host ke port 80 di dalam container.',
    dianalogikan: 'Seperti nomor ekstensi telepon kantor: penelepon dari luar menekan 8080, lalu operator menyambungkannya ke meja layanan nomor 80.',
    detailInteraksi: 'Pastikan port host yang dipilih belum dipakai layanan lain.',
    aksiLabel: 'Lihat Alur (8080 Host ↔ 80 Container)',
    kiriA: 'Host :8080',
    kiriB: 'Container :80',
    kananA: 'Trafik Luar',
    kananB: 'Nginx Internal',
  },
  {
    id: 'vol',
    label: '4. Docker Volume (Persisten)',
    dijelaskan: 'Data di dalam container bersifat sementara dan hilang saat container dihapus. Volume atau bind-mount menyimpan data penting (seperti isi database atau file web) di disk host agar tetap aman.',
    dianalogikan: 'Seperti menyimpan dokumen proyek di hard disk eksternal agar tidak ikut terhapus saat laptop di-reset.',
    detailInteraksi: 'Wajib gunakan Volume untuk database MariaDB/PostgreSQL di dalam Docker.',
    aksiLabel: 'Bandingkan (Tanpa Volume ↔ Pakai Volume)',
    kiriA: 'Data Internal',
    kiriB: 'Docker Volume',
    kananA: 'Hilang Saat rm',
    kananB: 'Tetap Aman',
  },
];

export const KonsepIntiXII04: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('vmc');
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
