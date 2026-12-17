import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Copy, Check } from 'lucide-react';

export default function IpMapper() {
  const [absenInput, setAbsenInput] = useState<string>('1');
  const [copied, setCopied] = useState<string | null>(null);

  const numericVal = parseInt(absenInput, 10);
  const safeAbsen = Number.isNaN(numericVal) ? 1 : Math.max(1, Math.min(250, numericVal));

  const ipServer = `192.168.10.${safeAbsen}`;
  const ipGateway = `192.168.10.254`;
  const subnet = `255.255.255.0`;
  const cidr = `/24`;
  const domain = `siswa${String(safeAbsen).padStart(2, '0')}.lab.local`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Ambil hanya angka dan otomatis hilangkan angka 0 di depan
    const cleaned = e.target.value.replace(/\D/g, '').replace(/^0+/, '');
    if (cleaned === '') {
      setAbsenInput('');
      return;
    }
    const num = Math.min(250, parseInt(cleaned, 10));
    setAbsenInput(String(num));
  };

  const handleBlur = () => {
    if (!absenInput) setAbsenInput('1');
  };

  const copyText = (label: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="clay-card p-5 sm:p-7 border border-cyan-500/30">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
            <Network size={20} />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-white">Generator IP &amp; Domain Nomor Absen</h3>
            <p className="text-xs text-slate-400">Ketik nomor absenmu agar IP tidak bentrok dengan teman di lab.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <label htmlFor="absen-input" className="text-xs font-semibold text-cyan-300">No. Absen:</label>
          <input
            id="absen-input"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            value={absenInput}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="1"
            className="w-16 px-2.5 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-white font-mono-code text-center text-sm focus:outline-none focus:border-cyan-300"
          />
        </div>
      </div>

      <motion.div
        key={safeAbsen}
        initial={{ opacity: 0.6, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
      >
        {[
          { label: 'IP Server Kamu', val: ipServer, color: 'text-cyan-300' },
          { label: 'Default Gateway', val: ipGateway, color: 'text-fuchsia-300' },
          { label: `Subnet Mask (${cidr})`, val: subnet, color: 'text-emerald-300' },
          { label: 'Domain Lokal', val: domain, color: 'text-amber-300' },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl bg-slate-950/70 border border-slate-700/60 p-3.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">{item.label}</span>
              <span className={`font-mono-code text-sm font-bold break-all ${item.color}`}>{item.val}</span>
            </div>
            <button
              onClick={() => copyText(item.label, item.val)}
              className="p-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-300 transition shrink-0"
              title="Salin"
            >
              {copied === item.label ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
