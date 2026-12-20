import React, { useState } from 'react';

type ProtoMode = 'ftp' | 'sftp' | 'smb';

const PROTO_INFO: Record<ProtoMode, { label: string; port: string; secure: boolean; badge: string; packet: string; note: string; client: string }> = {
  ftp: {
    label: 'FTP (ProFTPD)',
    port: 'Port 21 / 20',
    secure: false,
    badge: 'TEKS POLOS (RENTAN)',
    packet: 'USER staf | PASS rahasia',
    note: 'FTP klasik memisahkan kanal perintah (21) dan data (20), namun mengirim kredensial tanpa enkripsi. Wajib gunakan chroot jail.',
    client: 'FileZilla / FTP Client',
  },
  sftp: {
    label: 'SFTP (OpenSSH)',
    port: 'Port 22 (SSH)',
    secure: true,
    badge: 'TERENKRIPSI (AMAN)',
    packet: 'SSH-2.0 Tunnel: 8xL#m2Q9...',
    note: 'SFTP berjalan di atas terowongan OpenSSH sehingga seluruh login dan transfer berkas terenkripsi penuh tanpa perlu port tambahan.',
    client: 'WinSCP / FileZilla SFTP',
  },
  smb: {
    label: 'Samba (SMB)',
    port: 'Port 445',
    secure: true,
    badge: 'LINTAS OS (WIN ↔ LINUX)',
    packet: '\\\\192.168.10.1\\data-lab',
    note: 'Samba menghubungkan direktori Linux langsung ke File Explorer Windows dengan pembagian hak akses Read-Only / Read-Write per divisi.',
    client: 'Windows Explorer / Linux',
  },
};

export const PemantikFileServerAnim: React.FC = () => {
  const [proto, setProto] = useState<ProtoMode>('ftp');
  const cur = PROTO_INFO[proto];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(['ftp', 'sftp', 'smb'] as ProtoMode[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProto(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
                proto === p
                  ? p === 'ftp'
                    ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                    : 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {PROTO_INFO[p].label}
            </button>
          ))}
        </div>

        <span
          className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
            cur.secure
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
          }`}
        >
          {cur.badge}
        </span>
      </div>

      <svg viewBox="0 0 420 104" className="w-full h-28 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="14" y="26" width="106" height="52" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="67" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Klien</text>
        <text x="67" y="64" textAnchor="middle" fill="#94a3b8" fontSize="8">{cur.client}</text>

        <line
          x1="120"
          y1="52"
          x2="300"
          y2="52"
          stroke={cur.secure ? '#34d399' : '#f43f5e'}
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />

        <rect
          x="136"
          y="20"
          width="148"
          height="26"
          rx="5"
          fill={cur.secure ? '#064e3b' : '#4c0519'}
          stroke={cur.secure ? '#34d399' : '#f43f5e'}
          strokeWidth="1.5"
        />
        <text x="210" y="36" textAnchor="middle" fill="#f8fafc" fontSize="8" fontFamily="monospace" fontWeight="bold">
          {cur.packet}
        </text>
        <text x="210" y="72" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontFamily="monospace">
          {cur.port}
        </text>

        <rect x="300" y="26" width="106" height="52" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
        <text x="353" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">File Server</text>
        <text x="353" y="64" textAnchor="middle" fill="#d8b4fe" fontSize="8" fontFamily="monospace">
          {proto === 'ftp' ? 'ProFTPD' : proto === 'sftp' ? 'OpenSSH' : 'Samba (smbd)'}
        </text>
      </svg>

      <p className={`text-[11px] leading-relaxed ${cur.secure ? 'text-slate-300' : 'text-rose-300 font-semibold'}`}>
        {cur.note}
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
    id: 'ftp',
    label: '1. FTP & chroot jail',
    dijelaskan: 'FTP (File Transfer Protocol) memakai port 21 untuk perintah dan port 20 untuk data. Fitur chroot jail mengunci akun pengguna di dalam direktori home miliknya agar tidak dapat melihat file sistem server lain.',
    dianalogikan: 'Seperti kurir paket yang hanya diberi akses ke ruang loker miliknya sendiri dan tidak diizinkan masuk ke ruang brankas kantor.',
    detailInteraksi: 'Karena FTP klasik mengirim password dalam teks polos, hindari penggunaannya di jaringan publik tanpa enkripsi.',
    aksiLabel: 'Bandingkan (Tanpa chroot ↔ chroot jail)',
    kiriA: 'Akses Bebas /',
    kiriB: 'chroot jail',
    kananA: 'Rawan Intip',
    kananB: 'Terkunci Aman',
  },
  {
    id: 'sftp',
    label: '2. SFTP (SSH)',
    dijelaskan: 'SFTP (SSH File Transfer Protocol) berjalan langsung di atas protokol SSH (port 22). Seluruh proses login, navigasi folder, dan pengiriman berkas dienkripsi secara otomatis.',
    dianalogikan: 'Seperti mengirim dokumen rahasia lewat mobil lapis baja tertutup rapat, bukan membawanya di keranjang sepeda terbuka.',
    detailInteraksi: 'Jika OpenSSH sudah aktif di server Debian, SFTP biasanya sudah langsung siap digunakan.',
    aksiLabel: 'Bandingkan (FTP ↔ SFTP)',
    kiriA: 'FTP :21',
    kiriB: 'SFTP :22',
    kananA: 'Plaintext',
    kananB: 'SSH Encrypted',
  },
  {
    id: 'samba',
    label: '3. Samba (SMB)',
    dijelaskan: 'Samba mengimplementasikan protokol SMB/CIFS agar direktori server Linux dapat dibuka langsung sebagai folder berbagi di Windows File Explorer maupun macOS.',
    dianalogikan: 'Seperti papan tulis bersama lintas divisi yang bisa dibuka dengan mudah oleh pengguna Windows maupun Linux dalam satu ruangan.',
    detailInteraksi: 'Seluruh definisi share folder dan hak akses diatur pada berkas /etc/samba/smb.conf.',
    aksiLabel: 'Ubah Fokus (Konfigurasi ↔ Validasi)',
    kiriA: 'smb.conf',
    kiriB: 'testparm -s',
    kananA: 'Atur Share',
    kananB: 'Cek Sintaks',
  },
  {
    id: 'rorw',
    label: '4. Hak Akses RO / RW',
    dijelaskan: 'Pembagian hak akses Read-Only (RO) dan Read-Write (RW) menjaga integritas data perusahaan. Divisi umum hanya diberi izin baca (RO), sedangkan admin/pemilik data diberi izin ubah dan hapus (RW).',
    dianalogikan: 'Seperti papan pengumuman kaca di sekolah: semua siswa boleh membaca (RO), tetapi hanya guru/admin yang memegang kunci untuk mengganti isi (RW).',
    detailInteraksi: 'Kombinasikan parameter read only / valid users di Samba dengan izin chown/chmod Linux.',
    aksiLabel: 'Bandingkan (Read-Only ↔ Read-Write)',
    kiriA: 'Read-Only',
    kiriB: 'Read-Write',
    kananA: 'Hanya Baca',
    kananB: 'Baca & Tulis',
  },
];

export const KonsepIntiModul11: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('ftp');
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
