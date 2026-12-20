import React, { useState } from 'react';

export const PemantikVpnAnim: React.FC = () => {
  const [vpnOn, setVpnOn] = useState<boolean>(true);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setVpnOn(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              vpnOn
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            VPN Aktif (WireGuard / OpenVPN)
          </button>
          <button
            type="button"
            onClick={() => setVpnOn(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !vpnOn
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Tanpa VPN (Internet Publik)
          </button>
        </div>

        <span className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
          vpnOn ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          {vpnOn ? 'TUNNEL TERENKRIPSI' : 'AKSES DITOLAK / RAWAN'}
        </span>
      </div>

      <svg viewBox="0 0 420 112" className="w-full h-28 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="10" y="28" width="96" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="58" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Klien WFH</text>
        <text x="58" y="66" textAnchor="middle" fill={vpnOn ? '#6ee7b7' : '#94a3b8'} fontSize="8" fontFamily="monospace">
          {vpnOn ? 'wg0: 10.8.0.2' : 'IP Publik'}
        </text>

        <line
          x1="106"
          y1="55"
          x2="314"
          y2="55"
          stroke={vpnOn ? '#34d399' : '#f43f5e'}
          strokeWidth={vpnOn ? '6' : '2'}
          strokeOpacity={vpnOn ? '0.35' : '0.9'}
        />
        <line
          x1="106"
          y1="55"
          x2="314"
          y2="55"
          stroke={vpnOn ? '#34d399' : '#f43f5e'}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <rect x="138" y="20" width="144" height="24" rx="5" fill={vpnOn ? '#064e3b' : '#4c0519'} stroke={vpnOn ? '#34d399' : '#f43f5e'} strokeWidth="1.5" />
        <text x="210" y="35" textAnchor="middle" fill="#f8fafc" fontSize="8" fontFamily="monospace" fontWeight="bold">
          {vpnOn ? 'Enkapsulasi UDP :51820' : 'Terbuka di Internet Publik'}
        </text>

        <rect x="314" y="28" width="96" height="54" rx="8" fill="#0f172a" stroke={vpnOn ? '#34d399' : '#475569'} strokeWidth="2" />
        <text x="362" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">LAN Internal</text>
        <text x="362" y="66" textAnchor="middle" fill={vpnOn ? '#6ee7b7' : '#fda4af'} fontSize="8" fontFamily="monospace">
          {vpnOn ? '192.168.10.0/24' : 'Diblokir Firewall'}
        </text>
      </svg>

      <p className={`text-[11px] leading-relaxed ${vpnOn ? 'text-emerald-300' : 'text-rose-300 font-semibold'}`}>
        {vpnOn
          ? 'WireGuard membungkus seluruh paket dalam terowongan terenkripsi melewati internet publik sehingga klien WFH aman mengakses server internal.'
          : 'Tanpa VPN, admin terpaksa membuka port sensitif (SSH/Database/Proxmox) ke publik yang rawan diserang bot dan penyadapan.'}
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
    id: 'proto',
    label: '1. PPTP vs WireGuard/OpenVPN',
    dijelaskan: 'PPTP adalah protokol VPN lama (legacy) dengan enkripsi lemah yang sudah tidak aman. Industri modern menggunakan WireGuard (cepat, ringan, modern) atau OpenVPN (fleksibel & matang).',
    dianalogikan: 'PPTP seperti amplop kertas tipis yang mudah diterawang; WireGuard seperti brankas baja ringan ber-PIN modern.',
    detailInteraksi: 'WireGuard berjalan sangat efisien di port default UDP 51820.',
    aksiLabel: 'Bandingkan (PPTP ↔ WireGuard)',
    kiriA: 'PPTP (Legacy)',
    kiriB: 'WireGuard',
    kananA: 'Enkripsi Lemah',
    kananB: 'Modern & Cepat',
  },
  {
    id: 'tunnel',
    label: '2. Tunneling & Kunci Klien',
    dijelaskan: 'VPN membungkus paket jaringan internal ke dalam paket terenkripsi (enkapsulasi). Setiap klien WireGuard memiliki pasangan Public Key dan Private Key unik yang didaftarkan ke server.',
    dianalogikan: 'Seperti terowongan bawah tanah pribadi di bawah jalan raya ramai: orang di luar hanya melihat pipa tertutup tanpa tahu isi muatannya.',
    detailInteraksi: 'Jangan pernah membagikan file Private Key klien ke perangkat yang tidak berwenang.',
    aksiLabel: 'Ubah Fokus (Public ↔ Private Key)',
    kiriA: 'Public Key',
    kiriB: 'Private Key',
    kananA: 'Pasang di Server',
    kananB: 'Simpan di Klien',
  },
  {
    id: 'nat',
    label: '3. IP Forwarding & NAT',
    dijelaskan: 'Agar klien VPN bisa menjangkau jaringan LAN di belakang server VPN, kernel Linux harus mengaktifkan net.ipv4.ip_forward=1 serta aturan NAT Masquerading di firewall.',
    dianalogikan: 'Seperti satpam pintu gerbang yang meneruskan tamu ber-ID VPN masuk ke gedung kantor dan mengantar balik balasan suratnya.',
    detailInteraksi: 'Tanpa IP Forwarding, klien hanya bisa ping IP server VPN—bukan perangkat lain di LAN.',
    aksiLabel: 'Bandingkan (Forward 0 ↔ Forward 1)',
    kiriA: 'ip_forward = 0',
    kiriB: 'ip_forward = 1',
    kananA: 'Terhenti di VPS',
    kananB: 'Tembus ke LAN',
  },
  {
    id: 'usecase',
    label: '4. Remote Access vs Site-to-Site',
    dijelaskan: 'Remote Access VPN menghubungkan satu laptop/HP karyawan ke jaringan kantor. Site-to-Site VPN menghubungkan seluruh router kantor cabang ke kantor pusat secara permanen.',
    dianalogikan: 'Remote Access seperti telepon pribadi ke kantor; Site-to-Site seperti jalur tol khusus yang menyambungkan dua gedung sekaligus.',
    detailInteraksi: 'Gunakan traceroute untuk membuktikan trafik sudah melewati jalur IP tunnel VPN.',
    aksiLabel: 'Bandingkan (Remote ↔ Site-to-Site)',
    kiriA: 'Remote Access',
    kiriB: 'Site-to-Site',
    kananA: '1 Klien → LAN',
    kananB: 'LAN ↔ LAN',
  },
];

export const KonsepIntiXII05: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('proto');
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
