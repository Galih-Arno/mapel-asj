import React, { useState } from 'react';

interface DoraStep {
  id: number;
  code: string;
  title: string;
  dir: 'c2s' | 's2c';
  badge: string;
  desc: string;
  detail: string;
}

const STEPS: DoraStep[] = [
  {
    id: 0,
    code: 'D',
    title: 'DISCOVER',
    dir: 'c2s',
    badge: 'Broadcast (UDP 68 → 67)',
    desc: 'Klien baru belum punya IP, lalu mengirim pesan ke seluruh jaringan: "Apakah ada DHCP Server di sini?"',
    detail: 'Src: 0.0.0.0 | Dst: 255.255.255.255',
  },
  {
    id: 1,
    code: 'O',
    title: 'OFFER',
    dir: 's2c',
    badge: 'Unicast / Broadcast (UDP 67 → 68)',
    desc: 'DHCP Server menawarkan satu alamat IP kosong beserta Subnet Mask, Gateway, dan DNS Server.',
    detail: 'Tawaran IP: 192.168.10.101 | Lease: 8 jam',
  },
  {
    id: 2,
    code: 'R',
    title: 'REQUEST',
    dir: 'c2s',
    badge: 'Broadcast (UDP 68 → 67)',
    desc: 'Klien menyetujui tawaran tersebut dan memberi tahu server bahwa IP tersebut akan dipakai.',
    detail: 'Mengonfirmasi agar DHCP server lain (jika ada) membatalkan tawaran.',
  },
  {
    id: 3,
    code: 'A',
    title: 'ACKNOWLEDGE',
    dir: 's2c',
    badge: 'ACK Final (UDP 67 → 68)',
    desc: 'Server mengunci sewa IP tersebut di file lease dan mengirim konfirmasi akhir ke klien.',
    detail: 'Status: IP aktif & tercatat di /var/lib/dhcp/dhcpd.leases',
  },
];

