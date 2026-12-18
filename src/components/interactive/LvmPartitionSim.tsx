import React, { useState } from 'react';
import { HardDrive, Layers, CheckCircle2, AlertTriangle } from 'lucide-react';

interface Partition {
  mount: string;
  label: string;
  size: number;
  min: number;
  color: string;
  fungsi: string;
}

const DEFAULT_DISK = 40; // GB

export default function LvmPartitionSim() {
  const [totalDisk] = useState<number>(DEFAULT_DISK);
  const [parts, setParts] = useState<Partition[]>([
    { mount: '/boot', label: 'Boot Loader', size: 1, min: 1, color: 'bg-sky-500', fungsi: 'Kernel Linux & GRUB' },
    { mount: '/', label: 'Root System', size: 12, min: 8, color: 'bg-cyan-500', fungsi: 'Sistem OS Debian 12 & paket aplikasi' },
    { mount: '/var', label: 'Variable & Log', size: 12, min: 5, color: 'bg-fuchsia-500', fungsi: 'Log server, database MariaDB, web /var/www' },
    { mount: '/home', label: 'User Home', size: 11, min: 2, color: 'bg-emerald-500', fungsi: 'Dokumen & file kerja pengguna' },
    { mount: 'swap', label: 'Virtual Memory', size: 4, min: 2, color: 'bg-amber-500', fungsi: 'Cadangan memori saat RAM penuh' },
  ]);

  const used = parts.reduce((acc, p) => acc + p.size, 0);
  const remaining = totalDisk - used;
  const isValid = remaining >= 0 && parts.every((p) => p.size >= p.min);

  const updateSize = (mount: string, val: number) => {
    setParts((prev) =>
      prev.map((p) => (p.mount === mount ? { ...p, size: Math.max(0, Math.min(totalDisk, val)) } : p))
    );
  };

  return (
    <div className="clay-card p-5 sm:p-7 border border-cyan-500/30 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <HardDrive size={20} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Simulator Alokasi Partisi &amp; LVM ({totalDisk} GB)
            </h3>
            <p className="text-xs text-slate-400">
              Atur ukuran tiap partisi Debian 12. Sisakan ruang kosong di Volume Group (LVM) untuk ekspansi nanti.
            </p>
          </div>
        </div>

        <span
          className={`font-mono-code text-xs px-3 py-1.5 rounded-full border font-bold inline-flex items-center gap-1.5 ${
            isValid
              ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/50 border-rose-500/40 text-rose-300'
          }`}
        >
          {isValid ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
          {remaining >= 0 ? `Sisa LVM: ${remaining} GB` : `Melebihi Kapasitas: ${remaining} GB`}
        </span>
      </div>

      {/* Bar Visual Kapasitas Disk */}
      <div className="w-full h-7 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex">
        {parts.map((p) => {
          const pct = (p.size / totalDisk) * 100;
          if (pct <= 0) return null;
          return (
            <div
              key={p.mount}
              style={{ width: `${Math.min(100, pct)}%` }}
              className={`${p.color} h-full transition-all duration-300 flex items-center justify-center text-[10px] font-mono-code font-extrabold text-slate-950 truncate px-1`}
              title={`${p.mount}: ${p.size} GB`}
            >
              {p.size >= 4 ? `${p.mount} ${p.size}G` : p.mount}
            </div>
          );
        })}
      </div>

      {/* Kontrol Slider per Partisi */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {parts.map((p) => (
          <div key={p.mount} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-sm font-extrabold text-white">{p.mount}</span>
              <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                {p.size} GB
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{p.fungsi} (min {p.min} GB)</p>
            <input
              type="range"
              min={p.min}
              max={20}
              value={p.size}
              onChange={(e) => updateSize(p.mount, Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300">
        <Layers size={16} className="text-fuchsia-300 shrink-0 mt-0.5" />
        <p>
          <strong>Keunggulan LVM:</strong> Jika suatu saat partisi <code>/var</code> (database/log) penuh, kamu bisa langsung memperbesar ukurannya dari sisa ruang kosong Volume Group tanpa harus menginstal ulang Debian 12.
        </p>
      </div>
    </div>
  );
}
