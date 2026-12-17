import React, { useState, useEffect } from 'react';
import { Copy, Check, Network } from 'lucide-react';

const STORAGE_KEY = 'asj_active_student';

export default function IpMapper() {
  const [absen, setAbsen] = useState<number>(1);
  const [namaSiswa, setNamaSiswa] = useState<string>('');
  const [kelasSiswa, setKelasSiswa] = useState<string>('');
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const syncStudent = (student: any) => {
      if (student && student.no_absen) {
        setAbsen(Number(student.no_absen));
        setNamaSiswa(student.nama || '');
        setKelasSiswa(student.kelas || '');
      } else {
        setNamaSiswa('');
        setKelasSiswa('');
      }
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) syncStudent(JSON.parse(saved));
    } catch {}

    const handler = (e: Event) => syncStudent((e as CustomEvent).detail);
    window.addEventListener('asj-student-changed', handler);
    return () => window.removeEventListener('asj-student-changed', handler);
  }, []);

  const pad = String(absen).padStart(2, '0');
  const ip = `192.168.10.${absen}`;
  const gateway = '192.168.10.254';
  const subnet = '255.255.255.0';
  const domain = `siswa${pad}.lab.local`;

  const copyText = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  const items = [
    { key: 'ip', label: 'IP SERVER KAMU', value: ip, color: 'text-cyan-300' },
    { key: 'gw', label: 'DEFAULT GATEWAY', value: gateway, color: 'text-slate-200' },
    { key: 'sn', label: 'SUBNET MASK (/24)', value: subnet, color: 'text-emerald-300' },
    { key: 'dm', label: 'DOMAIN LOKAL', value: domain, color: 'text-amber-300' },
  ];

  return (
    <div className="clay-card p-5 sm:p-6 border border-slate-700/60">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <Network className="text-cyan-300" size={20} />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-white">Generator IP &amp; Domain Nomor Absen</h4>
            <p className="text-xs text-slate-400">
              {namaSiswa
                ? `Otomatis terisi untuk ${namaSiswa} (${kelasSiswa} • Absen #${pad}).`
                : 'Pilih identitas di atas agar IP & domain otomatis terisi.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-cyan-300 font-semibold">No. Absen:</span>
          <input
            type="text"
            inputMode="numeric"
            value={absen}
            readOnly={Boolean(namaSiswa)}
            onChange={(e) => {
              const v = e.target.value.replace(/[^0-9]/g, '');
              setAbsen(v ? Math.max(1, Math.min(250, Number(v))) : 1);
            }}
            className="w-14 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-center text-sm font-mono-code font-bold text-white read-only:opacity-90 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map((item) => (
          <div key={item.key} className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="block text-[10px] font-mono-code tracking-wider text-slate-400">{item.label}</span>
              <span className={`block text-sm font-mono-code font-bold truncate mt-0.5 ${item.color}`}>{item.value}</span>
            </div>
            <button
              onClick={() => copyText(item.key, item.value)}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white shrink-0"
              title="Salin"
            >
              {copied === item.key ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
