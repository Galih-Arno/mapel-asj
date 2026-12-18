import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Lock, Save, Terminal } from 'lucide-react';
import { api } from '../../lib/api';
import { useStudentStore } from '../../store/useStudentStore';

interface Mission {
  id: string;
  label: string;
  check: (cmd: string) => boolean;
}

const MISSIONS_BY_MODULE: Record<string, Mission[]> = {
  'ATP-01': [
    { id: 'm1', label: 'Cek IP aktif (ip a)', check: (c) => c.startsWith('ip a') || c.startsWith('ip addr') },
    { id: 'm2', label: 'Buat folder kerja (mkdir asj)', check: (c) => c.startsWith('mkdir ') },
    { id: 'm3', label: 'Uji koneksi gateway (ping 192.168.10.254)', check: (c) => c.startsWith('ping ') },
  ],
  'ATP-02': [
    { id: 'm1', label: 'Cek direktori aktif (pwd)', check: (c) => c === 'pwd' },
    { id: 'm2', label: 'Daftar isi direktori (ls)', check: (c) => c.startsWith('ls') },
    { id: 'm3', label: 'Filter log dengan pipe (grep)', check: (c) => c.includes('grep') },
  ],
};

const QUICK_CMDS = ['help', 'pwd', 'ls', 'mkdir asj', 'ip a', 'ping 192.168.10.254', 'clear'];

export default function TerminalSim({ kodeModul }: { kodeModul: string }) {
  const { activeStudent, isLabDone, refreshProgress } = useStudentStore();
  const missions = MISSIONS_BY_MODULE[kodeModul] || MISSIONS_BY_MODULE['ATP-01'];

  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('~');
  const [folders, setFolders] = useState<string[]>(['tugas', 'dokumentasi']);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [logs, setLogs] = useState<{ cmd: string; out: string }[]>([
    {
      cmd: 'init',
      out: `Lab ${kodeModul} siap. Selesaikan misi di bawah lalu simpan skor lab (Mode Latihan tetap aktif setelah terkunci).`,
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const lockedLab = isLabDone(kodeModul);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const runCmd = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...args] = trimmed.split(/\s+/);
    let out = '';

    switch (cmd.toLowerCase()) {
      case 'help':
        out = 'Perintah: help, pwd, ls, mkdir <nama>, cd <nama>, ip a, ping <ip>, grep <kata>, clear';
        break;
      case 'pwd':
        out = cwd === '~' ? '/home/siswa' : `/home/siswa/${cwd.replace('~/', '')}`;
        break;
      case 'ls':
        out = folders.join('   ');
        break;
      case 'mkdir':
        if (!args[0]) {
          out = 'mkdir: sebutkan nama folder (contoh: mkdir asj)';
        } else if (!folders.includes(args[0])) {
          setFolders((p) => [...p, args[0]]);
          out = `Folder "${args[0]}" dibuat.`;
        } else {
          out = `Folder "${args[0]}" sudah ada.`;
        }
        break;
      case 'cd':
        if (!args[0] || args[0] === '~' || args[0] === '..') {
          setCwd('~');
          out = 'Kembali ke ~';
        } else if (folders.includes(args[0])) {
          setCwd(`~/${args[0]}`);
          out = `Masuk ke ${args[0]}`;
        } else {
          out = `cd: ${args[0]} tidak ditemukan.`;
        }
        break;
      case 'ip':
        out = '2: enp0s3: <UP,LOWER_UP> inet 192.168.10.1/24 brd 192.168.10.255';
        break;
      case 'ping':
        out = `PING ${args[0] || '192.168.10.254'}: 64 bytes icmp_seq=1 ttl=64 time=0.4 ms`;
        break;
      case 'grep':
        out = 'Dec 18 10:00:01 lab-server sshd[102]: Accepted publickey for siswa';
        break;
      case 'clear':
        setLogs([]);
        return;
      default:
        out = `Perintah "${cmd}" tidak dikenal. Ketik "help".`;
    }

    const matched = missions.filter((m) => m.check(trimmed.toLowerCase())).map((m) => m.id);
    if (matched.length) {
      setDoneIds((prev) => Array.from(new Set([...prev, ...matched])));
    }

    setLogs((prev) => [...prev, { cmd: trimmed, out }]);
  };

  const skor = Math.round((doneIds.length / missions.length) * 100);

  const handleSaveLab = async () => {
    if (!activeStudent || lockedLab || saving) return;
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await api.submitLab({
        nisn: activeStudent.nisn,
        kode_modul: kodeModul,
        skor,
        misi_selesai: doneIds,
      });
      await refreshProgress();
      setSaveMsg(res.message);
    } catch (e) {
      setSaveMsg((e as Error).message || 'Gagal menyimpan skor lab.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-fuchsia-500/30 bg-slate-900/70 overflow-hidden">
      <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Terminal size={15} className="text-fuchsia-400" />
          <span>siswa@lab-asj:{cwd}$</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          {lockedLab ? (
            <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 font-bold inline-flex items-center gap-1">
              <Lock size={12} /> Skor Lab Terkunci: {lockedLab.skor} (Sandbox)
            </span>
          ) : (
            <button
              type="button"
              disabled={!activeStudent || doneIds.length === 0 || saving}
              onClick={() => void handleSaveLab()}
              className="px-3 py-1 rounded-xl bg-emerald-400 text-slate-950 font-extrabold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Save size={13} /> {saving ? 'Menyimpan...' : `Simpan Lab (${skor})`}
            </button>
          )}
        </div>
      </div>

      {/* Checklist Misi */}
      <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex flex-wrap gap-2">
        {missions.map((m) => {
          const ok = doneIds.includes(m.id);
          return (
            <span
              key={m.id}
              className={`text-[11px] px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 ${
                ok
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200 font-semibold'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <CheckCircle2 size={12} className={ok ? 'text-emerald-400' : 'text-slate-600'} />
              {m.label}
            </span>
          );
        })}
      </div>

      {/* Tombol Cepat HP */}
      <div className="px-3 py-2 bg-slate-950/70 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto">
        {QUICK_CMDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => runCmd(c)}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 hover:border-cyan-400 shrink-0"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="p-4 bg-[#060711] font-mono text-xs sm:text-sm h-52 overflow-y-auto space-y-2.5">
        {logs.map((l, i) => (
          <div key={i}>
            {l.cmd !== 'init' && (
              <div className="text-cyan-300">
                <span className="text-emerald-400">$</span> {l.cmd}
              </div>
            )}
            <pre className="text-slate-300 whitespace-pre-wrap break-words">{l.out}</pre>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCmd(input);
          setInput('');
        }}
        className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik perintah lalu Enter..."
          className="flex-1 min-w-0 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none"
        />
        <button type="submit" className="px-3.5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold">
          Jalankan
        </button>
      </form>

      {saveMsg && (
        <div className="px-4 py-2 bg-emerald-950/50 border-t border-emerald-500/30 text-xs text-emerald-200">
          {saveMsg}
        </div>
      )}
    </div>
  );
}
