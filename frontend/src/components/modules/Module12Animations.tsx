import React, { useState } from 'react';

type StatusCode = 200 | 403 | 404 | 500;

const STATUS_INFO: Record<StatusCode, { label: string; color: string; bg: string; desc: string; fix: string }> = {
  200: {
    label: '200 OK',
    color: '#34d399',
    bg: '#064e3b',
    desc: 'Permintaan berhasil. Server menemukan berkas halaman web dan mengirimkannya ke browser.',
    fix: 'Tidak ada gangguan — layanan web berjalan normal.',
  },
  403: {
    label: '403 Forbidden',
    color: '#fbbf24',
    bg: '#451a03',
    desc: 'Halaman ada, tetapi server menolak akses karena izin file/folder (chmod/chown) atau konfigurasi Virtual Host melarangnya.',
    fix: 'Periksa hak akses DocumentRoot (/var/www/...) dan direktif Require all granted.',
  },
  404: {
    label: '404 Not Found',
    color: '#f87171',
    bg: '#450a0a',
    desc: 'URL atau berkas yang diminta browser tidak ditemukan di dalam direktori DocumentRoot server.',
    fix: 'Cek salah ketik nama berkas atau jalur DocumentRoot pada Virtual Host.',
  },
  500: {
    label: '500 Internal Error',
    color: '#fb7185',
    bg: '#4c0519',
    desc: 'Terjadi kesalahan internal di sisi server (misal sintaks skrip PHP rusak atau .htaccess keliru).',
    fix: 'Periksa /var/log/apache2/error.log atau /var/log/nginx/error.log untuk melacak baris error.',
  },
};

