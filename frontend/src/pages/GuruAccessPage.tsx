import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Lock,
  LockOpen,
  RefreshCw,
  RotateCcw,
  MessageSquareText,
  ShieldCheck,
  X,
} from 'lucide-react';
import GuruLayout from '../components/layout/GuruLayout';
import { useGuruStore } from '../store/useGuruStore';
import { api, GuruDashboardData } from '../lib/api';
import { KELAS_UI_MAP, ROADMAP_NODES, RoadmapNode } from '../data/modules/roadmap';

interface AccessRecord {
  kode_modul: string;
  is_unlocked: boolean;
}

interface RawStudent {
  nisn: string;
  no_absen: number;
  nama: string;
}

interface RawLog {
  nisn: string;
  kode_modul: string;
  skor?: number;
  skor_lab?: number;
}

type RombelMap = Record<string, GuruDashboardData | null>;

function getAccessMap(data: GuruDashboardData | null): Record<string, boolean> {
  const mods = ((data as unknown as { modules?: AccessRecord[] })?.modules) || [];
  const map: Record<string, boolean> = {};
  mods.forEach((m) => {
    map[m.kode_modul.toUpperCase()] = Boolean(m.is_unlocked);
  });
  return map;
}

export default function GuruAccessPage() {
  const { token, login, loading, error } = useGuruStore();

  // Login form state
  const [password, setPassword] = useState('');

  // Jenjang aktif: '11' atau '12'
  const [tingkat, setTingkat] = useState<'11' | '12'>('11');

  // Data dashboard untuk 2 rombel di jenjang aktif
  const [dashByKelas, setDashByKelas] = useState<RombelMap>({});
  const [fetching, setFetching] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [previewRefleksi, setPreviewRefleksi] = useState<{
    nama: string;
    kode: string;
    isi: string;
    skor?: number;
    label?: string;
    matched?: number;
    total?: number;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Modal Aksi Modul
  const [activeNode, setActiveNode] = useState<RoadmapNode | null>(null);
  const [modalTab, setModalTab] = useState<'akses' | 'nilai'>('akses');
  const [nilaiKelasDb, setNilaiKelasDb] = useState<string>('');
  const [nilaiFilter, setNilaiFilter] = useState<'all' | 'done' | 'todo'>('all');
  const [resetTarget, setResetTarget] = useState<{
    nisn: string;
    nama: string;
    kodeAtp: string;
    hasQuiz: boolean;
    hasLab: boolean;
  } | null>(null);

  const rombelList = KELAS_UI_MAP[tingkat];
  const nodes = useMemo(
    () => ROADMAP_NODES.filter((n) => n.tingkat === tingkat),
    [tingkat]
  );

  const loadBothRombel = async () => {
    if (!token) return;
    setFetching(true);
    try {
      const results = await Promise.all(
        rombelList.map(async (r) => {
          try {
            const d = await api.guruDashboard(r.db, token);
            return [r.db, d] as const;
          } catch {
            return [r.db, null] as const;
          }
        })
      );
      setDashByKelas((prev) => {
        const next: RombelMap = { ...prev };
        for (const [k, d] of results) next[k] = d;
        return next;
      });
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (token) {
      void loadBothRombel();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, tingkat]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    await login(password);
  };

  const openModuleModal = (node: RoadmapNode, tab: 'akses' | 'nilai' = 'akses') => {
    setActiveNode(node);
    setModalTab(tab);
    setNilaiKelasDb(rombelList[0].db);
    setNilaiFilter('all');
  };

  const handleToggleAccess = async (dbKelas: string, kodeAtp: string, unlock: boolean) => {
    if (!token) return;
    setActionBusy(true);
    try {
      await api.guruSetModuleAccess({ kelas: dbKelas, kode_modul: kodeAtp, is_unlocked: unlock }, token);
      await loadBothRombel();
      const label = rombelList.find((r) => r.db === dbKelas)?.label || dbKelas;
      setToast(`${kodeAtp} ${unlock ? 'dibuka' : 'dikunci'} untuk ${label}`);
    } catch (e) {
      setToast((e as Error).message || 'Gagal mengubah akses modul.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleToggleBoth = async (kodeAtp: string, unlock: boolean) => {
    if (!token) return;
    setActionBusy(true);
    try {
      await Promise.all(
        rombelList.map((r) => api.guruSetModuleAccess({ kelas: r.db, kode_modul: kodeAtp, is_unlocked: unlock }, token))
      );
      await loadBothRombel();
      setToast(`${kodeAtp} ${unlock ? 'dibuka' : 'dikunci'} untuk kedua rombel`);
    } catch (e) {
      setToast((e as Error).message || 'Gagal mengubah akses kedua rombel.');
    } finally {
      setActionBusy(false);
    }
  };

  const executeReset = async (target: 'quiz' | 'lab' | 'reflection' | 'all') => {
    if (!token || !resetTarget) return;
    const { nisn, nama, kodeAtp } = resetTarget;
    setActionBusy(true);
    try {
      if (target === 'quiz' || target === 'all') {
        await api.guruResetAttempt({ nisn, kode_modul: kodeAtp }, token);
      }
      if (target === 'lab' || target === 'all') {
        await api.guruResetLab({ nisn, kode_modul: kodeAtp }, token);
      }
      if (target === 'reflection' || target === 'all') {
        await api.guruResetReflection({ nisn, kode_modul: kodeAtp }, token);
      }
      await loadBothRombel();
      const labelMap = {
        quiz: 'Kuis',
        lab: 'Lab',
        reflection: 'Refleksi',
        all: 'Kuis, Lab & Refleksi',
      };
      setToast(`Data ${labelMap[target]} ${kodeAtp} milik ${nama} berhasil direset.`);
      setResetTarget(null);
    } catch (e) {
      setToast((e as Error).message || 'Gagal mereset nilai siswa.');
    } finally {
      setActionBusy(false);
    }
  };

  // =========================================================================
  // HALAMAN LOGIN GURU (jika belum autentikasi)
  // =========================================================================
  if (!token) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/80 p-7 space-y-5 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white">Login Panel Guru</h1>
              <p className="text-xs text-slate-400">
                Masukkan kata sandi guru untuk mengelola modul &amp; penilaian.
              </p>
            </div>
          </div>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Kata sandi guru"
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
            autoFocus
          />

          {error && (
            <div className="text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-xl px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-sm transition disabled:opacity-50"
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke Panel Guru'}
          </button>
        </form>
      </div>
    );
  }

  // Data nilai untuk tab "Buka Nilai" di modal
  const selectedDash = dashByKelas[nilaiKelasDb] || null;
  const studentRows = useMemo(() => {
    if (!activeNode || !selectedDash) return [];
    const students = ((selectedDash as unknown as { students?: RawStudent[] }).students) || [];
    const qLogs = ((selectedDash as unknown as { quizLogs?: RawLog[]; quiz_logs?: RawLog[] }).quizLogs
      || (selectedDash as unknown as { quiz_logs?: RawLog[] }).quiz_logs
      || []);
    const lLogs = ((selectedDash as unknown as { labLogs?: RawLog[]; lab_logs?: RawLog[] }).labLogs
      || (selectedDash as unknown as { lab_logs?: RawLog[] }).lab_logs
      || []);

    const kode = activeNode.kodeAtp.toUpperCase();
    const qMap = new Map<string, number>();
    qLogs.forEach((q) => {
      if (q.kode_modul.toUpperCase() === kode && typeof q.skor === 'number') {
        qMap.set(q.nisn, q.skor);
      }
    });
    const lMap = new Map<string, number>();
    lLogs.forEach((l) => {
      if (l.kode_modul.toUpperCase() === kode) {
        const val = typeof l.skor_lab === 'number' ? l.skor_lab : l.skor;
        if (typeof val === 'number') lMap.set(l.nisn, val);
      }
    });

    return [...students]
      .sort((a, b) => a.no_absen - b.no_absen)
      .map((s) => {
        const quiz = qMap.has(s.nisn) ? qMap.get(s.nisn)! : null;
        const lab = lMap.has(s.nisn) ? lMap.get(s.nisn)! : null;
        const done = quiz !== null || lab !== null;
        return { ...s, quiz, lab, done };
      });
  }, [activeNode, selectedDash]);

  const filteredRows = studentRows.filter((r) => {
    if (nilaiFilter === 'done') return r.done;
    if (nilaiFilter === 'todo') return !r.done;
    return true;
  });
  const doneCount = studentRows.filter((r) => r.done).length;

  return (
    <GuruLayout
      title="Manajemen Modul"
      subtitle="Pilih kelas, klik modul untuk membuka/mengunci akses atau memeriksa nilai siswa per rombel."
    >
      {/* Switcher 2 Jenjang + Tombol Muat Ulang */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-2xl bg-slate-900 border border-slate-800 gap-1">
          <button
            type="button"
            onClick={() => setTingkat('11')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              tingkat === '11'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            Kelas 11 TKJ (14 Modul)
          </button>
          <button
            type="button"
            onClick={() => setTingkat('12')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              tingkat === '12'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/50'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            Kelas 12 TKJ (9 Modul)
          </button>
        </div>

        <button
          type="button"
          onClick={() => void loadBothRombel()}
          disabled={fetching}
          className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-cyan-400/60 inline-flex items-center gap-1.5 transition disabled:opacity-50"
        >
          <RefreshCw size={13} className={fetching ? 'animate-spin' : ''} />
          Muat Ulang
        </button>
      </div>

      {/* Toast notifikasi */}
      {toast && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-4 py-2.5 text-xs font-bold text-emerald-200">
          {toast}
        </div>
      )}

      {/* Grid Kartu Modul */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {nodes.map((node) => {
          const r1 = rombelList[0];
          const r2 = rombelList[1];
          const open1 = getAccessMap(dashByKelas[r1.db] || null)[node.kodeAtp] ?? false;
          const open2 = getAccessMap(dashByKelas[r2.db] || null)[node.kodeAtp] ?? false;

          return (
            <div
              key={node.id}
              onClick={() => openModuleModal(node, 'akses')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openModuleModal(node, 'akses');
              }}
              className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-cyan-400/60 hover:bg-slate-900 p-5 flex flex-col justify-between gap-4 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300">
                    Modul {node.nomor} • Sem {node.semester}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                    {node.kodeAtp}
                  </span>
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-white leading-snug group-hover:text-cyan-200 transition">
                  {node.judul}
                </h2>
                <p className="text-xs text-slate-400 line-clamp-2">{node.ringkasan}</p>
              </div>

              {/* Status Akses 2 Rombel */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[10px] font-bold px-2 py-1 rounded-lg border inline-flex items-center gap-1 ${
                      open1
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {open1 ? <LockOpen size={10} /> : <Lock size={10} />} {r1.label}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-1 rounded-lg border inline-flex items-center gap-1 ${
                      open2
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {open2 ? <LockOpen size={10} /> : <Lock size={10} />} {r2.label}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModuleModal(node, 'nilai');
                  }}
                  className="text-[11px] font-bold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
                >
                  <ClipboardList size={12} /> Nilai
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Aksi Modul: Buka Kunci / Kunci & Buka Nilai (2 Rombel) */}
      {activeNode && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
            {/* Header Modal */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono font-bold text-cyan-300">
                  Modul {activeNode.nomor} • Kelas {activeNode.tingkat} TKJ (Induk: {activeNode.kodeAtp})
                </div>
                <h3 className="text-lg font-extrabold text-white mt-0.5">{activeNode.judul}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNode(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>
            </div>

            {/* Tab Modal */}
            <div className="px-6 pt-4 flex items-center gap-2 border-b border-slate-800">
              <button
                type="button"
                onClick={() => setModalTab('akses')}
                className={`px-4 py-2.5 text-xs font-extrabold border-b-2 transition inline-flex items-center gap-1.5 ${
                  modalTab === 'akses'
                    ? 'border-emerald-400 text-emerald-300'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <LockOpen size={14} /> Buka Kunci / Kunci
              </button>
              <button
                type="button"
                onClick={() => setModalTab('nilai')}
                className={`px-4 py-2.5 text-xs font-extrabold border-b-2 transition inline-flex items-center gap-1.5 ${
                  modalTab === 'nilai'
                    ? 'border-cyan-400 text-cyan-300'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <ClipboardList size={14} /> Buka Nilai (2 Rombel)
              </button>
            </div>

            {/* Isi Modal */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              {modalTab === 'akses' ? (
                <>
                  <p className="text-xs text-slate-400">
                    Saat kunci dibuka, modul langsung dapat diakses oleh siswa pada rombel terkait.
                    Catatan: modul yang berbagi kode induk <span className="font-mono text-slate-200">{activeNode.kodeAtp}</span> mengikuti status akses yang sama.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {rombelList.map((r) => {
                      const isOpen = getAccessMap(dashByKelas[r.db] || null)[activeNode.kodeAtp] ?? false;
                      return (
                        <div
                          key={r.db}
                          className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 flex items-center justify-between gap-3"
                        >
                          <div>
                            <div className="text-sm font-extrabold text-white">{r.label}</div>
                            <div className={`text-xs mt-0.5 ${isOpen ? 'text-emerald-300' : 'text-slate-500'}`}>
                              {isOpen ? 'Terbuka untuk siswa' : 'Terkunci'}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={actionBusy}
                            onClick={() => void handleToggleAccess(r.db, activeNode.kodeAtp, !isOpen)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition disabled:opacity-50 ${
                              isOpen
                                ? 'bg-rose-950/70 border-rose-500/40 text-rose-200 hover:bg-rose-900/70'
                                : 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30'
                            }`}
                          >
                            {isOpen ? <Lock size={13} /> : <LockOpen size={13} />}
                            {isOpen ? 'Kunci' : 'Buka'}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => void handleToggleBoth(activeNode.kodeAtp, true)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition disabled:opacity-50"
                    >
                      Buka Kedua Rombel
                    </button>
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => void handleToggleBoth(activeNode.kodeAtp, false)}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition disabled:opacity-50"
                    >
                      Kunci Kedua Rombel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Filter Rombel & Status Mengerjakan */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800 gap-1">
                      {rombelList.map((r) => (
                        <button
                          key={r.db}
                          type="button"
                          onClick={() => setNilaiKelasDb(r.db)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                            nilaiKelasDb === r.db
                              ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                              : 'text-slate-400 hover:text-white border border-transparent'
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'all', label: 'Semua' },
                          { id: 'done', label: 'Sudah' },
                          { id: 'todo', label: 'Belum' },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setNilaiFilter(f.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                            nilaiFilter === f.id
                              ? 'bg-slate-800 border-slate-600 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-slate-400">
                    Progres: <span className="font-bold text-emerald-300">{doneCount}</span> /{' '}
                    <span className="font-bold text-white">{studentRows.length}</span> siswa sudah mengerjakan ({activeNode.kodeAtp}).
                  </div>

                  {/* Tabel Daftar Nilai Per Siswa */}
                  <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-950/60">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-900/90 text-slate-400 font-mono uppercase text-[10px]">
                          <tr>
                            <th className="py-3 px-4 w-12">No</th>
                            <th className="py-3 px-4">Nama Siswa</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-center">Kuis</th>
                            <th className="py-3 px-4 text-center">Lab</th>
                            <th className="py-3 px-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {filteredRows.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="py-8 text-center text-slate-500">
                                {fetching ? 'Memuat data siswa...' : 'Tidak ada data siswa pada filter ini.'}
                              </td>
                            </tr>
                          ) : (
                            filteredRows.map((row) => (
                              <tr key={row.nisn} className="hover:bg-slate-900/50">
                                <td className="py-2.5 px-4 font-mono text-slate-400">
                                  {String(row.no_absen).padStart(2, '0')}
                                </td>
                                <td className="py-2.5 px-4">
                                  {(() => {
                                    const refObj = (selectedDash?.reflections || []).find(
                                      (rf) => rf.nisn === row.nisn && rf.kode_modul.toUpperCase() === activeNode.kodeAtp.toUpperCase(),
                                    );
                                    return refObj ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setPreviewRefleksi({
                                            nama: row.nama,
                                            kode: activeNode.kodeAtp,
                                            isi: refObj.jawaban_esai,
                                            skor: refObj.skor_indikatif,
                                            label: refObj.label_indikatif,
                                            matched: refObj.kata_kunci_cocok,
                                            total: refObj.kata_kunci_total,
                                          })
                                        }
                                        className="font-bold text-white hover:text-cyan-300 text-left inline-flex items-center gap-1.5 transition"
                                        title="Klik untuk membaca jawaban refleksi siswa"
                                      >
                                        <span>{row.nama}</span>
                                        <MessageSquareText size={12} className="text-purple-300 shrink-0" />
                                      </button>
                                    ) : (
                                      <span className="font-bold text-white">{row.nama}</span>
                                    );
                                  })()}
                                </td>
                                <td className="py-2.5 px-4">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                  {row.done ? (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                                      <CheckCircle2 size={12} /> Sudah
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                                      <Clock size={12} /> Belum
                                    </span>
                                  )}
                                  {(() => {
                                    const kodeAtp = activeNode.kodeAtp.toUpperCase();
                                    const qDev = (selectedDash?.quizLogs || []).find(
                                      (q) => q.nisn === row.nisn && q.kode_modul.toUpperCase() === kodeAtp && q.device_id,
                                    )?.device_id;
                                    const lDev = (selectedDash?.labLogs || []).find(
                                      (l) => l.nisn === row.nisn && l.kode_modul.toUpperCase() === kodeAtp && l.device_id,
                                    )?.device_id;
                                    const rDev = (selectedDash?.reflections || []).find(
                                      (rf) => rf.nisn === row.nisn && rf.kode_modul.toUpperCase() === kodeAtp && rf.device_id,
                                    )?.device_id;
                                    const myDev = qDev || lDev || rDev;
                                    if (!myDev) return null;
                                    const users = new Set<string>();
                                    (selectedDash?.quizLogs || []).forEach((q) => {
                                      if (q.kode_modul.toUpperCase() === kodeAtp && q.device_id === myDev) users.add(q.nisn);
                                    });
                                    (selectedDash?.labLogs || []).forEach((l) => {
                                      if (l.kode_modul.toUpperCase() === kodeAtp && l.device_id === myDev) users.add(l.nisn);
                                    });
                                    (selectedDash?.reflections || []).forEach((rf) => {
                                      if (rf.kode_modul.toUpperCase() === kodeAtp && rf.device_id === myDev && rf.nisn) users.add(rf.nisn);
                                    });
                                    return users.size >= 2 ? (
                                      <span
                                        className="px-1.5 py-0.5 rounded-md bg-amber-950/70 border border-amber-500/40 text-amber-300 text-[10px] font-bold"
                                        title={`Perangkat ini dipakai oleh ${users.size} siswa pada ${kodeAtp}`}
                                      >
                                        Perangkat Bersama ({users.size})
                                      </span>
                                    ) : null;
                                  })()}
                                  </div>
                                </td>
                                <td className="py-2.5 px-4 text-center font-mono text-cyan-200">
                                  {row.quiz !== null ? row.quiz : '—'}
                                </td>
                                <td className="py-2.5 px-4 text-center font-mono text-emerald-200">
                                  {row.lab !== null ? row.lab : '—'}
                                </td>
                                <td className="py-2.5 px-4 text-right">
                                  <div className="inline-flex items-center gap-1.5 justify-end">
                                    {(() => {
                                      const refObj = (selectedDash?.reflections || []).find(
                                        (rf: { nisn?: string; kode_modul: string; jawaban_esai: string }) =>
                                          rf.nisn === row.nisn && rf.kode_modul.toUpperCase() === activeNode.kodeAtp.toUpperCase(),
                                      );
                                      return refObj ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setPreviewRefleksi({
                                              nama: row.nama,
                                              kode: activeNode.kodeAtp,
                                              isi: refObj.jawaban_esai,
                                              skor: refObj.skor_indikatif,
                                              label: refObj.label_indikatif,
                                              matched: refObj.kata_kunci_cocok,
                                              total: refObj.kata_kunci_total,
                                            })
                                          }
                                          className="px-2.5 py-1 rounded-lg bg-purple-950/70 border border-purple-500/40 text-purple-200 hover:bg-purple-900/70 text-[11px] font-bold inline-flex items-center gap-1 transition"
                                        >
                                          <MessageSquareText size={11} /> Refleksi
                                        </button>
                                      ) : null;
                                    })()}
                                    {row.done ? (
                                    <button
                                      type="button"
                                      disabled={actionBusy}
                                      onClick={() =>
                                        setResetTarget({
                                          nisn: row.nisn,
                                          nama: row.nama,
                                          kodeAtp: activeNode.kodeAtp,
                                          hasQuiz: row.quiz !== null,
                                          hasLab: row.lab !== null,
                                        })
                                      }
                                      className="px-2.5 py-1 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-200 hover:bg-amber-900/70 text-[11px] font-bold inline-flex items-center gap-1 transition disabled:opacity-50"
                                    >
                                      <RotateCcw size={11} /> Reset
                                    </button>
                                  ) : (
                                    <span className="text-[11px] text-slate-600">—</span>
                                  )}
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Modal Konfirmasi Reset Remedial (Tanpa window.confirm) */}
      {resetTarget && (
        <div className="fixed inset-0 z-[60] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/40 bg-slate-900 p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-base font-extrabold text-white">Reset Nilai Remedial</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {resetTarget.nama} • <span className="font-mono text-amber-300">{resetTarget.kodeAtp}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Tutup"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Pilih komponen nilai yang ingin dihapus agar siswa bisa mengerjakan ulang:
            </p>

            <div className="grid gap-2">
              {resetTarget.hasQuiz && (
                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={() => void executeReset('quiz')}
                  className="w-full py-2.5 px-4 rounded-xl bg-cyan-950/70 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-900/70 text-xs font-bold transition disabled:opacity-50"
                >
                  Reset Kuis Saja
                </button>
              )}
              {resetTarget.hasLab && (
                <button
                  type="button"
                  disabled={actionBusy}
                  onClick={() => void executeReset('lab')}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-900/70 text-xs font-bold transition disabled:opacity-50"
                >
                  Reset Lab Saja
                </button>
              )}
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => void executeReset('reflection')}
                className="w-full py-2.5 px-4 rounded-xl bg-purple-950/70 border border-purple-500/40 text-purple-200 hover:bg-purple-900/70 text-xs font-bold transition disabled:opacity-50"
              >
                Reset Refleksi Saja
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => void executeReset('all')}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 hover:bg-rose-900/80 text-xs font-bold transition disabled:opacity-50"
              >
                Reset Semua (Kuis + Lab + Refleksi)
              </button>
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => setResetTarget(null)}
                className="w-full py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Modal Baca Refleksi (Exit Ticket) + Skor Indikatif */}
      {previewRefleksi && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewRefleksi(null)}
        >
          <div
            className="rounded-2xl border border-purple-500/40 bg-slate-900 p-6 max-w-lg w-full space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono text-purple-300 font-bold uppercase">
                  Refleksi / Exit Ticket • {previewRefleksi.kode}
                </div>
                <h2 className="text-lg font-extrabold text-white">{previewRefleksi.nama}</h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewRefleksi(null)}
                className="text-slate-400 hover:text-white"
                aria-label="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            {typeof previewRefleksi.skor === 'number' && (
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold border ${
                    previewRefleksi.label === 'Sesuai'
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                      : 'bg-amber-950/70 border-amber-500/40 text-amber-300'
                  }`}
                >
                  {previewRefleksi.label || 'Perlu Ditinjau'} • {previewRefleksi.skor}/100
                </span>
                {typeof previewRefleksi.matched === 'number' &&
                  typeof previewRefleksi.total === 'number' && (
                    <span className="text-slate-400 font-mono">
                      Kata kunci cocok: {previewRefleksi.matched}/{previewRefleksi.total}
                    </span>
                  )}
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap max-h-64 overflow-y-auto">
              {previewRefleksi.isi}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewRefleksi(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

    </GuruLayout>
  );
}
