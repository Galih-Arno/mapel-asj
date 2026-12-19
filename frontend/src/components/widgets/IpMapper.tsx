import React from 'react';
import { Network } from 'lucide-react';
import { useStudentStore } from '../../store/useStudentStore';

export default function IpMapper() {
  const activeStudent = useStudentStore((s) => s.activeStudent);
  const absen = Math.min(254, Math.max(1, activeStudent?.no_absen || 1));
  const padded = String(absen).padStart(2, '0');

  const items = [
    { label: 'IP SERVER', value: `192.168.10.${absen}`, color: 'text-cyan-300' },
    { label: 'GATEWAY', value: '192.168.10.254', color: 'text-fuchsia-300' },
    { label: 'SUBNET MASK', value: '255.255.255.0 (/24)', color: 'text-emerald-300' },
    { label: 'DOMAIN LOKAL', value: `siswa${padded}.lab.local`, color: 'text-amber-300' },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
            <Network size={18} />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">Alokasi IP &amp; Domain Praktikum</div>
            <div className="text-xs text-slate-400">
              Otomatis disesuaikan dari nomor absenmu ({padded}). Catat dan ketik secara mandiri di terminal.
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map((it) => (
          <div key={it.label} className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              {it.label}
            </div>
            <div className={`text-xs sm:text-sm font-mono font-bold break-all ${it.color}`}>
              {it.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
