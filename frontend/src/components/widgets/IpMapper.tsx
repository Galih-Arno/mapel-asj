import React, { useState } from 'react';
import { Check, Copy, Network } from 'lucide-react';
import { useStudentStore } from '../../store/useStudentStore';

export default function IpMapper() {
  const { activeStudent } = useStudentStore();
  const [absenManual, setAbsenManual] = useState<string>('1');
  const [copied, setCopied] = useState<string | null>(null);

  const absen = activeStudent
    ? activeStudent.no_absen
    : Math.max(1, Math.min(250, Number(absenManual.replace(/\D/g, '')) || 1));

  const ipServer = `192.168.10.${absen}`;
  const gateway = '192.168.10.254';
  const subnet = '255.255.255.0 (/24)';
  const domain = `siswa${String(absen).padStart(2, '0')}.lab.local`;

  const copyValue = (key: string, val: string) => {
    try { void navigator.clipboard.writeText(val); } catch { /* abaikan bila tidak didukung */ }
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
            <Network size={20} />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Generator IP &amp; Domain Praktikum</h3>
            <p className="text-xs text-slate-400">
              {activeStudent
                ? `Tersinkron otomatis dengan ${activeStudent.nama} (${activeStudent.kelas})`
                : 'Masukkan nomor absen untuk melihat alokasi IP unik.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-cyan-300">No. Absen:</span>
          <input
            type="text"
            inputMode="numeric"
            readOnly={Boolean(activeStudent)}
            value={activeStudent ? String(activeStudent.no_absen).padStart(2, '0') : absenManual}
            onChange={(e) => setAbsenManual(e.target.value.replace(/\D/g, '').slice(0, 3))}
            className="w-16 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-center font-mono text-sm font-bold text-white read-only:opacity-85"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { key: 'ip', label: 'IP Server', val: ipServer, color: 'text-cyan-300' },
          { key: 'gw', label: 'Gateway', val: gateway, color: 'text-fuchsia-300' },
          { key: 'sub', label: 'Subnet Mask', val: subnet, color: 'text-emerald-300' },
          { key: 'dom', label: 'Domain Lokal', val: domain, color: 'text-amber-300' },
        ].map((item) => (
          <div
            key={item.key}
            className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">{item.label}</span>
              <span className={`font-mono text-xs sm:text-sm font-bold break-all ${item.color}`}>{item.val}</span>
            </div>
            <button
              type="button"
              onClick={() => copyValue(item.key, item.val)}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 shrink-0"
              title="Salin"
            >
              {copied === item.key ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
