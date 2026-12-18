import React, { useState } from 'react';
import { ShieldCheck, Lock, Terminal, RotateCcw } from 'lucide-react';

interface PermSet {
  r: boolean;
  w: boolean;
  x: boolean;
}

const calcVal = (p: PermSet) => (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);
const calcStr = (p: PermSet) => `${p.r ? 'r' : '-'}${p.w ? 'w' : '-'}${p.x ? 'x' : '-'}`;

const PRESETS = [
  { label: '755 (Folder / Script)', u: { r: true, w: true, x: true }, g: { r: true, w: false, x: true }, o: { r: true, w: false, x: true }, note: 'Umum untuk direktori web & program.' },
  { label: '644 (File Konfigurasi)', u: { r: true, w: true, x: false }, g: { r: true, w: false, x: false }, o: { r: true, w: false, x: false }, note: 'Pemilik bisa edit, yang lain hanya baca.' },
  { label: '600 (Kunci SSH Privat)', u: { r: true, w: true, x: false }, g: { r: false, w: false, x: false }, o: { r: false, w: false, x: false }, note: 'Wajib untuk ~/.ssh/id_rsa agar tidak ditolak OpenSSH.' },
  { label: '700 (Folder Privat)', u: { r: true, w: true, x: true }, g: { r: false, w: false, x: false }, o: { r: false, w: false, x: false }, note: 'Hanya pemilik yang boleh masuk.' },
];

export default function ChmodCalculator() {
  const [owner, setOwner] = useState<PermSet>({ r: true, w: true, x: true });
  const [group, setGroup] = useState<PermSet>({ r: true, w: false, x: true });
  const [other, setOther] = useState<PermSet>({ r: true, w: false, x: true });
  const [note, setNote] = useState<string>('Atur kotak centang di bawah untuk melihat angka oktal chmod dan contoh perintahnya.');

  const octal = `${calcVal(owner)}${calcVal(group)}${calcVal(other)}`;
  const symbolic = `-${calcStr(owner)}${calcStr(group)}${calcStr(other)}`;
  const isRisky = octal === '777' || (other.w && other.x);

  const toggle = (setter: React.Dispatch<React.SetStateAction<PermSet>>, key: keyof PermSet) => {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="clay-card p-5 sm:p-7 border border-cyan-500/30 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white">
              Kalkulator Visual Hak Akses <code className="text-cyan-300">chmod</code>
            </h3>
            <p className="text-xs text-slate-400">
              Pahami prinsip <em>Least Privilege</em>: berikan izin seminimal mungkin sesuai kebutuhan user.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`font-mono-code text-sm px-3.5 py-1.5 rounded-xl border font-extrabold ${
            isRisky
              ? 'bg-rose-950/60 border-rose-500/50 text-rose-300'
              : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
          }`}>
            {octal} ({symbolic})
          </span>
        </div>
      </div>

      {/* Preset Cepat */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setOwner(pr.u);
              setGroup(pr.g);
              setOther(pr.o);
              setNote(pr.note);
            }}
            className="text-xs px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-200 transition font-mono-code"
          >
            {pr.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setOwner({ r: true, w: true, x: true });
            setGroup({ r: true, w: true, x: true });
            setOther({ r: true, w: true, x: true });
            setNote('PERINGATAN: 777 memberi semua orang izin penuh (baca/tulis/eksekusi). Hindari di server produksi!');
          }}
          className="text-xs px-3 py-1.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 hover:bg-rose-900/50 transition font-mono-code"
        >
          777 (Berisiko)
        </button>
      </div>

      {/* Matriks Centang */}
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          { title: 'Owner (u)', desc: 'Pemilik file', state: owner, setter: setOwner, color: 'text-cyan-300' },
          { title: 'Group (g)', desc: 'Kelompok kerja', state: group, setter: setGroup, color: 'text-fuchsia-300' },
          { title: 'Others (o)', desc: 'Pengguna lain', state: other, setter: setOther, color: 'text-amber-300' },
        ].map((col) => (
          <div key={col.title} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-sm font-extrabold ${col.color}`}>{col.title}</div>
                <div className="text-[11px] text-slate-400">{col.desc}</div>
              </div>
              <span className="font-mono-code text-base font-extrabold text-white px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700">
                {calcVal(col.state)}
              </span>
            </div>

            <div className="space-y-2 text-xs font-mono-code">
              {[
                { key: 'r' as const, label: 'Read (r) = 4' },
                { key: 'w' as const, label: 'Write (w) = 2' },
                { key: 'x' as const, label: 'Execute (x) = 1' },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer hover:border-slate-600"
                >
                  <span className="text-slate-200">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={col.state[item.key]}
                    onChange={() => toggle(col.setter, item.key)}
                    className="accent-cyan-400 w-4 h-4 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-black/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-code text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-emerald-300">
          <Terminal size={15} className="shrink-0" />
          <span>$ chmod {octal} nama_file</span>
        </div>
        <span className="text-[11px] font-sans text-slate-300">{note}</span>
      </div>
    </div>
  );
}
