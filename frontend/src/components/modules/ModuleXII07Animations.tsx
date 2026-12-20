import React, { useState } from 'react';

export const PemantikBackupMonitoringAnim: React.FC = () => {
  const [ready, setReady] = useState<boolean>(true);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setReady(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              ready
                ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Monitoring + Backup 3-2-1
          </button>
          <button
            type="button"
            onClick={() => setReady(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
              !ready
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            Tanpa Persiapan (Reaktif)
          </button>
        </div>

        <span className={`font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border ${
          ready ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          {ready ? 'SIAP PULIH < 15 MENIT' : 'DATA HILANG PERMANEN'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className={`rounded-lg border p-2.5 ${ready ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/30 border-rose-500/40 text-rose-200'}`}>
          <div className="text-[10px] text-slate-400">DISK USAGE</div>
          <div className="font-bold text-sm mt-0.5">{ready ? '72% (Alert OK)' : '100% (Crash!)'}</div>
        </div>
        <div className={`rounded-lg border p-2.5 ${ready ? 'bg-cyan-950/30 border-cyan-500/40 text-cyan-200' : 'bg-rose-950/30 border-rose-500/40 text-rose-200'}`}>
          <div className="text-[10px] text-slate-400">BACKUP 3-2-1</div>
          <div className="font-bold text-sm mt-0.5">{ready ? '3 Salinan Aman' : '0 Salinan'}</div>
        </div>
        <div className={`rounded-lg border p-2.5 ${ready ? 'bg-fuchsia-950/30 border-fuchsia-500/40 text-fuchsia-200' : 'bg-slate-900 border-slate-700 text-slate-400'}`}>
          <div className="text-[10px] text-slate-400">STATUS DRP</div>
          <div className="font-bold text-sm mt-0.5">{ready ? 'Restore Teruji' : 'Panik / Downtime'}</div>
        </div>
      </div>

      <p className={`text-[11px] leading-relaxed ${ready ? 'text-emerald-300' : 'text-rose-300 font-semibold'}`}>
        {ready
          ? 'Sistem monitoring mengirim peringatan sebelum disk penuh, sementara cron otomatis menyimpan dump database ke 2 media berbeda & 1 lokasi off-site.'
          : 'Tanpa monitoring, admin baru tahu server mati setelah pengguna komplain. Tanpa backup off-site, kegagalan disk menghancurkan seluruh data sekolah.'}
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
    id: 'snmp',
    label: '1. Monitoring Proaktif (SNMP)',
    dijelaskan: 'Monitoring proaktif memantau CPU, RAM, Disk I/O, uptime, dan trafik jaringan secara real-time memakai protokol SNMP (Manager, Agent, MIB, OID) atau agen modern seperti Netdata/Zabbix.',
    dianalogikan: 'Seperti dasbor speedometer dan indikator oli di mobil: Anda tahu mesin mulai panas sebelum mogok di tengah jalan.',
    detailInteraksi: 'Tetapkan ambang batas peringatan (threshold), misalnya alert saat disk melewati 85%.',
    aksiLabel: 'Bandingkan (Reaktif ↔ Proaktif)',
    kiriA: 'Reaktif',
    kiriB: 'Proaktif (Alert)',
    kananA: 'Tunggu Komplain',
    kananB: 'Cegah Downtime',
  },
  {
    id: 'btype',
    label: '2. Full vs Incremental Backup',
    dijelaskan: 'Full Backup menyalin seluruh data setiap kali berjalan. Incremental hanya menyalin file yang berubah sejak backup terakhir, sedangkan Differential menyalin perubahan sejak Full Backup terakhir.',
    dianalogikan: 'Full seperti memfotokopi seluruh buku setiap malam; Incremental hanya memfotokopi halaman yang baru saja ditulis hari itu.',
    detailInteraksi: 'Kombinasi umum industri: Full mingguan + Incremental harian agar hemat ruang disk.',
    aksiLabel: 'Bandingkan (Full ↔ Incremental)',
    kiriA: 'Full Backup',
    kiriB: 'Incremental',
    kananA: 'Salin Semua',
    kananB: 'Hanya Perubahan',
  },
  {
    id: 'rule321',
    label: '3. Aturan 3-2-1 & Cron',
    dijelaskan: 'Aturan emas backup 3-2-1 berarti menyimpan 3 salinan data, di 2 jenis media berbeda (misal disk lokal & NAS), dan 1 salinan berada di lokasi luar (off-site/cloud). Dijadwalkan otomatis lewat cron.',
    dianalogikan: 'Seperti menyimpan ijazah asli di lemari, fotokopi di rumah kerabat, dan pindaian digital di cloud agar aman dari musibah.',
    detailInteraksi: 'Ekspresi cron 0 2 * * * menjalankan skrip backup otomatis setiap jam 02.00 dini hari.',
    aksiLabel: 'Ubah Fokus (Jadwal Cron ↔ 3-2-1)',
    kiriA: '0 2 * * *',
    kiriB: 'Aturan 3-2-1',
    kananA: 'Tiap 02:00',
    kananB: '2 Media + Off-site',
  },
  {
    id: 'drp',
    label: '4. Uji Restore & DRP',
    dijelaskan: 'Disaster Recovery Plan (DRP) adalah SOP tertulis tentang langkah cepat memulihkan layanan saat bencana terjadi. Backup yang belum pernah diuji restore dianggap belum aman.',
    dianalogikan: 'Seperti simulasi evakuasi kebakaran di sekolah: jalur keluar sudah jelas sehingga semua orang tahu harus berbuat apa saat darurat.',
    detailInteraksi: 'Selalu catat target RTO (waktu pemulihan) dan RPO (batas kehilangan data maksimal).',
    aksiLabel: 'Bandingkan (Backup Saja ↔ Uji Restore)',
    kiriA: 'Backup Disimpan',
    kiriB: 'Restore Teruji',
    kananA: 'Belum Pasti Utuh',
    kananB: 'Siap Pulih Cepat',
  },
];

export const KonsepIntiXII07: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('snmp');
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
