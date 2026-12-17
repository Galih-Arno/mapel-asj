import React, { useState, useRef, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface LogEntry {
  cmd: string;
  out: string;
}

const QUICK_CMDS = ['help', 'ls', 'mkdir asj', 'cd asj', 'pwd', 'ip a', 'ping 192.168.10.254', 'clear'];

export default function TerminalSim() {
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('~');
  const [folders, setFolders] = useState<string[]>(['tugas', 'dokumentasi']);
  const [history, setHistory] = useState<LogEntry[]>([
    {
      cmd: 'welcome',
      out: 'Selamat datang di Simulator Terminal Pra-ASJ! Ketik perintah atau ketuk tombol cepat di bawah (ramah layar HP).',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...args] = trimmed.split(/\s+/);
    let out = '';

    switch (cmd.toLowerCase()) {
      case 'help':
        out = [
          'Perintah yang tersedia:',
          '  pwd           - tampilkan lokasi folder saat ini',
          '  ls            - lihat daftar folder',
          '  mkdir <nama>  - buat folder baru (contoh: mkdir asj)',
          '  cd <nama>     - pindah folder (atau cd .. untuk kembali)',
          '  ip a          - lihat contoh alamat IP lokal',
          '  ping <ip>     - uji koneksi simulasi',
          '  clear         - bersihkan layar terminal',
        ].join('\n');
        break;
      case 'pwd':
        out = cwd === '~' ? '/home/siswa' : `/home/siswa/${cwd.replace('~/', '')}`;
        break;
      case 'ls':
        out = folders.join('   ');
        break;
      case 'mkdir':
        if (!args[0]) {
          out = 'mkdir: mohon tuliskan nama folder (contoh: mkdir server)';
        } else if (folders.includes(args[0])) {
          out = `mkdir: folder "${args[0]}" sudah ada.`;
        } else {
          setFolders([...folders, args[0]]);
          out = `Folder "${args[0]}" berhasil dibuat! Ketik "ls" untuk mengecek.`;
        }
        break;
      case 'cd':
        if (!args[0] || args[0] === '~' || args[0] === '..') {
          setCwd('~');
          out = 'Pindah ke direktori home (~)';
        } else if (folders.includes(args[0])) {
          setCwd(`~/${args[0]}`);
          out = `Berhasil masuk ke folder ${args[0]}`;
        } else {
          out = `cd: ${args[0]}: folder tidak ditemukan.`;
        }
        break;
      case 'ip':
        out =
          '2: enp0s3: <BROADCAST,MULTICAST,UP>\n    inet 192.168.10.1/24 brd 192.168.10.255 scope global enp0s3';
        break;
      case 'ping':
        out = args[0]
          ? `PING ${args[0]}: 64 bytes icmp_seq=1 ttl=64 time=0.42 ms\nPING ${args[0]}: 64 bytes icmp_seq=2 ttl=64 time=0.38 ms\n--- koneksi berhasil! ---`
          : 'ping: tuliskan alamat tujuan (contoh: ping 192.168.10.254)';
        break;
      case 'clear':
        setHistory([]);
        return;
      default:
        out = `bash: ${cmd}: perintah belum dikenal. Ketik "help" untuk bantuan.`;
    }

    setHistory((prev) => [...prev, { cmd: trimmed, out }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="clay-card overflow-hidden border border-fuchsia-500/30">
      <div className="px-4 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
          <span className="ml-1.5 text-xs font-mono-code text-slate-300 flex items-center gap-1.5 truncate">
            <Terminal size={13} className="text-fuchsia-400 shrink-0" />
            siswa@lab-asj:{cwd}$
          </span>
        </div>
        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30 shrink-0">
          Simulasi Aman
        </span>
      </div>

      {/* Tombol Perintah Cepat (Mobile Friendly) */}
      <div className="px-3 py-2.5 bg-slate-900/70 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
        <span className="text-[10px] text-slate-400 font-semibold shrink-0">Ketuk Cepat:</span>
        {QUICK_CMDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => runCommand(q)}
            className="text-[11px] font-mono-code px-2.5 py-1 rounded-lg bg-slate-950 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 active:scale-95 transition shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="p-4 bg-[#070614] font-mono-code text-xs sm:text-sm h-60 sm:h-64 overflow-y-auto space-y-3">
        {history.map((entry, idx) => (
          <div key={idx}>
            {entry.cmd !== 'welcome' && (
              <div className="text-cyan-300 break-all">
                <span className="text-emerald-400">siswa@lab-asj:{cwd}$</span> {entry.cmd}
              </div>
            )}
            <pre className="text-slate-300 whitespace-pre-wrap mt-1 leading-relaxed break-words">{entry.out}</pre>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2">
        <span className="text-emerald-400 font-mono-code text-xs sm:text-sm pl-1">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik perintah (help, ls, mkdir asj)..."
          className="flex-1 min-w-0 bg-transparent text-white font-mono-code text-xs sm:text-sm focus:outline-none placeholder:text-slate-600"
        />
        <button type="submit" className="clay-btn-cyber px-3.5 py-2 text-xs font-bold shrink-0">
          Jalankan
        </button>
      </form>
    </div>
  );
}
