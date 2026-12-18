import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, RefreshCw, RotateCcw, X } from 'lucide-react';
import { api, KELAS_LIST, Student } from '../lib/api';
import { useGuruStore } from '../store/useGuruStore';

const KKTP = 75;

function predikat(n: number | null) {
  if (n === null) return '-';
  if (n >= 90) return 'A';
  if (n >= 80) return 'B';
  if (n >= KKTP) return 'C';
  return 'D';
}

export default function GuruGradesPage() {
  const { token, kelas, data, loading, setKelas, refresh } = useGuruStore();
  const [selected, setSelected] = useState<Student | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (token) void refresh();
  }, [token, refresh]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  if (!token) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center space-y-3">
        <p className="text-sm text-slate-300">Sesi guru belum aktif.</p>
        <Link to="/guru" className="inline-block px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold">
          Masuk di Kontrol Guru
        </Link>
      </div>
    );
  }

  const students = data?.students || [];
  const quizLogs = data?.quizLogs || [];
  const labLogs = data?.labLogs || [];
  const manualGrades = data?.manualGrades || [];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold">
          {toast}
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Dashboard Penilaian ({kelas})</h1>
          <p className="text-xs text-slate-400">Klik nama siswa untuk detail &amp; reset remedial terpisah.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/guru"
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Kontrol Kelas
          </Link>
          <button
            onClick={() => void refresh()}
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <a
            href={api.exportCsvUrl(kelas, token)}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download size={14} /> Ekspor CSV
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {KELAS_LIST.map((k) => (
          <button
            key={k}
            onClick={() => void setKelas(k)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border ${
              kelas === k ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px] text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
              <th className="py-3 px-3 w-12">No</th>
              <th className="py-3 px-3">Nama</th>
              <th className="py-3 px-3 text-center">Kuis (25%)</th>
              <th className="py-3 px-3 text-center">Lab (35%)</th>
              <th className="py-3 px-3 text-center">STS (20%)</th>
              <th className="py-3 px-3 text-center">SAS (20%)</th>
              <th className="py-3 px-3 text-center">Akhir</th>
              <th className="py-3 px-3 text-center">Pred</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {students.map((s) => {
              const qList = quizLogs.filter((q) => q.nisn === s.nisn);
              const lList = labLogs.filter((l) => l.nisn === s.nisn);
              const avgQ = qList.length ? Math.round(qList.reduce((a, b) => a + b.skor, 0) / qList.length) : null;
              const avgL = lList.length ? Math.round(lList.reduce((a, b) => a + b.skor, 0) / lList.length) : null;
              const sts = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS')?.nilai ?? null;
              const sas = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS')?.nilai ?? null;

              const vals = [avgQ, avgL, sts, sas].filter((v): v is number => typeof v === 'number');
              const akhir = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;

              return (
                <tr key={s.nisn} className="hover:bg-slate-900/60">
                  <td className="py-2.5 px-3 font-mono text-slate-400">{String(s.no_absen).padStart(2, '0')}</td>
                  <td className="py-2.5 px-3">
                    <button
                      onClick={() => setSelected(s)}
                      className="font-bold text-white hover:text-cyan-300 text-left"
                    >
                      {s.nama}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono">{avgQ ?? '—'}</td>
                  <td className="py-2.5 px-3 text-center font-mono">{avgL ?? '—'}</td>
                  {(['STS', 'SAS'] as const).map((tp) => {
                    const current = tp === 'STS' ? sts : sas;
                    return (
                      <td key={tp} className="py-2.5 px-3 text-center">
                        <input
                          type="text"
                          inputMode="numeric"
                          defaultValue={current ?? ''}
                          onBlur={async (e) => {
                            const val = Number(e.target.value);
                            if (e.target.value === '' || Number.isNaN(val) || val < 0 || val > 100) return;
                            await api.guruManualGrade({ nisn: s.nisn, kode_tp: tp, nilai: Math.round(val) }, token);
                            await refresh();
                            notify(`Nilai ${tp} ${s.nama} tersimpan`);
                          }}
                          className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono text-white"
                        />
                      </td>
                    );
                  })}
                  <td className="py-2.5 px-3 text-center font-mono font-extrabold text-cyan-300">{akhir ?? '—'}</td>
                  <td className="py-2.5 px-3 text-center font-extrabold text-white">{predikat(akhir)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl border border-cyan-500/40 bg-slate-900 p-6 max-w-md w-full space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">{selected.nama}</h2>
                <p className="text-xs text-slate-400">{selected.kelas}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-2">
              {quizLogs.filter((q) => q.nisn === selected.nisn).map((q) => (
                <div
                  key={q.kode_modul}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                >
                  <span className="font-mono text-white">
                    {q.kode_modul} • Skor <strong>{q.skor}</strong>
                  </span>
                  <button
                    onClick={async () => {
                      if (!confirm(`Reset ${q.kode_modul} untuk ${selected.nama}?`)) return;
                      await api.guruResetAttempt({ nisn: selected.nisn, kode_modul: q.kode_modul }, token);
                      await refresh();
                      notify(`Reset ${q.kode_modul} berhasil`);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-200 font-bold inline-flex items-center gap-1"
                  >
                    <RotateCcw size={12} /> Reset Remedial
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
