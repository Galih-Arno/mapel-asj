import React, { useState } from 'react';

type ZoneKey = 'public' | 'app' | 'admin' | 'ops';

const ZONES: Record<ZoneKey, { title: string; badge: string; desc: string }> = {
  public: {
    title: 'Akses Publik (HTTPS)',
    badge: 'Port 80 / 443',
    desc: 'Pengunjung web UMKM/sekolah masuk lewat Nginx Reverse Proxy dengan sertifikat TLS/HTTPS. Port database dan SSH tertutup dari publik.',
  },
  app: {
    title: 'Layer Aplikasi (Docker)',
    badge: 'Container + Volume',
    desc: 'Aplikasi web profil dan database berjalan terisolasi di dalam container Docker dengan Volume persisten agar data aman saat pembaruan.',
  },
  admin: {
    title: 'Jalur Admin (WireGuard + UFW)',
    badge: 'VPN + Fail2Ban',
    desc: 'Administrator hanya dapat mengakses SSH dan dashboard manajemen setelah terhubung ke VPN WireGuard dengan perlindungan Fail2Ban.',
  },
  ops: {
    title: 'Observabilitas & Backup',
    badge: 'Netdata + 3-2-1',
    desc: 'Grafik CPU/RAM/Disk dipantau real-time dan skrip cron melakukan backup otomatis 3-2-1 lengkap dengan uji restore berkala.',
  },
};

export const PemantikCapstoneAnim: React.FC = () => {
  const [zone, setZone] = useState<ZoneKey>('public');
  const cur = ZONES[zone];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(['public', 'app', 'admin', 'ops'] as ZoneKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setZone(k)}
            className={`px-2 py-2 rounded-lg text-[11px] font-mono font-bold border transition text-center ${
              zone === k
                ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {ZONES[k].title}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-white">{cur.title}</span>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-300">
            {cur.badge}
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{cur.desc}</p>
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
    id: 'rfp',
    label: '1. Analisis RFP & Topologi',
    dijelaskan: 'Setiap proyek industri dimulai dari Request for Proposal (RFP): membaca kebutuhan klien, menyusun diagram topologi, tabel IP Addressing Plan, dan daftar port layanan yang dibutuhkan.',
    dianalogikan: 'Seperti arsitek yang menggambar denah rumah dan jalur pipa sebelum tukang mulai memasang batu bata.',
    detailInteraksi: 'Pastikan IP server, subnet VPN, dan domain lokal konsisten di seluruh dokumentasi.',
    aksiLabel: 'Bandingkan (Langsung Install ↔ Desain RFP)',
    kiriA: 'Langsung Install',
    kiriB: 'Desain Topologi',
    kananA: 'IP Bentrok',
    kananB: 'Arsitektur Rapi',
  },
  {
    id: 'stack',
    label: '2. Integrasi Docker & Proxy',
    dijelaskan: 'Layanan web dan database dijalankan di container Docker dengan Volume persisten, lalu diakses melalui Nginx Reverse Proxy dengan HTTPS sehingga backend tidak terekspos langsung.',
    dianalogikan: 'Seperti resepsionis gedung yang menerima semua tamu di lobi depan lalu mengarahkan ke ruang kerja yang tepat di dalam.',
    detailInteraksi: 'Gunakan port internal container dan hanya buka port 80/443 di firewall publik.',
    aksiLabel: 'Bandingkan (Ekspos DB ↔ Reverse Proxy)',
    kiriA: 'DB Terbuka',
    kiriB: 'Nginx Proxy',
    kananA: 'Rawan Diserang',
    kananB: 'Backend Aman',
  },
  {
    id: 'sec',
    label: '3. Hardening Akses Admin',
    dijelaskan: 'Prinsip keamanan berlapis menggabungkan VPN WireGuard (hanya admin ber-kunci yang bisa masuk jaringan privat), UFW Default Deny, dan Fail2Ban untuk memblokir percobaan brute-force.',
    dianalogikan: 'Seperti kantor dengan pagar terkunci, kartu akses pegawai, dan satpam pengawas CCTV 24 jam.',
    detailInteraksi: 'Uji akses SSH dari jaringan luar setelah firewall aktif untuk membuktikan port tertutup.',
    aksiLabel: 'Bandingkan (SSH Publik ↔ VPN Only)',
    kiriA: 'SSH Publik :22',
    kiriB: 'Via WireGuard',
    kananA: 'Diserang Bot',
    kananB: 'Zero Exposure',
  },
  {
    id: 'handover',
    label: '4. Uji Restore & Dok 1 Halaman',
    dijelaskan: 'Proyek dinyatakan tuntas saat siswa menyerahkan bukti monitoring aktif, hasil uji restore backup 3-2-1, serta dokumentasi arsitektur & changelog ringkas 1 halaman siap serah terima.',
    dianalogikan: 'Seperti buku panduan singkat dan sertifikat uji laik jalan saat mobil diserahkan ke pemilik baru.',
    detailInteraksi: 'Dokumentasi yang baik memudahkan penilaian sidang sekaligus menjadi portofolio magang/kerja.',
    aksiLabel: 'Bandingkan (Server Saja ↔ Siap Sidang)',
    kiriA: 'Hanya Jalan',
    kiriB: 'Dok + Uji Restore',
    kananA: 'Belum Teruji',
    kananB: 'Standar Industri',
  },
];

export const KonsepIntiXII09: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('rfp');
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
