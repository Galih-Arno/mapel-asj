import React, { useState } from 'react';

export const PemantikSshAnim: React.FC = () => {
  const [mode, setMode] = useState<'telnet' | 'ssh'>('telnet');
  const isSsh = mode === 'ssh';

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('telnet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !isSsh
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Telnet (Port 23)
          </button>
          <button
            type="button"
            onClick={() => setMode('ssh')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              isSsh
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            OpenSSH (Port 22)
          </button>
        </div>

        <span
          className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
            isSsh
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
          }`}
        >
          {isSsh ? 'TERENKRIPSI (AMAN)' : 'TEKS POLOS (BAHAYA)'}
        </span>
      </div>

      <svg viewBox="0 0 420 120" className="w-full h-32 rounded-lg bg-slate-900 border border-slate-800">
        {/* Admin Client */}
        <rect x="16" y="34" width="90" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="61" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Laptop Admin</text>
        <text x="61" y="72" textAnchor="middle" fill="#94a3b8" fontSize="9">Client</text>

        {/* Link */}
        <line
          x1="106"
          y1="60"
          x2="314"
          y2="60"
          stroke={isSsh ? '#34d399' : '#f43f5e'}
          strokeWidth="3"
          strokeDasharray="6 4"
        />

        {/* Packet Box in middle */}
        <rect
          x="148"
          y="18"
          width="124"
          height="30"
          rx="6"
          fill={isSsh ? '#064e3b' : '#4c0519'}
          stroke={isSsh ? '#34d399' : '#f43f5e'}
          strokeWidth="1.5"
        />
        <text x="210" y="36" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="monospace" fontWeight="bold">
          {isSsh ? '9fK2$xP8!qL0...' : 'pass: admin123'}
        </text>

        {/* Sniffer Icon below */}
        <rect x="158" y="76" width="104" height="32" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
        <text x="210" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="bold">Penyadap (Sniffer)</text>
        <text
          x="210"
          y="102"
          textAnchor="middle"
          fill={isSsh ? '#34d399' : '#fda4af'}
          fontSize="8"
          fontFamily="monospace"
        >
          {isSsh ? 'Teks acak, tidak terbaca' : 'Password langsung bocor!'}
        </text>

        {/* Server */}
        <rect x="314" y="34" width="90" height="52" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
        <text x="359" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Debian Server</text>
        <text x="359" y="72" textAnchor="middle" fill="#94a3b8" fontSize="9">
          {isSsh ? 'Port 22 / Custom' : 'Port 23'}
        </text>
      </svg>

      <p className={`text-[11px] leading-relaxed ${isSsh ? 'text-emerald-300' : 'text-rose-300 font-semibold'}`}>
        {isSsh
          ? 'SSH membungkus perintah dan password dalam terowongan terenkripsi sehingga penyadap di jaringan hanya melihat karakter acak.'
          : 'Telnet mengirim username dan password sebagai teks polos (plaintext). Siapa pun di jaringan yang sama bisa menyadapnya.'}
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
    id: 'openssh',
    label: '1. Layanan OpenSSH',
    dijelaskan: 'OpenSSH adalah layanan remote server terenkripsi yang menggantikan Telnet. Seluruh pengaturan server SSH berada di file /etc/ssh/sshd_config dan dikelola lewat systemd.',
    dianalogikan: 'Seperti mengirim surat penting di dalam brankas terkunci dibanding menuliskannya di kartu pos terbuka.',
    detailInteraksi: 'Setiap perubahan pada sshd_config baru berlaku setelah layanan ssh di-restart atau di-reload.',
    aksiLabel: 'Bandingkan (Telnet ↔ OpenSSH)',
    kiriA: 'Telnet :23',
    kiriB: 'OpenSSH :22',
    kananA: 'Plaintext',
    kananB: 'Terenkripsi',
  },
  {
    id: 'hardening',
    label: '2. SSH Hardening Dasar',
    dijelaskan: 'Penguatan keamanan SSH meliputi mengganti port default (22) untuk mengurangi serangan bot otomatis dan menonaktifkan PermitRootLogin agar penyerang tidak bisa langsung menebak password root.',
    dianalogikan: 'Seperti memindahkan pintu ruang server ke jalur khusus dan mewajibkan staf masuk lewat pintu resepsionis sebelum meminta izin admin.',
    detailInteraksi: 'Selalu pastikan ada akun biasa dengan akses sudo sebelum mematikan login root.',
    aksiLabel: 'Lihat Efek (Default ↔ Hardened)',
    kiriA: 'Port 22 + root',
    kiriB: 'Port 2222',
    kananA: 'Target Bot',
    kananB: 'PermitRoot no',
  },
  {
    id: 'keyauth',
    label: '3. SSH Key-Based Auth',
    dijelaskan: 'Autentikasi berbasis kunci menggunakan pasangan Public Key (disimpan di server: ~/.ssh/authorized_keys) dan Private Key (disimpan aman di laptop admin dengan izin chmod 600).',
    dianalogikan: 'Seperti gembok (public key) yang dipasang di pintu server dan kunci fisik unik (private key) yang hanya Anda pegang.',
    detailInteraksi: 'Jauh lebih kebal terhadap serangan tebak password (brute-force) dibanding kata sandi biasa.',
    aksiLabel: 'Tukar Sisi (Private ↔ Public)',
    kiriA: 'Private Key',
    kiriB: 'Public Key',
    kananA: 'Simpan di Client',
    kananB: 'Simpan di Server',
  },
  {
    id: 'backup',
    label: '4. Snapshot & Backup',
    dijelaskan: 'Sebelum mengubah konfigurasi penting, admin membuat snapshot VM untuk rollback cepat. Untuk arsip berkas konfigurasi seperti /etc, gunakan perintah tar atau rsync secara berkala.',
    dianalogikan: 'Seperti menyimpan titik simpan (save point) di game sebelum melawan bos agar bisa kembali jika terjadi kesalahan.',
    detailInteraksi: 'Snapshot VM bukan pengganti backup jangka panjang di penyimpanan terpisah.',
    aksiLabel: 'Bandingkan (Snapshot ↔ tar/rsync)',
    kiriA: 'Snapshot VM',
    kiriB: 'tar / rsync',
    kananA: 'Rollback Cepat',
    kananB: 'Arsip Berkas',
  },
];

export const KonsepIntiModul08: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('openssh');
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