export const PemantikWebAnim: React.FC = () => {
  const [https, setHttps] = useState<boolean>(true);
  const [code, setCode] = useState<StatusCode>(200);
  const st = STATUS_INFO[code];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {([200, 403, 404, 500] as StatusCode[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCode(c)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border transition ${
                code === c
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setHttps((v) => !v)}
          className={`px-3 py-1 rounded-md text-[11px] font-mono font-bold border transition ${
            https
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
              : 'bg-amber-950/60 border-amber-500/50 text-amber-300'
          }`}
        >
          {https ? 'HTTPS (Port 443 • SSL/TLS)' : 'HTTP (Port 80 • Plaintext)'}
        </button>
      </div>

      <svg viewBox="0 0 420 104" className="w-full h-28 rounded-lg bg-slate-900 border border-slate-800">
        <rect x="14" y="24" width="106" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
        <text x="67" y="47" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Browser Klien</text>
        <text x="67" y="63" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          {https ? 'https://portal.lab' : 'http://portal.lab'}
        </text>

        <line
          x1="120"
          y1="42"
          x2="300"
          y2="42"
          stroke={https ? '#34d399' : '#fbbf24'}
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <text x="210" y="34" textAnchor="middle" fill={https ? '#6ee7b7' : '#fcd34d'} fontSize="8" fontFamily="monospace" fontWeight="bold">
          {https ? 'GET / TLS Encrypted ──►' : 'GET / Plaintext ──►'}
        </text>

        <line x1="300" y1="64" x2="120" y2="64" stroke={st.color} strokeWidth="2.5" />
        <rect x="150" y="54" width="120" height="22" rx="5" fill={st.bg} stroke={st.color} strokeWidth="1.5" />
        <text x="210" y="68" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
          ◄── {st.label}
        </text>

        <rect x="300" y="24" width="106" height="54" rx="8" fill="#0f172a" stroke="#a78bfa" strokeWidth="2" />
        <text x="353" y="47" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Web Server</text>
        <text x="353" y="63" textAnchor="middle" fill="#d8b4fe" fontSize="8" fontFamily="monospace">
          {https ? 'Apache/Nginx :443' : 'Apache/Nginx :80'}
        </text>
      </svg>

      <div className="space-y-1 text-xs">
        <p className="text-slate-200 leading-relaxed">
          <span className="font-mono font-bold text-cyan-300">{st.label}:</span> {st.desc}
        </p>
        <p className="text-[11px] text-slate-400">Penanganan: {st.fix}</p>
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
    id: 'http',
    label: '1. Siklus HTTP & Kode Status',
    dijelaskan: 'Browser mengirim permintaan (Request) ke Web Server, lalu server membalas (Response) beserta kode status: 200 (sukses), 403 (izin ditolak), 404 (tidak ditemukan), atau 500 (error server).',
    dianalogikan: 'Seperti pelanggan memesan menu di restoran: pesanan datang (200), ruang VIP terkunci (403), menu habis/tidak ada (404), atau dapur sedang gangguan (500).',
    detailInteraksi: 'Selalu cek kode status terlebih dahulu sebelum membongkar seluruh konfigurasi web.',
    aksiLabel: 'Bandingkan (Sukses 200 ↔ Error 404)',
    kiriA: 'GET /index.html',
    kiriB: 'GET /kosong.html',
    kananA: '200 OK',
    kananB: '404 Not Found',
  },
  {
    id: 'server',
    label: '2. Apache2 vs Nginx',
    dijelaskan: 'Apache2 memakai arsitektur berbasis proses/modul yang fleksibel (.htaccess), sedangkan Nginx memakai arsitektur event-driven yang sangat hemat RAM untuk trafik tinggi dan reverse proxy.',
    dianalogikan: 'Apache seperti satu pelayan khusus untuk tiap meja, sedangkan Nginx seperti beberapa pelayan cekatan yang melayani banyak meja sekaligus tanpa mengantre lama.',
    detailInteraksi: 'Keduanya mendukung Virtual Host dan enkripsi SSL/TLS di Debian Linux.',
    aksiLabel: 'Bandingkan (Apache2 ↔ Nginx)',
    kiriA: 'Apache2',
    kiriB: 'Nginx',
    kananA: 'sites-available',
    kananB: 'Event-Driven',
  },
  {
    id: 'vhost',
    label: '3. Virtual Host',
    dijelaskan: 'Virtual Host memungkinkan satu Web Server dan satu alamat IP melayani banyak nama domain berbeda (misal portal.lab dan profil.lab) dengan mengarahkan tiap domain ke folder DocumentRoot berbeda.',
    dianalogikan: 'Seperti satu gedung apartemen (1 alamat IP) yang memiliki banyak nomor unit pintu berbeda sesuai nama penghuninya (domain).',
    detailInteraksi: 'Di Apache2, aktifkan konfigurasi baru dengan a2ensite lalu reload layanan.',
    aksiLabel: 'Tukar Domain (portal.lab ↔ profil.lab)',
    kiriA: 'portal.lab',
    kiriB: 'profil.lab',
    kananA: '/var/www/portal',
    kananB: '/var/www/profil',
  },
  {
    id: 'ssl',
    label: '4. Self-Signed SSL/TLS',
    dijelaskan: 'SSL/TLS mengenkripsi komunikasi HTTP menjadi HTTPS (port 443). Di jaringan lab lokal tanpa domain publik, admin dapat membuat sertifikat Self-Signed agar koneksi tetap terenkripsi.',
    dianalogikan: 'Seperti kartu identitas yang dicetak sendiri oleh sekolah: cukup valid di lingkungan internal lab meski belum disahkan otoritas nasional (CA).',
    detailInteraksi: 'Browser akan menampilkan peringatan sertifikat lokal, namun lalu lintas data tetap terenkripsi.',
    aksiLabel: 'Bandingkan (HTTP :80 ↔ HTTPS :443)',
    kiriA: 'HTTP :80',
    kiriB: 'HTTPS :443',
    kananA: 'Tanpa Enkripsi',
    kananB: 'SSL/TLS Aktif',
  },
];

export const KonsepIntiModul12: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('http');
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
