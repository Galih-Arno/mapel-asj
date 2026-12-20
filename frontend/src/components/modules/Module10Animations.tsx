import React, { useState } from 'react';

const FORWARD_STEPS = [
  { label: '1. Client', detail: 'Browser menanyakan: "Berapa IP dari www.lab.local?"' },
  { label: '2. Resolver / BIND9', detail: 'Server DNS lokal mengecek cache & file zona Forward (db.lab.local).' },
  { label: '3. Record A', detail: 'Ditemukan baris "www IN A 192.168.10.1" di zona otoritatif.' },
  { label: '4. Respons ke Client', detail: 'Server mengirim IP 192.168.10.1 sehingga halaman web langsung terbuka.' },
];

const REVERSE_STEPS = [
  { label: '1. Client / Log', detail: 'Admin menanyakan: "IP 192.168.10.1 itu milik domain apa?"' },
  { label: '2. Resolver / BIND9', detail: 'Server membalik oktet IP menjadi format in-addr.arpa di db.192.' },
  { label: '3. Record PTR', detail: 'Ditemukan baris "1 IN PTR ns1.lab.local." pada Reverse Zone.' },
  { label: '4. Respons ke Client', detail: 'Server mengembalikan nama domain ns1.lab.local ke klien.' },
];

export const PemantikDnsAnim: React.FC = () => {
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [step, setStep] = useState<number>(0);

  const steps = mode === 'forward' ? FORWARD_STEPS : REVERSE_STEPS;
  const cur = steps[step];
  const isFwd = mode === 'forward';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setMode('forward'); setStep(0); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              isFwd
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Forward Lookup (Domain → IP)
          </button>
          <button
            type="button"
            onClick={() => { setMode('reverse'); setStep(0); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !isFwd
                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Reverse Lookup (IP → Domain)
          </button>
        </div>

        <span className="font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border bg-slate-900 border-slate-700 text-emerald-300">
          {isFwd ? 'Record A (UDP/TCP 53)' : 'Record PTR (in-addr.arpa)'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`p-2.5 rounded-lg text-left border text-xs transition ${
              step === idx
                ? 'bg-cyan-950/60 border-cyan-400 text-cyan-100'
                : idx < step
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <div className="font-mono font-bold text-[11px]">{s.label}</div>
          </button>
        ))}
      </div>

      <svg viewBox="0 0 420 96" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="14" y="22" width="110" height="52" rx="8" fill="#0f172a" stroke={step === 0 || step === 3 ? '#34d399' : '#38bdf8'} strokeWidth="2" />
        <text x="69" y="45" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Client</text>
        <text x="69" y="61" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          {isFwd ? 'www.lab.local' : '192.168.10.1'}
        </text>

        <line x1="124" y1="48" x2="296" y2="48" stroke={step === 3 ? '#34d399' : '#38bdf8'} strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="210" y="38" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          {step === 3 ? (isFwd ? '◄── 192.168.10.1' : '◄── ns1.lab.local') : `Tahap ${step + 1} / 4 ──►`}
        </text>

        <rect x="296" y="22" width="110" height="52" rx="8" fill="#0f172a" stroke={step === 1 || step === 2 ? '#a78bfa' : '#475569'} strokeWidth="2" />
        <text x="351" y="45" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">BIND9 DNS</text>
        <text x="351" y="61" textAnchor="middle" fill="#d8b4fe" fontSize="8.5" fontFamily="monospace">
          {isFwd ? 'db.lab.local (A)' : 'db.192 (PTR)'}
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-slate-200 leading-relaxed max-w-xl">
          <span className="font-bold text-cyan-300">{cur.label}:</span> {cur.detail}
        </p>
        <button
          type="button"
          onClick={() => setStep((prev) => (prev + 1) % steps.length)}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold hover:bg-cyan-500/30 transition shrink-0"
        >
          {step < 3 ? 'Langkah Berikutnya →' : 'Ulangi dari Awal'}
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
    id: 'hierarki',
    label: '1. Hierarki DNS',
    dijelaskan: 'DNS (Domain Name System) tersusun berjenjang mulai dari Root Server (.), TLD (.com/.id/.local), hingga Authoritative Name Server yang menyimpan data asli domain tersebut.',
    dianalogikan: 'Seperti mencari nomor telepon di kantor besar: tanya resepsionis utama (Root), diarahkan ke bagian gedung (TLD), lalu ke ruangan pemilik nomor (Authoritative).',
    detailInteraksi: 'Server DNS bekerja menggunakan port 53 (UDP untuk query cepat, TCP untuk zone transfer).',
    aksiLabel: 'Geser Level (Root/TLD ↔ Authoritative)',
    kiriA: 'Root (.) → TLD',
    kiriB: 'Authoritative',
    kananA: 'Penunjuk Arah',
    kananB: 'Data IP Asli',
  },
  {
    id: 'zone',
    label: '2. Forward & Reverse Zone',
    dijelaskan: 'Forward Lookup Zone menerjemahkan nama domain ke alamat IP (misal db.lab.local). Reverse Lookup Zone melakukan kebalikannya: menerjemahkan IP kembali menjadi nama domain (db.192).',
    dianalogikan: 'Forward seperti mencari nama di buku kontak untuk dapat nomor HP; Reverse seperti melihat nomor tak dikenal lalu mencari nama pemiliknya.',
    detailInteraksi: 'Keduanya dideklarasikan di /etc/bind/named.conf.local pada BIND9.',
    aksiLabel: 'Bandingkan (Forward ↔ Reverse)',
    kiriA: 'Forward Zone',
    kiriB: 'Reverse Zone',
    kananA: 'Domain → IP',
    kananB: 'IP → Domain',
  },
  {
    id: 'record',
    label: '3. Resource Record',
    dijelaskan: 'Setiap baris di file zona DNS disebut Resource Record: SOA (info utama zona), NS (penunjuk name server), A (domain → IPv4), PTR (IPv4 → domain), CNAME (alias nama), dan MX (penunjuk mail server).',
    dianalogikan: 'Seperti berbagai jenis catatan di buku direktori: nomor rumah (A), nama samaran (CNAME), dan kotak surat resmi (MX).',
    detailInteraksi: 'Jangan lupa tanda titik (.) di akhir FQDN pada file zona BIND9.',
    aksiLabel: 'Ubah Contoh (A/CNAME ↔ PTR/MX)',
    kiriA: 'A / CNAME',
    kiriB: 'PTR / MX',
    kananA: 'Web & Alias',
    kananB: 'Reverse & Mail',
  },
  {
    id: 'validasi',
    label: '4. Validasi & Pengujian',
    dijelaskan: 'Sebelum me-restart BIND9, wajib periksa sintaks memakai named-checkconf dan named-checkzone. Pengujian hasil resolusi dilakukan lewat perintah dig atau nslookup dari server dan klien.',
    dianalogikan: 'Seperti memeriksa ulang ejaan resep dan takaran sebelum menyalakan kompor di dapur restoran.',
    detailInteraksi: 'Error NXDOMAIN berarti nama domain yang dicari belum tercatat atau salah ketik di file zona.',
    aksiLabel: 'Bandingkan (Cek Sintaks ↔ Uji Query)',
    kiriA: 'checkconf',
    kiriB: 'dig / nslookup',
    kananA: 'Pra-Restart',
    kananB: 'Uji Resolusi',
  },
];

export const KonsepIntiModul10: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hierarki');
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
