import React, { useState } from 'react';

export const PemantikIpRepoAnim: React.FC = () => {
  const [ipMode, setIpMode] = useState<'dhcp' | 'static'>('dhcp');
  const [reboots, setReboots] = useState<number>(0);
  const [osMode, setOsMode] = useState<'debian' | 'ubuntu'>('debian');

  const dhcpPool = ['192.168.10.42', '192.168.10.77', '192.168.10.105', '192.168.10.19'];
  const currentIp = ipMode === 'static' ? '192.168.10.10' : dhcpPool[reboots % dhcpPool.length];
  const isBroken = ipMode === 'dhcp' && reboots > 0;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => { setIpMode('dhcp'); setReboots(0); }}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              ipMode === 'dhcp'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Server Pakai IP Dinamis (DHCP)
          </button>
          <button
            type="button"
            onClick={() => { setIpMode('static'); setReboots(0); }}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
              ipMode === 'static'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Server Pakai IP Statis
          </button>
        </div>

        <button
          type="button"
          onClick={() => setReboots((prev) => prev + 1)}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 text-xs font-bold hover:bg-cyan-500/30 transition"
        >
          Simulasikan Restart Server ({reboots}×)
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 280 115" className="w-full h-28 rounded-lg bg-slate-900/80 border border-slate-800">
          <rect x="12" y="28" width="84" height="58" rx="8" fill="#0f172a" stroke={isBroken ? '#fb7185' : '#34d399'} strokeWidth="2" />
          <text x="54" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">SERVER</text>
          <text x="54" y="68" textAnchor="middle" fill={isBroken ? '#fb7185' : '#38bdf8'} fontSize="8.5" fontFamily="monospace">
            {currentIp}
          </text>

          <line
            x1="96"
            y1="57"
            x2="180"
            y2="57"
            stroke={isBroken ? '#fb7185' : '#34d399'}
            strokeWidth="2.5"
            strokeDasharray={isBroken ? '4 5' : 'none'}
          />
          <text x="138" y="47" textAnchor="middle" fill={isBroken ? '#fb7185' : '#34d399'} fontSize="8" fontWeight="bold">
            {isBroken ? 'PUTUS!' : 'TERHUBUNG'}
          </text>

          <rect x="180" y="28" width="88" height="58" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="224" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">KLIEN</text>
          <text x="224" y="66" textAnchor="middle" fill="#94a3b8" fontSize="7.5">Mencari ke:</text>
          <text x="224" y="77" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">
            {ipMode === 'static' ? '192.168.10.10' : '192.168.10.42'}
          </text>
        </svg>

        <div className="space-y-2 text-xs">
          <div className={`font-bold ${isBroken ? 'text-rose-300' : 'text-emerald-300'}`}>
            {isBroken
              ? 'Masalah: IP server berubah setelah restart! Klien gagal terhubung ke alamat lama.'
              : ipMode === 'static'
              ? 'Stabil: Alamat server selalu tetap meski di-restart berkali-kali.'
              : 'Normal sementara — coba tekan tombol Restart Server untuk melihat risikonya.'}
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-slate-400">Lihat lokasi file:</span>
            <button
              type="button"
              onClick={() => setOsMode(osMode === 'debian' ? 'ubuntu' : 'debian')}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-[11px]"
            >
              {osMode === 'debian' ? 'Debian 12' : 'Ubuntu CLI'} (ganti)
            </button>
          </div>
          <p className="font-mono text-[11px] text-slate-300 bg-slate-900 border border-slate-800 rounded-md px-2.5 py-1.5">
            {osMode === 'debian'
              ? '/etc/network/interfaces'
              : '/etc/netplan/00-installer-config.yaml'}
          </p>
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
  kiriA: string;
  kiriB: string;
  kananA: string;
  kananB: string;
}

const ASPEK_LIST: AspekItem[] = [
  {
    id: 'statis',
    label: '1. IP Statis vs Dinamis',
    dijelaskan: 'Komputer klien cocok memakai IP dinamis (DHCP) karena hanya meminta layanan. Sebaliknya, server wajib memakai IP statis agar layanan web, DNS, dan SSH selalu dapat diakses di alamat yang sama.',
    dianalogikan: 'Seperti toko atau kantor layanan publik: alamat gedungnya harus tetap agar pelanggan selalu bisa menemukannya tanpa menebak-nebak.',
    detailInteraksi: 'IP statis ditentukan manual bersama Netmask, Gateway, dan alamat DNS.',
    aksiLabel: 'Bandingkan (DHCP ↔ Statis)',
    kiriA: 'DHCP (Acak)',
    kiriB: 'Statis (Tetap)',
    kananA: 'Klien Biasa',
    kananB: 'Server Utama',
  },
  {
    id: 'config',
    label: '2. File Konfigurasi',
    dijelaskan: 'Di Debian 12 CLI, IP statis diatur melalui /etc/network/interfaces. Di Ubuntu Server CLI, konfigurasi jaringan memakai file YAML di dalam folder /etc/netplan/.',
    dianalogikan: 'Seperti buku alamat resmi server: berbeda distro hanya berbeda format formulirnya, tetapi data IP, Gateway, dan DNS tetap sama.',
    detailInteraksi: 'Setelah mengubah konfigurasi jaringan, layanan jaringan harus diterapkan ulang agar IP baru aktif.',
    aksiLabel: 'Ganti Distro (Debian ↔ Ubuntu)',
    kiriA: 'interfaces',
    kiriB: 'netplan .yaml',
    kananA: 'Debian 12',
    kananB: 'Ubuntu CLI',
  },
  {
    id: 'apt',
    label: '3. Repositori APT',
    dijelaskan: 'APT adalah manajer paket resmi Debian & Ubuntu. Daftar alamat server penyedia paket disimpan di /etc/apt/sources.list. apt update menyegarkan daftar katalog paket, sedangkan apt upgrade memperbarui aplikasi terpasang.',
    dianalogikan: 'Seperti toko aplikasi resmi: apt update mengunduh katalog harga terbaru, sedangkan apt upgrade mengunduh pembaruan aplikasinya.',
    detailInteraksi: 'Selalu jalankan pembaruan katalog paket sebelum memasang layanan baru agar dependensi tidak gagal.',
    aksiLabel: 'Lihat Tahap (update ↔ upgrade)',
    kiriA: 'apt update',
    kiriB: 'apt upgrade',
    kananA: 'Segar Katalog',
    kananB: 'Perbarui Paket',
  },
  {
    id: 'diag',
    label: '4. Diagnostik Jaringan',
    dijelaskan: 'Setelah mengatur IP dan repositori, teknisi memverifikasi koneksi dengan tiga perintah kunci: ip a (cek IP aktif), ping (uji keterjangkauan gateway/internet), dan ss -tlnp (cek port layanan yang sedang mendengarkan).',
    dianalogikan: 'Seperti memeriksa listrik rumah: cek colokan terpasang (ip a), tes arus menyala (ping), dan pastikan lampu ruangan aktif (ss).',
    detailInteraksi: 'Jika ping ke IP berhasil tetapi gagal ke domain, masalah biasanya ada pada pengaturan DNS.',
    aksiLabel: 'Geser Cek (IP ↔ Port)',
    kiriA: 'ip a / ping',
    kiriB: 'ss -tlnp',
    kananA: 'Cek Jalur',
    kananB: 'Cek Port Aktif',
  },
];

export const KonsepIntiModul06: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('statis');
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