export const PemantikDoraAnim: React.FC = () => {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isStatic, setIsStatic] = useState<boolean>(false);

  const cur = STEPS[stepIdx];
  const offeredIp = isStatic ? '192.168.10.50 (Static)' : '192.168.10.101 (Pool)';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border transition ${
                stepIdx === idx
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {s.code} — {s.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsStatic((v) => !v)}
          className={`text-[11px] px-2.5 py-1 rounded-md border font-mono font-bold transition ${
            isStatic
              ? 'bg-fuchsia-950/60 border-fuchsia-400/50 text-fuchsia-200'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400'
          }`}
        >
          {isStatic ? 'Mode: Static Binding (MAC)' : 'Mode: Pool Dinamis'}
        </button>
      </div>

      <svg viewBox="0 0 420 112" className="w-full h-28 rounded-lg bg-slate-900 border border-slate-800">
        {/* Klien */}
        <rect x="14" y="24" width="106" height="62" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="67" y="46" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Klien (PC/HP)</text>
        <text x="67" y="60" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">08:00:27:AA:BB:01</text>
        <text x="67" y="74" textAnchor="middle" fill={stepIdx === 3 ? '#34d399' : '#fbbf24'} fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          {stepIdx === 3 ? offeredIp : 'IP: 0.0.0.0'}
        </text>

        {/* Panah Arah Paket */}
        <line
          x1="120"
          y1="55"
          x2="300"
          y2="55"
          stroke={cur.dir === 'c2s' ? '#38bdf8' : '#34d399'}
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        <rect x="142" y="16" width="136" height="24" rx="5" fill="#0f172a" stroke="#475569" strokeWidth="1" />
        <text x="210" y="31" textAnchor="middle" fill="#fcd34d" fontSize="8" fontFamily="monospace" fontWeight="bold">
          {cur.badge}
        </text>
        <text x="210" y="76" textAnchor="middle" fill={cur.dir === 'c2s' ? '#7dd3fc' : '#6ee7b7'} fontSize="10" fontFamily="monospace" fontWeight="bold">
          {cur.dir === 'c2s' ? `${cur.title} ───►` : `◄─── ${cur.title}`}
        </text>

        {/* DHCP Server */}
        <rect x="300" y="24" width="106" height="62" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
        <text x="353" y="46" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">DHCP Server</text>
        <text x="353" y="60" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">192.168.10.1/24</text>
        <text x="353" y="74" textAnchor="middle" fill="#d8b4fe" fontSize="8" fontFamily="monospace">
          {isStatic ? 'Reservasi MAC' : 'Range .100–.200'}
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="space-y-0.5 max-w-xl">
          <p className="text-slate-200 leading-relaxed">
            <span className="font-bold text-cyan-300">{stepIdx + 1}. {cur.title}:</span> {cur.desc}
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            {stepIdx === 1 && isStatic
              ? 'Tawaran Reservasi MAC: 192.168.10.50 | Lease: Tetap per MAC'
              : cur.detail}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setStepIdx((prev) => (prev + 1) % STEPS.length)}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold hover:bg-cyan-500/30 transition shrink-0"
        >
          {stepIdx < 3 ? 'Tahap Berikutnya →' : 'Ulangi dari Discover'}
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
    id: 'dora',
    label: '1. Siklus DORA',
    dijelaskan: 'DHCP (Dynamic Host Configuration Protocol) membagikan IP otomatis melalui 4 tahap paket: Discover (mencari server), Offer (menawarkan IP), Request (memilih tawaran), dan Acknowledge (konfirmasi sewa).',
    dianalogikan: 'Seperti tamu baru di hotel yang bertanya kamar kosong (Discover), diberi nomor kamar (Offer), menyetujuinya (Request), lalu menerima kunci kamar (Acknowledge).',
    detailInteraksi: 'Komunikasi DHCP memakai protokol UDP port 67 (server) dan port 68 (klien).',
    aksiLabel: 'Ubah Tahap (Discover/Offer ↔ Request/ACK)',
    kiriA: 'D: Discover',
    kiriB: 'R: Request',
    kananA: 'O: Offer',
    kananB: 'A: ACK',
  },
  {
    id: 'pool',
    label: '2. Pool & Lease Time',
    dijelaskan: 'Rentang IP (range/pool) menentukan alamat mana saja yang boleh dipinjamkan ke klien. Parameter default-lease-time mengatur durasi sewa IP dalam satuan detik sebelum klien wajib memperbaruinya.',
    dianalogikan: 'Seperti deretan meja restoran khusus tamu umum dengan batas waktu pemakaian agar meja bisa dipakai pengunjung lain saat sudah kosong.',
    detailInteraksi: 'Sisihkan beberapa IP awal untuk server, router, dan perangkat infrastruktur (excluded IP).',
    aksiLabel: 'Bandingkan (Lease Pendek ↔ Lease Panjang)',
    kiriA: 'Lease Pendek',
    kiriB: 'Lease Panjang',
    kananA: 'Area Publik',
    kananB: 'PC Lab / Kantor',
  },
  {
    id: 'static',
    label: '3. Static IP Binding',
    dijelaskan: 'Static IP Binding (reservasi DHCP) mengikat satu alamat MAC Address perangkat agar selalu menerima alamat IP yang sama (fixed-address) setiap kali tersambung ke jaringan.',
    dianalogikan: 'Seperti nomor parkir khusus yang sudah ditempel nama pemiliknya sehingga tidak pernah ditempati mobil lain.',
    detailInteraksi: 'Sangat berguna untuk printer jaringan, Access Point, dan perangkat server penting.',
    aksiLabel: 'Bandingkan (Dinamis ↔ Static Binding)',
    kiriA: 'Pool Dinamis',
    kiriB: 'MAC Binding',
    kananA: 'IP Bisa Berubah',
    kananB: 'fixed-address',
  },
  {
    id: 'rogue',
    label: '4. Lease File & Rogue DHCP',
    dijelaskan: 'Server ISC DHCP mencatat semua IP aktif di /var/lib/dhcp/dhcpd.leases. Waspadai Rogue DHCP Server—perangkat tak sah yang ikut membagikan IP dan dapat mengarahkan klien ke gateway palsu.',
    dianalogikan: 'Seperti calo tiket liar yang menyamar di pintu masuk gedung dan mengarahkan tamu ke ruangan yang salah.',
    detailInteraksi: 'Cek berkas dhcpd.leases secara berkala untuk memantau perangkat yang tersambung.',
    aksiLabel: 'Bandingkan (Server Sah ↔ Rogue DHCP)',
    kiriA: 'DHCP Sah',
    kiriB: 'Rogue DHCP',
    kananA: 'Gateway Resmi',
    kananB: 'Gateway Palsu',
  },
];

export const KonsepIntiModul09: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('dora');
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
                width="88"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#34d399' : '#38bdf8'}
                strokeWidth="2"
              />
              <text x="58" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">
                {toggled ? active.kiriB : active.kiriA}
              </text>

              <line
                x1="102"
                y1="45"
                x2="158"
                y2="45"
                stroke={toggled ? '#34d399' : '#64748b'}
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              <rect
                x="158"
                y="24"
                width="88"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#a78bfa' : '#475569'}
                strokeWidth="2"
              />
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
