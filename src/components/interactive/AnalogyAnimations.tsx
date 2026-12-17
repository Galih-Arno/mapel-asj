import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, HardDrive, Monitor, Terminal, Home, Send, AlertTriangle, HelpCircle, CheckCircle2 } from 'lucide-react';

export function HardwareAnim() {
  const [selected, setSelected] = useState<'cpu' | 'ram' | 'storage'>('storage');

  const info = {
    storage: {
      title: 'Storage (SSD / HDD)',
      color: 'text-amber-300',
      border: 'border-amber-500/40',
      apa: 'Lemari arsip permanen tempat sistem operasi (Debian), file tugas, dan database disimpan.',
      kenapa: 'Tanpa storage, setiap kali server dimatikan semua file dan konfigurasi akan hilang selamanya.',
      stageLabel: 'Data tersimpan aman walau listrik mati',
    },
    ram: {
      title: 'RAM (Memori Sementara)',
      color: 'text-cyan-300',
      border: 'border-cyan-500/40',
      apa: 'Meja kerja sementara tempat data aplikasi yang SEDANG dipakai ditaruh agar cepat dijangkau CPU.',
      kenapa: 'RAM jauh lebih cepat dari SSD, tapi isinya otomatis kosong saat komputer/server mati listrik.',
      stageLabel: 'Cepat diakses, tapi hilang saat mati',
    },
    cpu: {
      title: 'CPU (Prosesor / Otak)',
      color: 'text-fuchsia-300',
      border: 'border-fuchsia-500/40',
      apa: 'Otak komputer yang membaca, menghitung, dan mengeksekusi semua perintah dari user maupun jaringan.',
      kenapa: 'Tanpa CPU, file di storage dan RAM hanya diam—tidak ada perintah yang bisa dijalankan.',
      stageLabel: 'Mengeksekusi instruksi satu per satu',
    },
  };

  const active = info[selected];

  return (
    <div className="clay-card p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-extrabold text-white text-base sm:text-lg">1. Mengenal CPU, RAM, &amp; Storage</h3>
          <p className="text-xs text-slate-400">Ketuk salah satu komponen di bawah untuk melihat cara kerjanya.</p>
        </div>
      </div>

      {/* Pilihan Komponen (Ramah Sentuhan HP) */}
      <div className="grid grid-cols-3 gap-2">
        {([
          { id: 'storage', label: 'Storage', icon: HardDrive, activeCls: 'bg-amber-500/20 border-amber-400 text-amber-200' },
          { id: 'ram', label: 'RAM', icon: Layers, activeCls: 'bg-cyan-500/20 border-cyan-400 text-cyan-200' },
          { id: 'cpu', label: 'CPU', icon: Cpu, activeCls: 'bg-fuchsia-500/20 border-fuchsia-400 text-fuchsia-200' },
        ] as const).map((item) => {
          const Icon = item.icon;
          const isActive = selected === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                isActive ? item.activeCls : 'bg-slate-950/70 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panggung Animasi */}
      <div className="rounded-2xl bg-[#070614] border border-slate-800 p-4 min-h-[118px] flex flex-col items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          {selected === 'storage' && (
            <motion.div
              key="storage"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex items-center gap-3"
            >
              <div className="space-y-1.5">
                {['OS Debian', 'File Web', 'Database'].map((f, i) => (
                  <motion.div
                    key={f}
                    animate={{ x: [0, 3, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                    className="px-3 py-1 rounded-md bg-amber-500/15 border border-amber-400/50 text-[10px] font-mono-code text-amber-200"
                  >
                    🔒 {f}
                  </motion.div>
                ))}
              </div>
              <div className="text-[11px] text-amber-300/90 font-semibold max-w-[140px]">
                → Tersimpan permanen di dalam rak/lemari SSD.
              </div>
            </motion.div>
          )}

          {selected === 'ram' && (
            <motion.div
              key="ram"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-2 w-full"
            >
              <div className="flex items-center gap-2 w-full justify-center">
                <span className="text-[10px] text-slate-400 font-mono-code">SSD</span>
                <motion.div
                  animate={{ x: [0, 46, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="px-2 py-0.5 rounded bg-cyan-400 text-slate-950 font-bold text-[10px]"
                >
                  Data
                </motion.div>
                <div className="w-12" />
                <span className="text-[10px] text-cyan-300 font-mono-code">RAM</span>
              </div>
              <div className="text-[11px] text-cyan-200/90 text-center">
                Salinan data dibuka di <strong>meja kerja</strong> agar cepat diproses.
              </div>
            </motion.div>
          )}

          {selected === 'cpu' && (
            <motion.div
              key="cpu"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex items-center gap-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
                className="w-14 h-14 rounded-2xl bg-fuchsia-500/20 border-2 border-fuchsia-400 flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.3)]"
              >
                <Cpu size={28} className="text-fuchsia-300" />
              </motion.div>
              <div className="space-y-1 text-[11px] font-mono-code">
                <div className="text-fuchsia-300">1. Ambil perintah</div>
                <div className="text-cyan-300">2. Hitung logika</div>
                <div className="text-emerald-300">3. Kirim hasil!</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Penjelasan APA & KENAPA */}
      <div className={`rounded-2xl bg-slate-950/75 border ${active.border} p-4 space-y-2`}>
        <div className={`text-xs font-extrabold uppercase tracking-wider ${active.color}`}>
          {active.title}
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">
          <strong className="text-white">Apa itu:</strong> {active.apa}
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong className="text-emerald-300">Kenapa penting:</strong> {active.kenapa}
        </p>
      </div>
    </div>
  );
}

export function GuiVsCliAnim() {
  const [mode, setMode] = useState<'cli' | 'gui'>('cli');

  const isCli = mode === 'cli';

  return (
    <div className="clay-card p-5 sm:p-6 flex flex-col gap-4">
      <div>
        <h3 className="font-extrabold text-white text-base sm:text-lg">2. GUI vs. CLI pada Server</h3>
        <p className="text-xs text-slate-400">Bandingkan mengapa server industri memilih layar teks (CLI).</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setMode('cli')}
          className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            isCli
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-slate-950/70 border-slate-700 text-slate-400'
          }`}
        >
          <Terminal size={15} /> CLI (Teks)
        </button>
        <button
          onClick={() => setMode('gui')}
          className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            !isCli
              ? 'bg-rose-500/20 border-rose-400 text-rose-200'
              : 'bg-slate-950/70 border-slate-700 text-slate-400'
          }`}
        >
          <Monitor size={15} /> GUI (Ikon)
        </button>
      </div>

      {/* Panggung Animasi */}
      <div className="rounded-2xl bg-[#070614] border border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono-code">
          <span className="text-slate-300">{isCli ? 'Debian Server (CLI)' : 'Desktop Penuh (GUI)'}</span>
          <span className={isCli ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
            RAM: {isCli ? '180 MB' : '1.800 MB'}
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${isCli ? 'bg-emerald-400' : 'bg-rose-400'}`}
            animate={{ width: isCli ? '18%' : '82%' }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
          <span>Sisa RAM untuk layanan web/DB:</span>
          <span className={isCli ? 'text-emerald-300 font-bold' : 'text-amber-300 font-bold'}>
            {isCli ? 'Sangat Luas (82%)' : 'Sempit (18%)'}
          </span>
        </div>
      </div>

      {/* Penjelasan APA & KENAPA */}
      <div className={`rounded-2xl bg-slate-950/75 border p-4 space-y-2 ${isCli ? 'border-emerald-500/40' : 'border-rose-500/40'}`}>
        <p className="text-xs text-slate-200 leading-relaxed">
          <strong className="text-white">Apa itu:</strong>{' '}
          {isCli
            ? 'CLI (Command Line Interface) adalah tampilan teks murni tanpa ikon/wallpaper—semua dikontrol lewat perintah ketik.'
            : 'GUI (Graphical User Interface) adalah tampilan visual penuh ikon, jendela, dan kursor mouse seperti laptop harian.'}
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong className="text-emerald-300">Kenapa dipakai/tidak:</strong>{' '}
          {isCli
            ? 'Server tidak butuh wallpaper bagus; ia butuh RAM & CPU sebesar mungkin untuk melayani ratusan klien tanpa lag.'
            : 'GUI nyaman untuk pemula di laptop, tetapi memboroskan RAM/CPU server hanya untuk menggambar ikon dan efek visual.'}
        </p>
      </div>
    </div>
  );
}

export function IpHouseAnim() {
  const [mode, setMode] = useState<'ok' | 'conflict'>('ok');

  const isOk = mode === 'ok';

  return (
    <div className="clay-card p-5 sm:p-6 flex flex-col gap-4">
      <div>
        <h3 className="font-extrabold text-white text-base sm:text-lg">3. Alamat IP = Nomor Rumah</h3>
        <p className="text-xs text-slate-400">Lihat apa yang terjadi saat IP unik vs. saat dua PC memakai IP sama.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setMode('ok')}
          className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            isOk
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-slate-950/70 border-slate-700 text-slate-400'
          }`}
        >
          <CheckCircle2 size={15} /> IP Unik
        </button>
        <button
          onClick={() => setMode('conflict')}
          className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            !isOk
              ? 'bg-rose-500/20 border-rose-400 text-rose-200'
              : 'bg-slate-950/70 border-slate-700 text-slate-400'
          }`}
        >
          <AlertTriangle size={15} /> IP Bentrok
        </button>
      </div>

      {/* Panggung Animasi */}
      <div className="rounded-2xl bg-[#070614] border border-slate-800 p-4 space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'PC A', ip: '.1', bad: false },
            { label: 'PC B', ip: '.2', bad: !isOk },
            { label: 'PC C', ip: isOk ? '.3' : '.2', bad: !isOk },
          ].map((h, i) => (
            <motion.div
              key={i}
              animate={h.bad ? { x: [0, -3, 3, -3, 0] } : { x: 0 }}
              transition={h.bad ? { repeat: Infinity, duration: 0.45 } : {}}
              className={`rounded-xl p-2 border flex flex-col items-center gap-1 ${
                h.bad
                  ? 'bg-rose-950/50 border-rose-500'
                  : i === 2 && isOk
                  ? 'bg-emerald-950/40 border-emerald-400'
                  : 'bg-slate-900/90 border-slate-700'
              }`}
            >
              {h.bad ? <AlertTriangle size={18} className="text-rose-400" /> : <Home size={18} className={i === 2 && isOk ? 'text-emerald-400' : 'text-cyan-400'} />}
              <span className="text-[10px] font-bold text-white">{h.label}</span>
              <span className={`font-mono-code text-[10px] font-bold ${h.bad ? 'text-rose-300' : 'text-cyan-300'}`}>
                192.168.10{h.ip}
              </span>
            </motion.div>
          ))}
        </div>

        <div className={`text-[11px] font-mono-code text-center flex items-center justify-center gap-1.5 ${isOk ? 'text-emerald-300' : 'text-rose-300'}`}>
          {isOk ? (
            <>
              <Send size={12} /> Paket data sampai tepat di PC C (.3)!
            </>
          ) : (
            <>
              <HelpCircle size={12} /> Kurir bingung: siapa pemilik (.2)?
            </>
          )}
        </div>
      </div>

      {/* Penjelasan APA & KENAPA */}
      <div className={`rounded-2xl bg-slate-950/75 border p-4 space-y-2 ${isOk ? 'border-emerald-500/40' : 'border-rose-500/40'}`}>
        <p className="text-xs text-slate-200 leading-relaxed">
          <strong className="text-white">Apa itu:</strong> Alamat IP (seperti <code className="text-cyan-300">192.168.10.5</code>) adalah identitas unik setiap komputer di dalam jaringan.
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          <strong className="text-emerald-300">Kenapa harus unik:</strong>{' '}
          {isOk
            ? 'Dengan IP berbeda, switch/router tahu persis ke komputer mana data harus dikirim tanpa salah alamat.'
            : 'Jika dua komputer memakai IP sama, koneksi akan putus-nyambung (IP Conflict) karena paket saling berebut.'}
        </p>
      </div>
    </div>
  );
}
