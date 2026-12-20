import React, { useState } from 'react';

type LayerKey = 'dns' | 'fw' | 'web' | 'db';

const LAYERS: Record<LayerKey, { title: string; logFile: string; symptom: string; sample: string }> = {
  dns: {
    title: '1. DNS (BIND9)',
    logFile: 'dig / journalctl -u bind9',
    symptom: 'Domain tidak dikenali (NXDOMAIN)',
    sample: 'status: NXDOMAIN — cek A Record & named-checkzone',
  },
  fw: {
    title: '2. Firewall (UFW)',
    logFile: '/var/log/ufw.log',
    symptom: 'Koneksi timeout tanpa balasan',
    sample: '[UFW BLOCK] DPT=443 — port HTTPS belum di-allow',
  },
  web: {
    title: '3. Web (Nginx)',
    logFile: '/var/log/nginx/error.log',
    symptom: 'Error 502 Bad Gateway / 403 Forbidden',
    sample: 'connect() failed (111: Connection refused) to backend',
  },
  db: {
    title: '4. Database (MariaDB)',
    logFile: '/var/log/mysql/error.log',
    symptom: 'Aplikasi gagal simpan data',
    sample: 'Access denied for user app@localhost — cek privilege',
  },
};

export const PemantikAuditLogAnim: React.FC = () => {
  const [layer, setLayer] = useState<LayerKey>('web');
  const cur = LAYERS[layer];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(['dns', 'fw', 'web', 'db'] as LayerKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setLayer(k)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              layer === k
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {LAYERS[k].title}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-slate-900 border border-slate-800 p-3 font-mono text-xs space-y-1.5">
        <div className="text-slate-400">Sumber Log: <span className="text-cyan-300 font-bold">{cur.logFile}</span></div>
        <div className="text-slate-400">Gejala: <span className="text-amber-200">{cur.symptom}</span></div>
        <div className="rounded bg-slate-950 border border-rose-500/40 px-2.5 py-1.5 text-rose-300">
          {cur.sample}
        </div>
      </div>

      <p className="text-[11px] text-slate-300 leading-relaxed">
        Saat web tidak bisa diakses, SysAdmin tidak menebak acak. Telusuri berurutan dari lapisan <strong>DNS → Firewall → Web → Database</strong> melalui bukti log.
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
    id: 'logs',
    label: '1. Lokasi Log & journalctl',
    dijelaskan: 'Sebagian besar layanan Linux menulis catatan di /var/log/ (syslog, auth.log, nginx/, mysql/). Pada sistem berbasis systemd, journalctl -u nama_service menampilkan log terstruktur secara langsung.',
    dianalogikan: 'Seperti buku piket dan kotak hitam (black box) pesawat: setiap kejadian penting tercatat rapi lengkap dengan jam kejadiannya.',
    detailInteraksi: 'Gunakan opsi -n 50 atau --since "10 minutes ago" agar output log fokus pada insiden terbaru.',
    aksiLabel: 'Bandingkan (/var/log ↔ journalctl)',
    kiriA: '/var/log/*.log',
    kiriB: 'journalctl -u',
    kananA: 'File Teks Statis',
    kananB: 'Log Terstruktur',
  },
  {
    id: 'filter',
    label: '2. Filter Log (grep, awk, tail)',
    dijelaskan: 'Ribuan baris log mustahil dibaca manual. Kombinasi tail -f (memantau real-time), grep (menyaring kata kunci error/failed), dan awk (mengambil kolom tertentu seperti IP) mempercepat investigasi.',
    dianalogikan: 'Seperti fitur Ctrl+F dan filter Excel di tengah ratusan lembar laporan harian.',
    detailInteraksi: 'Contoh alur: baca log autentikasi lalu saring hanya percobaan login yang gagal.',
    aksiLabel: 'Bandingkan (Manual ↔ Pipeline Filter)',
    kiriA: 'Baca 5000 Baris',
    kiriB: 'grep | awk',
    kananA: 'Lambat & Rawan',
    kananB: 'Akar Cepat Ketemu',
  },
  {
    id: 'method',
    label: '3. Troubleshooting Lintas Layanan',
    dijelaskan: 'Urutan diagnosis sistematis selalu dimulai dari bawah ke atas: pastikan antarmuka & IP aktif, uji DNS, cek aturan firewall, pastikan port layanan berstatus LISTEN, lalu periksa kredensial database.',
    dianalogikan: 'Seperti dokter memeriksa gejala: cek suhu tubuh dan tekanan darah dulu sebelum menyimpulkan diagnosis obat.',
    detailInteraksi: 'Jangan langsung me-restart server tanpa membaca penyebab error di log terlebih dahulu.',
    aksiLabel: 'Bandingkan (Tebak Acak ↔ Sistematis)',
    kiriA: 'Restart Acak',
    kiriB: 'Cek Log & Lapis',
    kananA: 'Masalah Terulang',
    kananB: 'Solusi Permanen',
  },
  {
    id: 'doc',
    label: '4. Changelog & Root Cause',
    dijelaskan: 'Setelah layanan pulih, SysAdmin wajib mencatat Root Cause (akar masalah), perintah perbaikan yang dijalankan, serta langkah pencegahan di dokumen Changelog 1 halaman.',
    dianalogikan: 'Seperti buku riwayat servis bengkel: jika bulan depan muncul gejala serupa, teknisi langsung tahu penanganannya.',
    detailInteraksi: 'Dokumentasi yang rapi sangat bernilai saat serah terima shift tim IT maupun sidang proyek.',
    aksiLabel: 'Bandingkan (Tanpa Catatan ↔ Changelog)',
    kiriA: 'Selesai & Lupa',
    kiriB: 'Root Cause Doc',
    kananA: 'Sulit Audit',
    kananB: 'Siap Serah Terima',
  },
];

export const KonsepIntiXII08: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('logs');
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
