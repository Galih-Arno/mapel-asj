import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Download, Layers, RefreshCw, RotateCcw, X } from 'lucide-react';
import { api, KELAS_LIST, Student } from '../lib/api';
import { MODULE_CATALOG } from '../data/modules/catalog';
import { useGuruStore } from '../store/useGuruStore';
import GuruLayout from '../components/layout/GuruLayout';

const toFiniteScore = (obj: unknown, ...keys: string[]): number | null => {
  if (!obj || typeof obj !== 'object') return null;
  const rec = obj as Record<string, unknown>;
  for (const k of keys) {
    const v = rec[k];
    if (v !== undefined && v !== null && v !== '') {
      const n = Number(v);
      if (Number.isFinite(n)) return n;
    }
  }
  return null;
};

const calcNormalizedFinal = (
  avgQ: number | null,
  avgL: number | null,
  sts: number | null,
  sas: number | null
): number | null => {
  let weighted = 0;
  let totalWeight = 0;
  if (avgQ !== null && Number.isFinite(avgQ)) { weighted += avgQ * 0.25; totalWeight += 0.25; }
  if (avgL !== null && Number.isFinite(avgL)) { weighted += avgL * 0.35; totalWeight += 0.35; }
  if (sts !== null && Number.isFinite(sts))   { weighted += sts * 0.20;  totalWeight += 0.20; }
  if (sas !== null && Number.isFinite(sas))   { weighted += sas * 0.20;  totalWeight += 0.20; }
  return totalWeight > 0 ? Math.round(weighted / totalWeight) : null;
};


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
  const activeTingkat = kelas.startsWith('XII') ? 'XII' : 'XI';
  const tpList = useMemo(() => {
    const map = new Map<string, { tpKode: string; lingkupMateri: string; modules: typeof MODULE_CATALOG }>();
    for (const m of MODULE_CATALOG.filter((item) => item.tingkat === activeTingkat)) {
      const cur = map.get(m.tpKode);
      if (!cur) {
        map.set(m.tpKode, { tpKode: m.tpKode, lingkupMateri: m.lingkupMateri, modules: [m] });
      } else {
        cur.modules.push(m);
      }
    }
    return Array.from(map.values());
  }, [activeTingkat]);

  const [selectedTp, setSelectedTp] = useState<string>(tpList[0]?.tpKode || 'TP-1');
  const [onlyCompleted, setOnlyCompleted] = useState<boolean>(true);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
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

  const activeTpMeta = tpList.find((t) => t.tpKode === selectedTp) || tpList[0];
  const tpModuleCodes = activeTpMeta.modules.map((m) => m.kode);

  const students = data?.students || [];
  const quizLogs = data?.quizLogs || [];
  const labLogs = data?.labLogs || [];
  const manualGrades = data?.manualGrades || [];

  const rows = students
    .map((s) => {
      const qTp = quizLogs.filter((q) => q.nisn === s.nisn && tpModuleCodes.includes(q.kode_modul));
      const lTp = labLogs.filter((l) => l.nisn === s.nisn && tpModuleCodes.includes(l.kode_modul));
      const completedCodes = new Set([...qTp.map((q) => q.kode_modul), ...lTp.map((l) => l.kode_modul)]);
      const completedCount = completedCodes.size;

      const avgQ = qTp.length ? Math.round(qTp.reduce((a, b) => a + b.skor, 0) / qTp.length) : null;
      const avgL = lTp.length ? Math.round(lTp.reduce((a, b) => a + (toFiniteScore(b, 'skor_lab', 'skor') ?? 0), 0) / lTp.length) : null;
      const sts = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS')?.nilai ?? null;
      const sas = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS')?.nilai ?? null;

      const hasAny = avgQ !== null || avgL !== null || sts !== null || sas !== null;
      const akhir = hasAny
        ? calcNormalizedFinal(avgQ, avgL, sts, sas)
        : null;

      return { student: s, qTp, lTp, completedCount, avgQ, avgL, sts, sas, akhir };
    })
    .filter((r) => (!onlyCompleted ? true : r.completedCount > 0));

  return (
    <GuruLayout
      title={`Rekap Nilai TP (${kelas})`}
      subtitle="Pilih TP untuk melihat ATP, Lingkup Materi, dan progres nilai siswa."
    >
      <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold">
          {toast}
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase text-emerald-300">Penilaian Utama • Berbasis TP</span>
          <h1 className="text-2xl font-extrabold text-white">Rekap Nilai ({kelas})</h1>
          <p className="text-xs text-slate-400">
            Klik TP untuk melihat ATP &amp; Lingkup Materi serta detail nilai siswa yang sudah menyelesaikan roadmap.
          </p>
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
          <button
            type="button"
            onClick={async () => {
              try {
                await api.exportCsv(kelas, token);
                notify('CSV berhasil diunduh.');
              } catch (e) {
                notify((e as Error).message || 'Gagal ekspor CSV.');
              }
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download size={14} /> Ekspor CSV
          </button>
        </div>
      </div>

      {/* Selector Kelas & Mode Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        <button
          type="button"
          onClick={() => setOnlyCompleted((v) => !v)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 ${
            onlyCompleted
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
              : 'bg-slate-950 border-slate-700 text-slate-300'
          }`}
        >
          <CheckCircle2 size={13} />
          {onlyCompleted ? 'Filter: Ada Progres' : 'Filter: Semua Siswa'}
        </button>
      </div>

      {/* Selector TP Aktif */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          {tpList.map((tp) => {
            const active = tp.tpKode === selectedTp;
            return (
              <button
                key={tp.tpKode}
                type="button"
                onClick={() => setSelectedTp(tp.tpKode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition ${
                  active
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                {tp.tpKode}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-800 pt-3">
          <div className="flex items-center gap-2 text-slate-200">
            <Layers size={14} className="text-emerald-300 shrink-0" />
            <span>
              <strong className="text-white">{activeTpMeta.tpKode}</strong> • LM:{' '}
              <span className="text-cyan-300 font-semibold">{activeTpMeta.lingkupMateri}</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeTpMeta.modules.map((m) => (
              <span
                key={m.kode}
                className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300"
              >
                {m.kode}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabel Nilai */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px] text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400">
              <th className="py-3 px-3 w-12">No</th>
              <th className="py-3 px-3">Nama</th>
              <th className="py-3 px-3 text-center">Roadmap TP</th>
              <th className="py-3 px-3 text-center">Kuis (25%)</th>
              <th className="py-3 px-3 text-center">Lab (35%)</th>
              <th className="py-3 px-3 text-center">STS (20%)</th>
              <th className="py-3 px-3 text-center">SAS (20%)</th>
              <th className="py-3 px-3 text-center">Akhir</th>
              <th className="py-3 px-3 text-center">Pred</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-8 text-center text-slate-400">
                  Belum ada siswa yang menyelesaikan modul pada {activeTpMeta.tpKode}. Matikan filter untuk melihat semua.
                </td>
              </tr>
            ) : (
              rows.map(({ student: s, qTp, lTp, completedCount, avgQ, avgL, sts, sas, akhir }) => (
                <tr key={s.nisn} className="hover:bg-slate-900/60">
                  <td className="py-2.5 px-3 font-mono text-slate-400">{String(s.no_absen).padStart(2, '0')}</td>
                  <td className="py-2.5 px-3">
                    <button
                      onClick={() => setSelectedStudent(s)}
                      className="font-bold text-white hover:text-cyan-300 text-left"
                    >
                      {s.nama}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-emerald-300">
                    {completedCount}/{tpModuleCodes.length}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono">
                    {avgQ ?? '—'} {qTp.length ? `(${qTp.length})` : ''}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono">
                    {avgL ?? '—'} {lTp.length ? `(${lTp.length})` : ''}
                  </td>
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
                          className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-500/80 focus:border-cyan-400 focus:outline-none text-center font-mono text-white"
                        />
                      </td>
                    );
                  })}
                  <td className="py-2.5 px-3 text-center font-mono font-extrabold text-cyan-300">{akhir ?? '—'}</td>
                  <td className="py-2.5 px-3 text-center font-extrabold text-white">{predikat(akhir)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Detail per ATP */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl border border-cyan-500/40 bg-slate-900 p-6 max-w-lg w-full space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">{selectedStudent.nama}</h2>
                <p className="text-xs text-slate-400">
                  {selectedStudent.kelas} • Rincian {activeTpMeta.tpKode} ({activeTpMeta.lingkupMateri})
                </p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2">
              {activeTpMeta.modules.map((m) => {
                const q = quizLogs.find((x) => x.nisn === selectedStudent.nisn && x.kode_modul === m.kode);
                const l = labLogs.find((x) => x.nisn === selectedStudent.nisn && x.kode_modul === m.kode);
                return (
                  <div
                    key={m.kode}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-cyan-300">{m.kode}</span> —{' '}
                      <span className="text-white font-semibold">{m.judul}</span>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Kuis: <strong>{q ? q.skor : '—'}</strong> • Lab: <strong>{l ? l.skor : '—'}</strong>
                      </div>
                    </div>
                    {q && (
                      <button
                        onClick={async () => {
                          if (!confirm(`Reset kuis ${m.kode} untuk ${selectedStudent.nama}?`)) return;
                          await api.guruResetAttempt({ nisn: selectedStudent.nisn, kode_modul: m.kode }, token);
                          await refresh();
                          notify(`Reset ${m.kode} berhasil`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-200 font-bold inline-flex items-center gap-1"
                      >
                        <RotateCcw size={12} /> Reset Kuis
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
    </GuruLayout>
  );
}
