import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Circle, Lock, RotateCcw, Send, Terminal } from 'lucide-react';
import { api } from '../../lib/api';
import { useStudentStore } from '../../store/useStudentStore';
import { getLabConfig } from '../../data/modules/labs';

interface TerminalSimProps {
  kodeModul: string;
  labKey?: string;
}

export default function TerminalSim({ kodeModul, labKey }: TerminalSimProps) {
  const { activeStudent, isLabDone, refreshProgress } = useStudentStore();
  const absen = activeStudent?.no_absen || 1;
  const effectiveKey = (labKey || kodeModul).toUpperCase();

  const config = useMemo(() => getLabConfig(effectiveKey, absen), [effectiveKey, absen]);
  const lockedLog = isLabDone(kodeModul);

  const [input, setInput] = useState('');
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [logs, setLogs] = useState<{ cmd: string; out: string }[]>([
    {
      cmd: 'init',
      out: `${config.welcome}\nKetik perintah Linux secara mandiri lalu tekan Enter.`,
    },
  ]);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDoneIds([]);
    setSaveMsg(null);
    setLogs([
      {
        cmd: 'init',
        out: `${config.welcome}\nKetik perintah Linux secara mandiri lalu tekan Enter.`,
      },
    ]);
  }, [config]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const skorLab = Math.round((doneIds.length / Math.max(1, config.missions.length)) * 100);
  const ctx = {
    absen,
    ip: `192.168.10.${absen}`,
    domain: `siswa${absen}.lab.local`,
    host: `srv-asj-${String(absen).padStart(2, '0')}`,
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    if (cmd.toLowerCase() === 'clear') {
      setLogs([{ cmd: 'init', out: config.welcome }]);
      setInput('');
      return;
    }

    const out = config.respond(cmd, ctx);
    setLogs((prev) => [...prev, { cmd, out }]);

    const nextDone = [...doneIds];
    config.missions.forEach((m) => {
      if (m.match(cmd, ctx) && !nextDone.includes(m.id)) {
        nextDone.push(m.id);
      }
    });
    if (nextDone.length !== doneIds.length) {
      setDoneIds(nextDone);
    }
    setInput('');
  };

  const handleSave = async () => {
    if (!activeStudent?.nisn) {
      setSaveMsg('Identitas siswa belum aktif. Pilih kelas & nama di halaman utama.');
      return;
    }
    if (lockedLog) return;

    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await api.submitLab({
        nisn: activeStudent.nisn,
        kode_modul: kodeModul.toUpperCase(),
        skor: skorLab,
        misi_selesai: doneIds,
      });
      await refreshProgress();
      setSaveMsg(res.message || `Skor Lab ${kodeModul} tersimpan: ${skorLab}/100 (Mode Latihan aktif).`);
    } catch (e) {
      setSaveMsg((e as Error).message || 'Gagal menyimpan skor lab.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 overflow-hidden">
      {/* Header Misi */}
      <div className="p-4 sm:p-5 bg-slate-950/90 border-b border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-white">
            <Terminal size={16} className="text-cyan-300" />
            <span>{config.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {lockedLog && (
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-400/50 text-amber-200 inline-flex items-center gap-1">
                <Lock size={12} /> Mode Latihan • Nilai Resmi: {lockedLog.skor}
              </span>
            )}
            <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
              Skor Lab: {skorLab}/100 ({doneIds.length}/{config.missions.length})
            </span>
          </div>
        </div>

        <p className="text-[11px] font-mono text-slate-400">
          Host: <span className="text-cyan-300">{ctx.host}</span> • IP:{' '}
          <span className="text-cyan-300">{ctx.ip}</span> • Domain:{' '}
          <span className="text-cyan-300">{ctx.domain}</span>
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {config.missions.map((m) => {
            const ok = doneIds.includes(m.id);
            return (
              <div
                key={m.id}
                className={`p-3 rounded-xl border text-xs space-y-1 transition ${
                  ok
                    ? 'bg-emerald-950/35 border-emerald-500/45 text-emerald-200'
                    : 'bg-slate-900/70 border-slate-800 text-slate-200'
                }`}
              >
                <div className="flex items-start gap-2 font-semibold">
                  {ok ? (
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle size={14} className="text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <span>{m.label}</span>
                </div>
                {!ok && <p className="text-[11px] text-slate-400 pl-5">Petunjuk: {m.clue}</p>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Layar Output Terminal */}
      <div className="p-4 bg-[#060711] font-mono text-xs sm:text-sm h-56 overflow-y-auto space-y-2.5 whitespace-pre-wrap">
        {logs.map((l, idx) => (
          <div key={idx} className="space-y-0.5">
            {l.cmd !== 'init' && (
              <div className="text-emerald-300 font-bold">
                siswa@{ctx.host}:~$ {l.cmd}
              </div>
            )}
            <div className="text-slate-300">{l.out}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input Perintah Mandiri & Simpan */}
      <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex-1 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ketik perintah Linux lalu tekan Enter..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs transition"
          >
            Jalankan
          </button>
        </form>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving || doneIds.length === 0 || Boolean(lockedLog)}
            onClick={() => void handleSave()}
            className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-500/30 disabled:opacity-40 transition"
          >
            <Send size={13} />
            {lockedLog ? 'Terkunci (Latihan)' : saving ? 'Menyimpan...' : 'Simpan Lab'}
          </button>
          <button
            type="button"
            onClick={() => {
              setDoneIds([]);
              setSaveMsg(null);
              setLogs([{ cmd: 'init', out: config.welcome }]);
            }}
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
            title="Bersihkan sesi latihan"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {saveMsg && (
        <div className="px-4 py-2 text-xs bg-slate-900 border-t border-slate-800 text-cyan-200">
          {saveMsg}
        </div>
      )}
    </div>
  );
}
