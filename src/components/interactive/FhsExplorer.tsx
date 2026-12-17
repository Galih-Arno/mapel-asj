import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderTree, Folder, FileText, Terminal, Shield } from 'lucide-react';

interface FhsNode {
  path: string;
  name: string;
  analogi: string;
  fungsi: string;
  contoh: string[];
  perintah: string;
  color: string;
  border: string;
}

const FHS_NODES: FhsNode[] = [
  {
    path: '/',
    name: 'Root Directory',
    analogi: 'Gerbang utama / lantai dasar seluruh gedung kantor.',
    fungsi: 'Direktori puncak tempat seluruh file dan folder Linux berada.',
    contoh: ['/etc', '/var', '/home', '/bin', '/usr'],
    perintah: 'cd / && ls -la',
    color: 'text-cyan-300',
    border: 'border-cyan-400/60',
  },
  {
    path: '/etc',
    name: 'System Configuration',
    analogi: 'Lemari arsip berisi buku aturan & SOP kantor.',
    fungsi: 'Menyimpan hampir seluruh file konfigurasi layanan server (jaringan, SSH, DNS, Web).',
    contoh: ['/etc/network/interfaces', '/etc/ssh/sshd_config', '/etc/passwd'],
    perintah: 'ls /etc/ssh && cat /etc/hostname',
    color: 'text-amber-300',
    border: 'border-amber-400/60',
  },
  {
    path: '/var',
    name: 'Variable Data & Logs',
    analogi: 'Buku tamu, CCTV, dan gudang barang yang terus berubah.',
    fungsi: 'Menyimpan data dinamis seperti log sistem (/var/log), website (/var/www), dan email.',
    contoh: ['/var/log/syslog', '/var/www/html', '/var/mail'],
    perintah: 'tail -n 20 /var/log/syslog',
    color: 'text-fuchsia-300',
    border: 'border-fuchsia-400/60',
  },
  {
    path: '/home',
    name: 'User Home Directories',
    analogi: 'Meja / loker pribadi masing-masing karyawan.',
    fungsi: 'Tempat menyimpan dokumen, skrip, dan file kerja milik pengguna biasa.',
    contoh: ['/home/budi', '/home/siti', '/home/admin'],
    perintah: 'cd ~ && pwd',
    color: 'text-emerald-300',
    border: 'border-emerald-400/60',
  },
  {
    path: '/bin',
    name: 'Essential Binaries',
    analogi: 'Kotak perkakas dasar yang dipakai semua teknisi.',
    fungsi: 'Berisi program/perintah dasar Linux yang dibutuhkan sistem dan pengguna.',
    contoh: ['/bin/ls', '/bin/cp', '/bin/mv', '/bin/cat'],
    perintah: 'which ls && ls /bin | head',
    color: 'text-sky-300',
    border: 'border-sky-400/60',
  },
  {
    path: '/root',
    name: 'Superuser Home',
    analogi: 'Ruang kerja khusus direktur utama (terkunci).',
    fungsi: 'Direktori home milik akun administrator tertinggi (root).',
    contoh: ['/root/.bashrc', '/root/.ssh'],
    perintah: 'sudo ls -la /root',
    color: 'text-rose-300',
    border: 'border-rose-400/60',
  },
];

export default function FhsExplorer() {
  const [selected, setSelected] = useState<FhsNode>(FHS_NODES[0]);

  return (
    <div className="clay-card p-5 sm:p-7 border border-cyan-500/30 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
          <FolderTree size={20} />
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-white">
            Peta Interaktif FHS (Filesystem Hierarchy Standard)
          </h3>
          <p className="text-xs text-slate-400">
            Ketuk salah satu direktori di bawah untuk melihat fungsi dan analoginya pada server Debian 12.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {FHS_NODES.map((node) => {
          const isActive = selected.path === node.path;
          return (
            <button
              key={node.path}
              onClick={() => setSelected(node)}
              className={`px-4 py-2.5 rounded-xl font-mono-code text-sm font-bold border transition-all inline-flex items-center gap-2 ${
                isActive
                  ? `bg-slate-900 ${node.border} ${node.color} shadow-[0_0_16px_rgba(34,211,238,0.2)] scale-[1.03]`
                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
              }`}
            >
              <Folder size={15} />
              {node.path}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected.path}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={`p-5 rounded-2xl bg-slate-950/85 border ${selected.border} space-y-4`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className={`text-xl font-extrabold font-mono-code ${selected.color}`}>
              {selected.path} — {selected.name}
            </h4>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 inline-flex items-center gap-1">
              <Shield size={12} /> FHS Debian 12
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Fungsi Utama
              </span>
              <p className="text-slate-200 leading-relaxed">{selected.fungsi}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Analogi Kantor
              </span>
              <p className="text-slate-200 leading-relaxed">{selected.analogi}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <FileText size={13} /> Contoh Isi Penting:
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.contoh.map((c) => (
                <code
                  key={c}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-cyan-200 font-mono-code"
                >
                  {c}
                </code>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/70 border border-slate-800 flex items-center gap-2.5 font-mono-code text-xs sm:text-sm text-emerald-300">
            <Terminal size={15} className="shrink-0" />
            <span>$ {selected.perintah}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
