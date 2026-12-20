import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Layers, RefreshCw, RotateCcw, X } from 'lucide-react';
import GuruLayout from '../components/layout/GuruLayout';
import { api, KELAS_LIST, Student } from '../lib/api';
import { MODULE_CATALOG } from '../data/modules/catalog';
import { useGuruStore } from '../store/useGuruStore';

const KKTP = 75;

function predikat(n: number | null) {
  if (n === null || Number.isNaN(n)) return '-';
  if (n >= 90) return 'A';
  if (n >= 80) return 'B';
  if (n >= KKTP) return 'C';
  return 'D';
}

function getNumericScore(entry: unknown, keys: string[]): number | null {
  if (!entry || typeof entry !== 'object') return null;
  const obj = entry as Record<string, unknown>;
  for (const k of keys) {
    const v = obj[k];
    if (typeof v === 'number' && Number.isFinite(v)) return v;
  }
  return null;
}

function calcWeightedScore(
  avgQ: number | null,
  avgL: number | null,
  sts: number | null,
  sas: number | null
): number | null {
  let total = 0;
  let weight = 0;
  if (avgQ !== null) {
    total += 0.25 * avgQ;
    weight += 0.25;
  }
  if (avgL !== null) {
    total += 0.35 * avgL;
    weight += 0.35;
  }
  if (sts !== null) {
    total += 0.2 * sts;
    weight += 0.2;
  }
  if (sas !== null) {
    total += 0.2 * sas;
    weight += 0.2;
  }
  return weight > 0 ? Math.round(total / weight) : null;
}

