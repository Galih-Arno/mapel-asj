import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, RefreshCw, Server, Shield, UserCheck, X } from 'lucide-react';
import { api, ModuleItem, Student } from '../lib/api';
import { formatKelasUi, KELAS_UI_MAP, ROADMAP_NODES } from '../data/modules/roadmap';
import { useStudentStore } from '../store/useStudentStore';

export default function HomePage() {
  const { activeStudent, setStudent, isQuizDone, refreshProgress } = useStudentStore();

  // State modal pemilihan kelas & identitas (saat siswa belum aktif)
  const [selectedTingkat, setSelectedTingkat] = useState<'11' | '12' | null>(null);
  const [selectedDbKelas, setSelectedDbKelas] = useState<string>('');
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedNisn, setSelectedNisn] = useState<string>('');
  const [loadingStudents, setLoadingStudents] = useState(false);

  // Status akses modul dari DB Neon
  const [accessMap, setAccessMap] = useState<Record<string, boolean>>({});
  const [loadingModules, setLoadingModules] = useState(false);

  // Ambil daftar siswa saat rombel di dalam modal dipilih
  useEffect(() => {
    if (!selectedDbKelas) {
      setStudents([]);
      setSelectedNisn('');
      return;
    }
    setLoadingStudents(true);
    setSelectedNisn('');
    api
      .getStudents(selectedDbKelas)
      .then((d) => setStudents(d.students || []))
      .catch(() => setStudents([]))
      .finally(() => setLoadingStudents(false));
  }, [selectedDbKelas]);

  // Sinkronkan progres & akses modul saat siswa aktif
  useEffect(() => {
    if (!activeStudent) return;
    void refreshProgress();
    setLoadingModules(true);
    api
      .getModules(activeStudent.kelas)
      .then((d) => {
        const map: Record<string, boolean> = {};
        (d.modules || []).forEach((m: ModuleItem) => {
          map[m.kode_modul] = m.is_unlocked;
        });
        setAccessMap(map);
      })
      .catch(() => setAccessMap({}))
      .finally(() => setLoadingModules(false));
  }, [activeStudent, refreshProgress]);

  const openModal = (tingkat: '11' | '12') => {
    setSelectedTingkat(tingkat);
    setSelectedDbKelas('');
    setSelectedNisn('');
    setStudents([]);
  };

  const closeModal = () => {
    setSelectedTingkat(null);
    setSelectedDbKelas('');
    setSelectedNisn('');
  };

  const handleConfirmStudent = async () => {
    const found = students.find((s) => s.nisn === selectedNisn);
    if (!found || !selectedDbKelas) return;
    await setStudent({ ...found, kelas: selectedDbKelas });
    closeModal();
  };

  // =========================================================================
  // LANGKAH 1 & 2: HOME MINIMALIS (2 CARD KELAS) + MODAL IDENTITAS
  // =========================================================================
  if (!activeStudent) {
    const rombelOptions = selectedTingkat ? KELAS_UI_MAP[selectedTingkat] : [];

    return (
      <div className="min-h-[72vh] flex flex-col items-center justify-center py-10 space-y-10">
        <div className="text-center space-y-3 max-w-xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Belajar <span className="text-cyan-300">Administrasi Sistem Jaringan</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400">
            Pilih kelas untuk memulai modul praktikum interaktif.
          </p>
        </div>

        {/* 2 Card Modal Utama */}
        <div className="grid sm:grid-cols-2 gap-5 w-full max-w-2xl">
          <button
            type="button"
            onClick={() => openModal('11')}
            className="group text-left rounded-3xl border border-cyan-500/35 bg-slate-900/75 hover:bg-slate-900 hover:border-cyan-400 p-7 sm:p-8 transition-all hover:-translate-y-1 shadow-lg shadow-cyan-950/30 space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition">
              <Server size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">Kelas 11 TKJ</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Fondasi Linux, jaringan dasar, dan layanan server inti.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-300 pt-1">
              Pilih Kelas <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => openModal('12')}
            className="group text-left rounded-3xl border border-emerald-500/35 bg-slate-900/75 hover:bg-slate-900 hover:border-emerald-400 p-7 sm:p-8 transition-all hover:-translate-y-1 shadow-lg shadow-emerald-950/30 space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-400 group-hover:text-slate-950 transition">
              <Shield size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">Kelas 12 TKJ</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Hosting, virtualisasi, keamanan server, dan simulasi UKK.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300 pt-1">
              Pilih Kelas <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
            </div>
          </button>
        </div>

        {/* Modal Identitas Praktikum */}
        {selectedTingkat && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl border border-cyan-500/40 bg-slate-900 p-6 sm:p-7 space-y-5 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white">Identitas Praktikum</h3>
                    <p className="text-xs text-slate-400">
                      Kelas {selectedTingkat} TKJ — pilih rombel dan namamu.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  aria-label="Tutup"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Pilihan 2 Rombel */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  1. Pilih Rombel
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {rombelOptions.map((opt) => {
                    const active = selectedDbKelas === opt.db;
                    return (
                      <button
                        key={opt.db}
                        type="button"
                        onClick={() => setSelectedDbKelas(opt.db)}
                        className={`py-3 rounded-xl border text-sm font-extrabold transition ${
                          active
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.18)]'
                            : 'bg-slate-950/80 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pilihan Nama Siswa */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  2. Pilih Nama Sesuai Absensi
                </label>
                <select
                  value={selectedNisn}
                  disabled={!selectedDbKelas || loadingStudents || students.length === 0}
                  onChange={(e) => setSelectedNisn(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400 disabled:opacity-45"
                >
                  <option value="">
                    {!selectedDbKelas
                      ? '-- Pilih rombel dulu --'
                      : loadingStudents
                      ? 'Memuat daftar nama...'
                      : students.length === 0
                      ? 'Daftar nama belum tersedia'
                      : '-- Pilih Namamu --'}
                  </option>
                  {students.map((s) => (
                    <option key={s.nisn} value={s.nisn}>
                      {String(s.no_absen).padStart(2, '0')} — {s.nama}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!selectedDbKelas || !selectedNisn}
                onClick={() => void handleConfirmStudent()}
                className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Mulai Belajar <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // LANGKAH 3: PETA MODUL VERTIKAL ALA roadmap.sh/rust
  // =========================================================================
  const activeTingkat: '11' | '12' = activeStudent.kelas.startsWith('XII') ? '12' : '11';
  const kelasLabel = formatKelasUi(activeStudent.kelas);
  const myNodes = ROADMAP_NODES.filter((n) => n.tingkat === activeTingkat);
  const doneCount = myNodes.filter((n) => Boolean(isQuizDone(n.kodeAtp))).length;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header Identitas Ringkas */}
      <div className="rounded-2xl border border-cyan-500/35 bg-slate-900/75 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
            <UserCheck size={20} />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-cyan-300">
              {kelasLabel} • Absen #{String(activeStudent.no_absen).padStart(2, '0')}
            </div>
            <div className="text-base font-extrabold text-white">{activeStudent.nama}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300">
            {doneCount}/{myNodes.length} Selesai
          </span>
          <button
            type="button"
            onClick={() => void setStudent(null)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <RefreshCw size={13} /> Ganti Siswa
          </button>
        </div>
      </div>

      {/* Judul Peta */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Jalur Belajar Kelas {activeTingkat} TKJ
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Pelajari modul secara berurutan dari atas ke bawah.
        </p>
      </div>

      {/* Spine Vertikal ala roadmap.sh/rust */}
      <div className="relative pl-7 sm:pl-10 space-y-4">
        <div className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-cyan-400/80 via-slate-700 to-slate-800 rounded-full" />

        {loadingModules && Object.keys(accessMap).length === 0 ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-2xl border border-slate-800 bg-slate-900/50 animate-pulse" />
            ))}
          </div>
        ) : (
          myNodes.map((node) => {
            const unlocked = accessMap[node.kodeAtp] ?? node.kodeAtp === 'ATP-01';
            const doneLog = isQuizDone(node.kodeAtp);
            const canOpen = unlocked && node.ready;

            return (
              <div key={node.id} className="relative">
                {/* Titik Node */}
                <span
                  className={`absolute -left-[25px] sm:-left-[33px] top-6 w-4 h-4 rounded-full border-2 ${
                    doneLog
                      ? 'bg-emerald-400 border-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                      : unlocked
                      ? 'bg-cyan-400 border-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.6)]'
                      : 'bg-slate-800 border-slate-600'
                  }`}
                />

                {canOpen ? (
                  <Link
                    to={`/modul/${node.slug}`}
                    className={`block rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${
                      doneLog
                        ? 'border-emerald-500/50 bg-emerald-950/20 hover:border-emerald-400'
                        : 'border-cyan-500/40 bg-slate-900/80 hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono font-bold text-cyan-300">
                        Modul {node.nomor}
                      </span>
                      {doneLog ? (
                        <span className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1">
                          <CheckCircle2 size={13} /> Selesai ({doneLog.skor})
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-cyan-200 inline-flex items-center gap-1">
                          Terbuka <ArrowRight size={12} />
                        </span>
                      )}
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-white">{node.judul}</h2>
                    <p className="text-xs text-slate-400 mt-1">{node.ringkasan}</p>
                  </Link>
                ) : (
                  <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5 opacity-70">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono font-bold text-slate-500">
                        Modul {node.nomor}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                        <Lock size={12} /> {unlocked ? 'Segera Hadir' : 'Terkunci'}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-300">{node.judul}</h2>
                    <p className="text-xs text-slate-500 mt-1">{node.ringkasan}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
