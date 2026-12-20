import React, { useState } from 'react';

type TrafficKind = 'web' | 'ssh-ok' | 'brute' | 'db-pub';

const TRAFFIC_MAP: Record<TrafficKind, { label: string; port: string; action: 'ALLOW' | 'DENY' | 'BAN'; note: string }> = {
  web: {
    label: 'Pengunjung Web (HTTPS)',
    port: 'TCP 443',
    action: 'ALLOW',
    note: 'Port 443 memang diizinkan secara eksplisit agar situs web publik dapat diakses normal.',
  },
  'ssh-ok': {
    label: 'Admin via Port SSH',
    port: 'TCP 2222',
    action: 'ALLOW',
    note: 'Akses SSH pada port khusus diizinkan (lebih baik lagi jika dibatasi hanya dari jaringan VPN).',
  },
  brute: {
    label: 'Bot Brute-Force (5× gagal)',
    port: 'TCP 2222',
    action: 'BAN',
    note: 'Fail2Ban mendeteksi percobaan login gagal berulang di log autentikasi, lalu memblokir IP penyerang otomatis.',
  },
  'db-pub': {
    label: 'Scan MariaDB dari Publik',
    port: 'TCP 3306',
    action: 'DENY',
    note: 'Kebijakan Default Deny langsung menjatuhkan koneksi ke port 3306 karena database tidak boleh terbuka ke internet.',
  },
};

export const PemantikFirewallAnim: React.FC = () => {
  const [kind, setKind] = useState<TrafficKind>('db-pub');
  const cur = TRAFFIC_MAP[kind];
  const color = cur.action === 'ALLOW' ? '#34d399' : cur.action === 'BAN' ? '#e879f9' : '#f43f5e';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(['web', 'ssh-ok', 'brute', 'db-pub'] as TrafficKind[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              kind === k
                ? 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {TRAFFIC_MAP[k].label}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 420 100" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="12" y="24" width="102" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="63" y="47" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Trafik Masuk</text>
        <text x="63" y="63" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontFamily="monospace">{cur.port}</text>

        <line x1="114" y1="50" x2="164" y2="50" stroke={color} strokeWidth="2.5" strokeDasharray="5 3" />

        <rect x="164" y="18" width="96" height="64" rx="8" fill="#0f172a" stroke={color} strokeWidth="2.5" />
        <text x="212" y="42" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="bold">UFW + Fail2Ban</text>
        <text x="212" y="62" textAnchor="middle" fill={color} fontSize="10" fontFamily="monospace" fontWeight="bold">
          {cur.action}
        </text>

        <line
          x1="260"
          y1="50"
          x2="306"
          y2="50"
          stroke={cur.action === 'ALLOW' ? '#34d399' : '#475569'}
          strokeWidth="2"
          strokeDasharray={cur.action === 'ALLOW' ? '0' : '3 4'}
        />

        <rect x="306" y="24" width="102" height="52" rx="8" fill="#0f172a" stroke={cur.action === 'ALLOW' ? '#34d399' : '#475569'} strokeWidth="2" />
        <text x="357" y="47" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Server Produksi</text>
        <text x="357" y="63" textAnchor="middle" fill={cur.action === 'ALLOW' ? '#6ee7b7' : '#94a3b8'} fontSize="8" fontFamily="monospace">
          {cur.action === 'ALLOW' ? 'Diterima' : 'Terlindungi'}
        </text>
      </svg>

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
    id: 'cia',
    label: '1. Prinsip CIA Triad',
    dijelaskan: 'Keamanan server berdiri di atas 3 pilar: Confidentiality (kerahasiaan data), Integrity (keutuhan data tidak diubah diam-diam), dan Availability (layanan tetap tersedia saat dibutuhkan).',
    dianalogikan: 'Seperti brankas bank: hanya pemilik yang boleh melihat isi (C), segel utuh tanpa manipulasi (I), dan tetap bisa dibuka saat jam layanan (A).',
    detailInteraksi: 'Serangan DDoS mengganggu pilar Availability, sedangkan sniffing mengancam Confidentiality.',
    aksiLabel: 'Geser Pilar (C/I ↔ Availability)',
    kiriA: 'Confidentiality',
    kiriB: 'Availability',
    kananA: 'Enkripsi Data',
    kananB: 'Firewall & Uptime',
  },
  {
    id: 'deny',
    label: '2. Default Deny Policy',
    dijelaskan: 'Prinsip Attack Surface Reduction menutup seluruh port masuk secara default (Default Deny), lalu membuka hanya port yang benar-benar diperlukan (misal SSH, HTTP/HTTPS, VPN).',
    dianalogikan: 'Seperti sistem tamu gedung sekolah: seluruh pintu samping dikunci, hanya pintu gerbang utama yang dijaga ketat.',
    detailInteraksi: 'Pastikan port SSH sudah di-allow sebelum menjalankan ufw enable agar tidak terkunci di luar.',
    aksiLabel: 'Bandingkan (Default Allow ↔ Deny)',
    kiriA: 'Default Allow',
    kiriB: 'Default Deny',
    kananA: 'Semua Terbuka',
    kananB: 'Hanya Port Perlu',
  },
  {
    id: 'ufw',
    label: '3. Netfilter (UFW / iptables)',
    dijelaskan: 'Kernel Linux menyaring paket lewat framework Netfilter (chain INPUT, OUTPUT, FORWARD). UFW menyediakan antarmuka sederhana di atas iptables/nftables agar aturan mudah dibaca.',
    dianalogikan: 'Seperti petugas pemeriksa tiket (UFW) yang membaca daftar aturan resmi (Netfilter) sebelum mengizinkan pengunjung masuk.',
    detailInteraksi: 'Gunakan sudo ufw status verbose untuk memeriksa kebijakan default dan urutan rule.',
    aksiLabel: 'Bandingkan (iptables ↔ UFW)',
    kiriA: 'iptables / nft',
    kiriB: 'UFW',
    kananA: 'Sintaks Detail',
    kananB: 'Ringkas & Jelas',
  },
  {
    id: 'f2b',
    label: '4. Fail2Ban Anti Brute-Force',
    dijelaskan: 'Fail2Ban memantau berkas log autentikasi secara otomatis. Jika satu IP gagal login melebihi batas (maxretry), Fail2Ban langsung memblokir IP tersebut di firewall selama bantime tertentu.',
    dianalogikan: 'Seperti kamera pengawas dan satpam pintar yang otomatis mengunci pagar bagi orang yang salah memasukkan PIN 5 kali berturut-turut.',
    detailInteraksi: 'Pantau IP yang sedang terblokir lewat perintah fail2ban-client status sshd.',
    aksiLabel: 'Bandingkan (Tanpa Fail2Ban ↔ Aktif)',
    kiriA: '1000× Tebakan',
    kiriB: 'Fail2Ban Jail',
    kananA: 'Log Penuh',
    kananB: 'IP Auto-Banned',
  },
];

export const KonsepIntiXII06: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('cia');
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