export default function GuruGradesPage() {
  const { token, kelas, data, loading, setKelas, refresh } = useGuruStore();

  const tingkatAktif = kelas.startsWith('XII') ? 'XII' : 'XI';

  const tpList = useMemo(() => {
    const filtered = MODULE_CATALOG.filter((m) => m.tingkat === tingkatAktif);
    const source = filtered.length > 0 ? filtered : MODULE_CATALOG;
    const map = new Map<
      string,
      { tpKode: string; lingkupMateri: string; modules: typeof MODULE_CATALOG }
    >();
    for (const m of source) {
      const cur = map.get(m.tpKode);
      if (!cur) {
        map.set(m.tpKode, {
          tpKode: m.tpKode,
          lingkupMateri: m.lingkupMateri,
          modules: [m],
        });
      } else {
        cur.modules.push(m);
      }
    }
    return Array.from(map.values());
  }, [tingkatAktif]);

  const [selectedTp, setSelectedTp] = useState<string>('');
  const [filterMode, setFilterMode] = useState<'all' | 'progress' | 'complete'>('all');
  const [showResetClassModal, setShowResetClassModal] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState('');
  const [resetClassBusy, setResetClassBusy] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [draftGrades, setDraftGrades] = useState<Record<string, string>>({});

  useEffect(() => { setDraftGrades({}); }, [kelas, selectedTp]);

  // Sinkronkan selectedTp saat pindah jenjang kelas
  useEffect(() => {
    if (tpList.length > 0 && !tpList.some((t) => t.tpKode === selectedTp)) {
      setSelectedTp(tpList[0].tpKode);
    }
  }, [tpList, selectedTp]);

  useEffect(() => {
    if (token) void refresh();
  }, [token, refresh]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  if (!token) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center space-y-3 max-w-sm w-full">
          <p className="text-sm text-slate-300">Sesi guru belum aktif.</p>
          <Link
            to="/guru"
            className="inline-block px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 text-xs font-extrabold hover:bg-cyan-300 transition"
          >
            Masuk ke Panel Guru
          </Link>
        </div>
      </div>
    );
  }

  const activeTpMeta = tpList.find((t) => t.tpKode === selectedTp) || tpList[0];
  const tpModuleCodes = activeTpMeta ? activeTpMeta.modules.map((m) => m.kode) : [];

  const students = data?.students || [];
  const quizLogs = data?.quizLogs || [];
  const labLogs = data?.labLogs || [];
  const manualGrades = data?.manualGrades || [];

  const allRows = [...students]
    .sort((a, b) => a.no_absen - b.no_absen)
    .map((s) => {
      const qTp = quizLogs.filter(
        (q) => q.nisn === s.nisn && tpModuleCodes.includes(q.kode_modul)
      );
      const lTp = labLogs.filter(
        (l) => l.nisn === s.nisn && tpModuleCodes.includes(l.kode_modul)
      );

      const qScores = qTp
        .map((q) => getNumericScore(q, ['skor']))
        .filter((v): v is number => v !== null);
      const lScores = lTp
        .map((l) => getNumericScore(l, ['skor_lab', 'skor']))
        .filter((v): v is number => v !== null);

      const completedCodes = new Set([
        ...qTp.map((q) => q.kode_modul),
        ...lTp.map((l) => l.kode_modul),
      ]);
      const completedCount = completedCodes.size;

      const avgQ = qScores.length
        ? Math.round(qScores.reduce((a, b) => a + b, 0) / qScores.length)
        : null;
      const avgL = lScores.length
        ? Math.round(lScores.reduce((a, b) => a + b, 0) / lScores.length)
        : null;
      const sts =
        manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS')?.nilai ?? null;
      const sas =
        manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS')?.nilai ?? null;

      const akhir = calcWeightedScore(avgQ, avgL, sts, sas);

      return { student: s, qScores, lScores, completedCount, avgQ, avgL, sts, sas, akhir };
    });

  const rows = allRows.filter((r) => {
    if (filterMode === 'progress') return r.completedCount > 0;
    if (filterMode === 'complete')
      return tpModuleCodes.length > 0 && r.completedCount >= tpModuleCodes.length;
    return true;
  });

  return (
    <GuruLayout
      title={`Penilaian Siswa (${kelas})`}
      subtitle="Pantau ketercapaian nilai per TP, input STS/SAS, dan ekspor leger CSV. Bobot normalisasi: 25% Kuis, 35% Lab, 20% STS, 20% SAS."
    >
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold shadow-xl">
          {toast}
        </div>
      )}

      {/* Baris Filter 4 Rombel + Aksi */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap p-1 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
          {KELAS_LIST.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => void setKelas(k)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                kelas === k
                  ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-200'
                  : 'border border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setResetConfirmText('');
              setShowResetClassModal(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 hover:bg-rose-900/70 text-xs font-bold inline-flex items-center gap-1.5 transition"
            title="Bersihkan seluruh data nilai uji coba kelas aktif"
          >
            <RotateCcw size={13} /> Reset Data Uji
          </button>
          <button
            type="button"
            onClick={() => void refresh()}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-cyan-400/60 inline-flex items-center gap-1.5 transition"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Muat Ulang
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await api.exportCsv(kelas, token);
                notify(`CSV nilai ${kelas} berhasil diunduh`);
              } catch (e) {
                notify((e as Error).message || 'Gagal mengekspor CSV');
              }
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-900/70 text-xs font-bold inline-flex items-center gap-1.5 transition"
          >
            <Download size={13} /> Ekspor CSV
          </button>
        </div>
      </div>

      {/* Selector TP & Filter Status */}
      {activeTpMeta && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {tpList.map((tp) => {
                const active = tp.tpKode === activeTpMeta.tpKode;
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

            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'progress', label: 'Ada Progres' },
                  { id: 'complete', label: 'Selesai TP' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterMode(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    filterMode === f.id
                      ? 'bg-slate-800 border-slate-600 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-800/80 pt-3">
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
      )}

      {/* Tabel Nilai */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[760px] text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-mono uppercase text-slate-400">
              <th className="py-3 px-3 w-12">No</th>
              <th className="py-3 px-3">Nama Siswa</th>
              <th className="py-3 px-3 text-center">Progres TP</th>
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
                  {loading
                    ? 'Memuat data penilaian...'
                    : 'Tidak ada siswa pada filter ini.'}
                </td>
              </tr>
            ) : (
              rows.map(
                ({ student: s, qScores, lScores, completedCount, avgQ, avgL, sts, sas, akhir }) => (
                  <tr key={s.nisn} className="hover:bg-slate-900/80">
                    <td className="py-2.5 px-3 font-mono text-slate-400">
                      {String(s.no_absen).padStart(2, '0')}
                    </td>
                    <td className="py-2.5 px-3">
                      <button
                        type="button"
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
                      {avgQ ?? '—'} {qScores.length ? `(${qScores.length})` : ''}
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono">
                      {avgL ?? '—'} {lScores.length ? `(${lScores.length})` : ''}
                    </td>
                    {(['STS', 'SAS'] as const).map((tp) => {
                      const current = tp === 'STS' ? sts : sas;
                      return (
                        <td key={tp} className="py-2.5 px-3 text-center">
                          <input
                            key={`${s.nisn}-${kelas}-${tp}-${current ?? 'empty'}`}
                            type="text"
                            inputMode="numeric"
                            value={draftGrades[`${s.nisn}-${kelas}-${tp}`] ?? (current !== undefined && current !== null ? String(current) : '')}
                            onChange={(e) => {
                              const nextVal = e.target.value;
                              if (nextVal === '' || /^\d{1,3}$/.test(nextVal)) {
                                setDraftGrades((prev) => ({
                                  ...prev,
                                  [`${s.nisn}-${kelas}-${tp}`]: nextVal,
                                }));
                              }
                            }}
                            placeholder="—"
                            onBlur={async (e) => {
                              const raw = e.target.value.trim();
                              if (raw === '') return;
                              const val = Number(raw);
                              if (Number.isNaN(val) || val < 0 || val > 100) {
                                notify('Nilai harus antara 0 - 100');
                                return;
                              }
                              if (current === Math.round(val)) return;
                              await api.guruManualGrade(
                                { nisn: s.nisn, kode_tp: tp, nilai: Math.round(val) },
                                token
                              );
                              await refresh();
                              notify(`Nilai ${tp} ${s.nama} tersimpan`);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                            }}
                            className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono text-white focus:outline-none focus:border-cyan-400"
                          />
                        </td>
                      );
                    })}
                    <td className="py-2.5 px-3 text-center font-mono font-extrabold text-cyan-300">
                      {akhir ?? '—'}
                    </td>
                    <td className="py-2.5 px-3 text-center font-extrabold text-white">
                      {predikat(akhir)}
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Detail per ATP */}
      {selectedStudent && activeTpMeta && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl border border-cyan-500/40 bg-slate-900 p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">{selectedStudent.nama}</h2>
                <p className="text-xs text-slate-400">
                  {selectedStudent.kelas} • Rincian {activeTpMeta.tpKode} ({activeTpMeta.lingkupMateri})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2">
              {activeTpMeta.modules.map((m) => {
                const q = quizLogs.find(
                  (x) => x.nisn === selectedStudent.nisn && x.kode_modul === m.kode
                );
                const l = labLogs.find(
                  (x) => x.nisn === selectedStudent.nisn && x.kode_modul === m.kode
                );
                const qVal = getNumericScore(q, ['skor']);
                const lVal = getNumericScore(l, ['skor_lab', 'skor']);

                return (
                  <div
                    key={m.kode}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-cyan-300">{m.kode}</span> —{' '}
                      <span className="text-white font-semibold">{m.judul}</span>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Kuis: <strong>{qVal ?? '—'}</strong> • Lab: <strong>{lVal ?? '—'}</strong>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {q && (
                        <button
                          type="button"
                          onClick={async () => {
                            await api.guruResetAttempt(
                              { nisn: selectedStudent.nisn, kode_modul: m.kode },
                              token
                            );
                            await refresh();
                            notify(`Reset kuis ${m.kode} berhasil`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-cyan-950/70 border border-cyan-500/40 text-cyan-200 font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw size={12} /> Kuis
                        </button>
                      )}
                      {l && (
                        <button
                          type="button"
                          onClick={async () => {
                            await api.guruResetLab(
                              { nisn: selectedStudent.nisn, kode_modul: m.kode },
                              token
                            );
                            await refresh();
                            notify(`Reset lab ${m.kode} berhasil`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw size={12} /> Lab
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          await api.guruResetAttempt(
                            { nisn: selectedStudent.nisn, kode_modul: m.kode },
                            token
                          );
                          await api.guruResetLab(
                            { nisn: selectedStudent.nisn, kode_modul: m.kode },
                            token
                          );
                          await api.guruResetReflection(
                            { nisn: selectedStudent.nisn, kode_modul: m.kode },
                            token
                          );
                          await refresh();
                          notify(`Reset semua (${m.kode}) berhasil`);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-rose-950/70 border border-rose-500/40 text-rose-200 font-bold inline-flex items-center gap-1"
                      >
                        <RotateCcw size={12} /> Semua
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Jawaban Esai / Refleksi (Exit Ticket) */}
            <div className="rounded-xl border border-purple-500/30 bg-slate-950/70 p-3.5 space-y-2 max-h-44 overflow-y-auto">
              <div className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
                Refleksi / Exit Ticket Siswa
              </div>
              {(() => {
                const atpSet = new Set(activeTpMeta.modules.map((m) => m.kode.toUpperCase()));
                const allRefs =
                  (data as { reflections?: { nisn?: string; kode_modul: string; jawaban_esai: string }[] } | null)
                    ?.reflections || [];
                const refs = allRefs.filter(
                  (rf) =>
                    rf.nisn === selectedStudent.nisn &&
                    atpSet.has(rf.kode_modul.toUpperCase())
                );
                if (refs.length === 0) {
                  return (
                    <p className="text-xs text-slate-500 italic">
                      Belum ada jawaban refleksi pada TP ini.
                    </p>
                  );
                }
                return refs.map((rf) => (
                  <div
                    key={rf.kode_modul}
                    className="space-y-1 border-t border-slate-800/80 first:border-t-0 pt-2 first:pt-0"
                  >
                    <span className="text-[10px] font-mono font-bold text-purple-200">
                      {rf.kode_modul}
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {rf.jawaban_esai}
                    </p>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Reset Data Uji Kelas */}
      {showResetClassModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl border border-rose-500/40 bg-slate-900 p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono text-rose-300 font-bold uppercase">
                  Pembersihan Data Uji Coba
                </div>
                <h2 className="text-lg font-extrabold text-white">Reset Kelas {kelas}</h2>
              </div>
              <button
                type="button"
                disabled={resetClassBusy}
                onClick={() => setShowResetClassModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Tindakan ini akan menghapus seluruh data <strong>Kuis, Lab, dan Refleksi</strong> yang
              sudah masuk pada modul aktif untuk kelas <strong className="text-white">{kelas}</strong>.
              Ketik <code className="px-1.5 py-0.5 rounded bg-slate-950 text-rose-300 font-mono">{kelas}</code> untuk konfirmasi.
            </p>
            <input
              type="text"
              value={resetConfirmText}
              onChange={(e) => setResetConfirmText(e.target.value)}
              placeholder={`Ketik "${kelas}"`}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-rose-400"
            />
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={resetClassBusy}
                onClick={() => setShowResetClassModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold hover:bg-slate-700 transition"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={resetClassBusy || resetConfirmText.trim() !== kelas}
                onClick={async () => {
                  setResetClassBusy(true);
                  try {
                    const targets = allRows.filter((r) => r.completedCount > 0);
                    for (const r of targets) {
                      for (const kode of tpModuleCodes) {
                        await api.guruResetAttempt({ nisn: r.student.nisn, kode_modul: kode }, token);
                        await api.guruResetLab({ nisn: r.student.nisn, kode_modul: kode }, token);
                        await api.guruResetReflection({ nisn: r.student.nisn, kode_modul: kode }, token);
                      }
                    }
                    await refresh();
                    setShowResetClassModal(false);
                    notify(`Data uji ${activeTpMeta?.tpKode ?? ''} kelas ${kelas} berhasil dibersihkan.`);
                  } catch (e) {
                    notify(e instanceof Error ? e.message : 'Gagal mereset data uji');
                  } finally {
                    setResetClassBusy(false);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-500 transition disabled:opacity-40"
              >
                {resetClassBusy ? 'Membersihkan...' : 'Ya, Reset Semua'}
              </button>
            </div>
          </div>
        </div>
      )}

    </GuruLayout>
  );
}
