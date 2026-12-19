import React, { useState } from 'react';
import {
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Network,
  Server,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
} from 'lucide-react';

// ============================================================================
// 1. ANIMASI PEMANTIK MASALAH: 1 Server vs Banyak Pengguna (GUI vs CLI)
// ============================================================================
export function PemantikServerAnim() {
  const [mode, setMode] = useState<'gui' | 'cli'>('gui');
  const isGui = mode === 'gui';

  const ramPercent = isGui ? 82 : 18;
  const cpuPercent = isGui ? 68 : 22;

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-slate-950/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono font-bold text-amber-300">
          SIMULASI INTERAKTIF • 1 Server Melayani Banyak Pengguna
        </div>
        <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 gap-1">
          <button
            type="button"
            onClick={() => setMode('gui')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
              isGui
                ? 'bg-rose-500/20 border border-rose-400/50 text-rose-200'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            <Monitor size={13} /> Mode GUI (Desktop)
          </button>
          <button
            type="button"
            onClick={() => setMode('cli')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
              !isGui
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            <Terminal size={13} /> Mode CLI (Server)
          </button>
        </div>
      </div>

      {/* Visual SVG Aliran Trafik */}
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-4 items-center">
        <svg viewBox="0 0 360 150" className="w-full h-auto rounded-xl bg-slate-900/70 border border-slate-800 p-2">
          {/* Pengguna kiri */}
          {[28, 75, 122].map((y, idx) => (
            <g key={y}>
              <rect x="14" y={y - 14} width="66" height="28" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="47" y={y + 4} textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="monospace">
                User {idx + 1}
              </text>
              {/* Jalur trafik */}
              <line
                x1="82"
                y1={y}
                x2="210"
                y2="75"
                stroke={isGui ? '#fb7185' : '#34d399'}
                strokeWidth="2"
                strokeDasharray="6 6"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="24"
                  to="0"
                  dur={isGui ? '2.4s' : '0.8s'}
                  repeatCount="indefinite"
                />
              </line>
            </g>
          ))}

          {/* Titik Server */}
          <rect
            x="212"
            y="24"
            width="134"
            height="102"
            rx="12"
            fill="#020617"
            stroke={isGui ? '#fb7185' : '#34d399'}
            strokeWidth="2"
          />
          <text x="279" y="48" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            {isGui ? 'OS DESKTOP (GUI)' : 'DEBIAN SERVER (CLI)'}
          </text>
          <text x="279" y="68" textAnchor="middle" fill={isGui ? '#fda4af' : '#6ee7b7'} fontSize="10" fontFamily="monospace">
            {isGui ? 'Sibuk merender jendela' : 'Fokus layani request'}
          </text>
          <text x="279" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            {isGui ? 'Antrean: LAMBAT (420 ms)' : 'Antrean: CEPAT (12 ms)'}
          </text>
          <circle cx="279" cy="110" r="5" fill={isGui ? '#fb7185' : '#34d399'}>
            <animate
              attributeName="opacity"
              values="1;0.3;1"
              dur={isGui ? '1.6s' : '0.5s'}
              repeatCount="indefinite"
            />
          </circle>
        </svg>

        {/* Meteran Beban Resource */}
        <div className="space-y-3 rounded-xl bg-slate-900/70 border border-slate-800 p-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Pemakaian RAM</span>
              <span className={isGui ? 'text-rose-300 font-bold' : 'text-emerald-300 font-bold'}>
                {ramPercent}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-500 ${isGui ? 'bg-rose-500' : 'bg-emerald-400'}`}
                style={{ width: `${ramPercent}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-300">Beban CPU</span>
              <span className={isGui ? 'text-amber-300 font-bold' : 'text-emerald-300 font-bold'}>
                {cpuPercent}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-500 ${isGui ? 'bg-amber-400' : 'bg-emerald-400'}`}
                style={{ width: `${cpuPercent}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-300 leading-relaxed pt-1">
            {isGui ? (
              <>
                Pada <strong className="text-rose-300">Mode GUI</strong>, sebagian besar RAM &amp; CPU habis hanya untuk menggambar ikon, wallpaper, dan animasi desktop. Ruang untuk melayani ratusan pengguna jadi sempit.
              </>
            ) : (
              <>
                Pada <strong className="text-emerald-300">Mode CLI</strong>, tidak ada beban grafis. Hampir 100% RAM &amp; CPU fokus melayani permintaan pengguna secara cepat dan stabil 24/7.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. KONSEP INTI MENDALAM (6 ASPEK TP: JELASKAN, GAMBARKAN, ANALOGI, ANIMASI)
// ============================================================================
type AspectKey = 'cpu' | 'ram' | 'storage' | 'nic' | 'os' | 'ip';

const ASPECT_TABS: { id: AspectKey; label: string; icon: React.ReactNode }[] = [
  { id: 'cpu', label: 'CPU', icon: <Cpu size={14} /> },
  { id: 'ram', label: 'RAM', icon: <MemoryStick size={14} /> },
  { id: 'storage', label: 'Storage', icon: <HardDrive size={14} /> },
  { id: 'nic', label: 'NIC', icon: <Network size={14} /> },
  { id: 'os', label: 'GUI vs CLI', icon: <Server size={14} /> },
  { id: 'ip', label: 'IP Lokal Unik', icon: <Network size={14} /> },
];

export function KonsepIntiModul01({ noAbsen = 1 }: { noAbsen?: number }) {
  const [active, setActive] = useState<AspectKey>('cpu');
  const [cpuPulse, setCpuPulse] = useState(true);
  const [ramPowerOn, setRamPowerOn] = useState(true);
  const [ipConflict, setIpConflict] = useState(false);

  const absen = Math.min(254, Math.max(1, noAbsen || 1));

  return (
    <div className="space-y-4">
      {/* Tab Selector 6 Aspek TP */}
      <div className="flex flex-wrap gap-2">
        {ASPECT_TABS.map((t) => {
          const isAct = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition ${
                isAct
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Konten Aspek Aktif */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 space-y-4">
        {active === 'cpu' && (
          <div className="grid md:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="text-sm font-extrabold text-white">CPU (Central Processing Unit)</div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300">Dijelaskan:</span> CPU adalah otak pemroses yang menjalankan seluruh perintah sistem operasi, menghitung permintaan pengguna, dan mengatur kerja komponen lain.
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-amber-300">Dianalogikan:</span> Seperti <strong>koki utama di dapur restoran</strong>. Semakin banyak <em>core</em> CPU, semakin banyak koki yang bisa memasak pesanan pelanggan secara bersamaan tanpa antre panjang.
              </div>
              <button
                type="button"
                onClick={() => setCpuPulse((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-cyan-200 inline-flex items-center gap-1.5 hover:border-cyan-400/60"
              >
                {cpuPulse ? <RotateCcw size={12} /> : <Play size={12} />}
                {cpuPulse ? 'Jeda Animasi Proses' : 'Jalankan Animasi Proses'}
              </button>
            </div>
            <svg viewBox="0 0 280 140" className="w-full rounded-xl bg-slate-900/70 border border-slate-800">
              <rect x="20" y="52" width="54" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="47" y="74" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="monospace">Instruksi</text>
              <line x1="74" y1="70" x2="108" y2="70" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 5">
                {cpuPulse && <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.7s" repeatCount="indefinite" />}
              </line>
              <rect x="108" y="34" width="66" height="72" rx="12" fill="#020617" stroke="#22d3ee" strokeWidth="2" />
              <text x="141" y="66" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace">CPU</text>
              <text x="141" y="84" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">Multi-Core</text>
              <line x1="174" y1="70" x2="206" y2="70" stroke="#34d399" strokeWidth="2" strokeDasharray="5 5">
                {cpuPulse && <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.7s" repeatCount="indefinite" />}
              </line>
              <rect x="206" y="52" width="54" height="36" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
              <text x="233" y="74" textAnchor="middle" fill="#d1fae5" fontSize="10" fontFamily="monospace">Hasil</text>
            </svg>
          </div>
        )}

        {active === 'ram' && (
          <div className="grid md:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="text-sm font-extrabold text-white">RAM (Random Access Memory)</div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300">Dijelaskan:</span> RAM adalah memori kerja sementara berkecepatan sangat tinggi. Semua layanan server yang sedang aktif disimpan di sini, tetapi isinya <strong>hilang</strong> saat listrik mati (<em>volatile</em>).
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-amber-300">Dianalogikan:</span> Seperti <strong>meja kerja</strong>. Semakin luas mejanya, semakin banyak berkas yang bisa dibuka bersamaan tanpa bolak-balik ke lemari.
              </div>
              <button
                type="button"
                onClick={() => setRamPowerOn((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  ramPowerOn
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                }`}
              >
                {ramPowerOn ? 'Simulasikan Listrik Mati' : 'Nyalakan Listrik Kembali'}
              </button>
            </div>
            <svg viewBox="0 0 280 140" className="w-full rounded-xl bg-slate-900/70 border border-slate-800">
              <rect x="30" y="34" width="220" height="72" rx="10" fill="#020617" stroke={ramPowerOn ? '#34d399' : '#475569'} strokeWidth="2" />
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={48 + i * 48}
                  y="52"
                  width="38"
                  height="36"
                  rx="6"
                  fill={ramPowerOn ? '#10b981' : '#1e293b'}
                  opacity={ramPowerOn ? 0.85 : 0.4}
                >
                  {ramPowerOn && (
                    <animate attributeName="opacity" values="0.9;0.45;0.9" dur={`${1 + i * 0.25}s`} repeatCount="indefinite" />
                  )}
                </rect>
              ))}
              <text x="140" y="124" textAnchor="middle" fill={ramPowerOn ? '#6ee7b7' : '#fda4af'} fontSize="10" fontFamily="monospace">
                {ramPowerOn ? 'Listrik ON: Data aktif tersimpan di RAM' : 'Listrik OFF: Isi RAM langsung kosong!'}
              </text>
            </svg>
          </div>
        )}

        {active === 'storage' && (
          <div className="grid md:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="text-sm font-extrabold text-white">Storage (SSD / HDD / NVMe)</div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300">Dijelaskan:</span> Storage menyimpan sistem operasi (Debian 12), file website, database, dan log secara <strong>permanen</strong> (<em>non-volatile</em>) walaupun server dimatikan.
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-amber-300">Dianalogikan:</span> Seperti <strong>lemari arsip besi</strong>. Data tidak hilang saat lampu padam, namun aksesnya lebih lambat dibandingkan mengambil langsung di atas meja (RAM).
              </div>
            </div>
            <svg viewBox="0 0 280 140" className="w-full rounded-xl bg-slate-900/70 border border-slate-800">
              <rect x="65" y="24" width="150" height="92" rx="10" fill="#020617" stroke="#38bdf8" strokeWidth="2" />
              {[42, 66, 90].map((y, idx) => (
                <g key={y}>
                  <rect x="82" y={y} width="116" height="16" rx="4" fill="#0f172a" stroke="#0284c7" strokeWidth="1" />
                  <circle cx="94" cy={y + 8} r="3" fill="#38bdf8">
                    <animate attributeName="opacity" values="1;0.2;1" dur={`${1.2 + idx * 0.3}s`} repeatCount="indefinite" />
                  </circle>
                  <text x="148" y={y + 11} textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="monospace">
                    {idx === 0 ? 'OS Debian 12' : idx === 1 ? 'File & Database' : 'Log & Backup'}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}

        {active === 'nic' && (
          <div className="grid md:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="text-sm font-extrabold text-white">NIC (Network Interface Card)</div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300">Dijelaskan:</span> Kartu jaringan yang menjadi jembatan fisik antara server dengan kabel LAN/Wi-Fi. Di Debian 12, perangkat ini dikenali dengan nama seperti <code>enp0s3</code> atau <code>eth0</code>.
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-amber-300">Dianalogikan:</span> Seperti <strong>pintu gerbang keluar-masuk barang</strong> di sebuah gedung. Tanpa NIC, server sebagus apa pun tidak bisa berkomunikasi dengan klien.
              </div>
            </div>
            <svg viewBox="0 0 280 140" className="w-full rounded-xl bg-slate-900/70 border border-slate-800">
              <rect x="18" y="42" width="76" height="56" rx="10" fill="#020617" stroke="#38bdf8" strokeWidth="2" />
              <text x="56" y="74" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="monospace">Server</text>
              <rect x="116" y="50" width="48" height="40" rx="6" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
              <text x="140" y="74" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="bold" fontFamily="monospace">NIC</text>
              <line x1="94" y1="70" x2="116" y2="70" stroke="#22d3ee" strokeWidth="2" />
              <line x1="164" y1="70" x2="220" y2="70" stroke="#34d399" strokeWidth="2" strokeDasharray="5 5">
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.9s" repeatCount="indefinite" />
              </line>
              <rect x="218" y="46" width="46" height="48" rx="8" fill="#020617" stroke="#34d399" strokeWidth="2" />
              <text x="241" y="74" textAnchor="middle" fill="#d1fae5" fontSize="9.5" fontFamily="monospace">Switch</text>
            </svg>
          </div>
        )}

        {active === 'os' && (
          <div className="space-y-3">
            <div className="text-sm font-extrabold text-white">OS Desktop (GUI) vs OS Server (CLI)</div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-rose-500/30 bg-slate-900/70 p-4 space-y-1.5">
                <div className="font-bold text-rose-300">OS Desktop (GUI)</div>
                <p className="text-slate-300 leading-relaxed">
                  Cocok untuk pemakaian pribadi (mengetik, desain, browser). Menggunakan layar grafis berat sehingga banyak RAM/CPU terpakai hanya untuk tampilan.
                </p>
                <p className="text-amber-200/90"><strong>Analogi:</strong> Mobil keluarga lengkap dengan TV &amp; sofa nyaman.</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-slate-900/70 p-4 space-y-1.5">
                <div className="font-bold text-emerald-300">OS Server (CLI — Debian 12)</div>
                <p className="text-slate-300 leading-relaxed">
                  Dirancang melayani banyak klien 24/7. Berbasis teks (terminal) sehingga ringan, cepat, stabil, dan lebih mudah diotomasi dari jarak jauh.
                </p>
                <p className="text-amber-200/90"><strong>Analogi:</strong> Truk logistik khusus angkut muatan maksimal.</p>
              </div>
            </div>
          </div>
        )}

        {active === 'ip' && (
          <div className="grid md:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="text-sm font-extrabold text-white">IP Lokal Unik (192.168.10.&lt;absen&gt;)</div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-300">Dijelaskan:</span> Setiap server di lab wajib memakai alamat IP unik sesuai nomor absen (saat ini: <code className="text-emerald-300 font-bold">192.168.10.{absen}</code>). Bagian <code>192.168.10.0</code> adalah <strong>Network</strong>, angka terakhir adalah <strong>Host</strong>, dan <code>.254</code> adalah <strong>Gateway</strong>.
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-amber-300">Dianalogikan:</span> Seperti <strong>nomor rumah di satu komplek perumahan</strong>. Jika dua rumah bernomor sama, kurir paket (data) akan bingung!
              </div>
              <button
                type="button"
                onClick={() => setIpConflict((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  ipConflict
                    ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                    : 'bg-slate-900 border-slate-700 text-cyan-200 hover:border-cyan-400/60'
                }`}
              >
                {ipConflict ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                {ipConflict ? 'Perbaiki IP Bentrok' : 'Simulasikan IP Bentrok'}
              </button>
            </div>
            <svg viewBox="0 0 280 145" className="w-full rounded-xl bg-slate-900/70 border border-slate-800">
              <rect x="14" y="18" width="96" height="50" rx="8" fill="#020617" stroke={ipConflict ? '#fb7185' : '#34d399'} strokeWidth="2" />
              <text x="62" y="40" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace">Siswa A</text>
              <text x="62" y="56" textAnchor="middle" fill={ipConflict ? '#fda4af' : '#6ee7b7'} fontSize="9" fontFamily="monospace">
                192.168.10.{absen}
              </text>

              <rect x="170" y="18" width="96" height="50" rx="8" fill="#020617" stroke={ipConflict ? '#fb7185' : '#38bdf8'} strokeWidth="2" />
              <text x="218" y="40" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace">Siswa B</text>
              <text x="218" y="56" textAnchor="middle" fill={ipConflict ? '#fda4af' : '#7dd3fc'} fontSize="9" fontFamily="monospace">
                192.168.10.{ipConflict ? absen : absen === 254 ? 253 : absen + 1}
              </text>

              <rect x="75" y="96" width="130" height="34" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="1.5" />
              <text x="140" y="117" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontFamily="monospace">
                Gateway: .254
              </text>

              <line x1="62" y1="68" x2="115" y2="96" stroke={ipConflict ? '#fb7185' : '#34d399'} strokeWidth="2" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <line x1="218" y1="68" x2="165" y2="96" stroke={ipConflict ? '#fb7185' : '#38bdf8'} strokeWidth="2" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />
              </line>

              {ipConflict && (
                <text x="140" y="88" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  DUPLICATE IP! Koneksi putus
                </text>
              )}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
