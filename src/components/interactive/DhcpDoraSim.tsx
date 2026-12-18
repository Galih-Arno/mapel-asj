import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, ArrowRight, ArrowLeft, Play, RotateCcw, ShieldCheck } from 'lucide-react';

interface DoraStep {
  id: number;
  code: string;
  title: string;
  dir: 'c2s' | 's2c';
  badge: string;
  desc: string;
  detail: string;
}

const STEPS: DoraStep[] = [
  {
    id: 0,
    code: 'D',
    title: 'DISCOVER',
    dir: 'c2s',
    badge: 'Broadcast (UDP 68 → 67)',
    desc: 'Klien baru belum punya IP, lalu berteriak ke seluruh jaringan: "Halo, ada DHCP Server di sini?"',
    detail: 'Src: 0.0.0.0 | Dst: 255.255.255.255',
  },
  {
    id: 1,
    code: 'O',
    title: 'OFFER',
    dir: 's2c',
    badge: 'Unicast / Broadcast (UDP 67 → 68)',
    desc: 'DHCP Server menawarkan 1 alamat IP kosong beserta Subnet Mask, Gateway, dan DNS Server.',
    detail: 'Tawaran IP: 192.168.10.101 | Lease: 8 jam',
  },
  {
    id: 2,
    code: 'R',
    title: 'REQUEST',
    dir: 'c2s',
    badge: 'Broadcast (UDP 68 → 67)',
    desc: 'Klien memilih tawaran tersebut dan memberi tahu server: "Saya setuju memakai IP 192.168.10.101."',
    detail: 'Mengonfirmasi agar DHCP server lain (jika ada) membatalkan tawaran.',
  },
  {
    id: 3,
    code: 'A',
    title: 'ACKNOWLEDGE',
    dir: 's2c',
    badge: 'ACK Final (UDP 67 → 68)',
    desc: 'Server mengunci sewa IP tersebut di file lease dan mengirim persetujuan akhir ke klien.',
    detail: 'Status: IP aktif & tercatat di /var/lib/dhcp/dhcpd.leases',
  },
];

export default function DhcpDoraSim() {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isStatic, setIsStatic] = useState<boolean>(false);

  const cur = STEPS[stepIdx];
  const offeredIp = isStatic ? '192.168.10.50 (Static Binding)' : '192.168.10.101 (Pool Dinamis)';

  return (
    <div className="clay-card p-5 sm:p-7 border border-cyan-500/30 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <Network size={20} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Simulator Siklus Paket <span className="text-cyan-300">DORA</span>
            </h3>
            <p className="text-xs text-slate-400">
              Klik setiap tahap untuk melihat bagaimana klien memperoleh alamat IP secara otomatis.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsStatic((v) => !v)}
          className={`text-xs px-3 py-1.5 rounded-xl border font-bold inline-flex items-center gap-1.5 transition ${
            isStatic
              ? 'bg-fuchsia-950/60 border-fuchsia-400/50 text-fuchsia-200'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400'
          }`}
        >
          <ShieldCheck size={14} />
          {isStatic ? 'Mode: Static Binding (MAC)' : 'Mode: Pool Dinamis'}
        </button>
      </div>

      {/* Pilihan 4 Tahap DORA */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STEPS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`p-3 rounded-xl border text-left transition ${
              stepIdx === idx
                ? 'bg-cyan-950/60 border-cyan-400 text-white shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-lg font-mono-code text-xs font-extrabold flex items-center justify-center ${
                stepIdx === idx ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}>
                {s.code}
              </span>
              <span className="text-xs font-extrabold tracking-wide">{s.title}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Visual Alur Klien <-> Server */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4">
        <div className="grid grid-cols-3 items-center gap-3 text-center">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
            <div className="text-xs font-extrabold text-cyan-300">Klien (PC/HP)</div>
            <div className="text-[11px] font-mono-code text-slate-400 mt-1">
              MAC: 08:00:27:AA:BB:01
            </div>
            <div className="text-[11px] font-mono-code text-emerald-300 mt-0.5">
              {stepIdx === 3 ? offeredIp : 'IP: 0.0.0.0'}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-1">
            <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
              {cur.badge}
            </span>
            <motion.div
              key={`${stepIdx}-${isStatic}`}
              initial={{ x: cur.dir === 'c2s' ? -24 : 24, opacity: 0.2 }}
              animate={{ x: cur.dir === 'c2s' ? 24 : -24, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-cyan-400"
            >
              {cur.dir === 'c2s' ? <ArrowRight size={28} /> : <ArrowLeft size={28} />}
            </motion.div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-700">
            <div className="text-xs font-extrabold text-fuchsia-300">DHCP Server</div>
            <div className="text-[11px] font-mono-code text-slate-400 mt-1">
              IP: 192.168.10.1/24
            </div>
            <div className="text-[11px] font-mono-code text-slate-300 mt-0.5">
              {isStatic ? 'Reservasi MAC Aktif' : 'Range: .100 – .200'}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stepIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1"
          >
            <p className="text-sm text-white font-bold">
              {stepIdx + 1}. {cur.title} — <span className="font-normal text-slate-300">{cur.desc}</span>
            </p>
            <p className="text-xs font-mono-code text-cyan-300">
              {stepIdx === 1 && isStatic
                ? 'Tawaran Reservasi MAC: 192.168.10.50 | Lease: Permanen (sesuai MAC)'
                : cur.detail}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white inline-flex items-center gap-1.5"
          >
            <RotateCcw size={13} /> Ulangi
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((prev) => (prev + 1) % STEPS.length)}
            className="text-xs px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-extrabold hover:bg-cyan-400 inline-flex items-center gap-1.5"
          >
            <Play size={13} /> {stepIdx < 3 ? 'Tahap Berikutnya' : 'Kembali ke Discover'}
          </button>
        </div>
      </div>
    </div>
  );
}
