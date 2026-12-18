import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  ArrowRight,
  RefreshCw,
  X,
  Layers,
  Sparkles,
  BookOpen,
  Terminal,
  Cpu,
  ShieldCheck,
  Trophy,
  CheckCircle2,
  GraduationCap,
  ShieldAlert,
} from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KELAS_BY_TINGKAT: Record<'XI' | 'XII', string[]> = {
  XI: ['XI TJKT 1', 'XI TJKT 2'],
  XII: ['XII TJKT 1', 'XII TJKT 2'],
};
const ALL_KELAS = [...KELAS_BY_TINGKAT.XI, ...KELAS_BY_TINGKAT.XII];
const STORAGE_KEY = 'asj_active_student';
const READY_MODULES = new Set(['ATP-01', 'ATP-02', 'ATP-03', 'ATP-04', 'ATP-05', 'ATP-06', 'ATP-07', 'ATP-08', 'ATP-09', 'ATP-10', 'ATP-11', 'ATP-12', 'ATP-13', 'ATP-14']);

interface ApiModule {
  kode_modul: string;
  tingkat: string;
  semester: number;
  judul: string;
  tp_kode: string;
  lingkup_materi: string;
  urutan: number;
  is_unlocked: boolean;
  unlocked_at: string | null;
}

interface StudentIdentity {
  nisn: string;
  nama: string;
  kelas: string;
  no_absen: number;
}

const TIERS = [
  {
    key: 'XI-1',
    tingkat: 'XI' as const,
    semester: 1,
    level: 'LEVEL 1 • ROOKIE',
    badge: 'Kelas XI Sem 1',
    title: 'Fondasi Linux & Layanan Dasar',
    project: 'Mini-Project 1: Membangun Server Kantor Startup dari Nol',
    accent: 'text-cyan-300',
    glow: 'shadow-[0_0_24px_rgba(34,211,238,0.28)]',
    ring: 'border-cyan-400/50',
    dot: 'bg-cyan-400',
    line: 'from-cyan-400 via-sky-400/60 to-fuchsia-400/50',
    pillBg: 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200',
    icon: Terminal,
  },
  {
    key: 'XI-2',
    tingkat: 'XI' as const,
    semester: 2,
    level: 'LEVEL 2 • BUILDER',
    badge: 'Kelas XI Sem 2',
    title: 'Layanan Aplikasi & Komunikasi',
    project: 'Mini-Project 2: File, Web, Database & Mail Server',
    accent: 'text-fuchsia-300',
    glow: 'shadow-[0_0_24px_rgba(217,70,239,0.28)]',
    ring: 'border-fuchsia-400/50',
    dot: 'bg-fuchsia-400',
    line: 'from-fuchsia-400 via-purple-400/60 to-emerald-400/50',
    pillBg: 'bg-fuchsia-500/15 border-fuchsia-400/40 text-fuchsia-200',
    icon: Cpu,
  },
  {
    key: 'XII-1',
    tingkat: 'XII' as const,
    semester: 1,
    level: 'LEVEL 3 • ARCHITECT',
    badge: 'Kelas XII Sem 1',
    title: 'Hosting, Virtualisasi & Keamanan',
    project: 'Mini-Project 3: Control Panel, Proxmox, Docker & VPN',
    accent: 'text-emerald-300',
    glow: 'shadow-[0_0_24px_rgba(52,211,153,0.28)]',
    ring: 'border-emerald-400/50',
    dot: 'bg-emerald-400',
    line: 'from-emerald-400 via-teal-400/60 to-amber-400/50',
    pillBg: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200',
    icon: ShieldCheck,
  },
  {
    key: 'XII-2',
    tingkat: 'XII' as const,
    semester: 2,
    level: 'LEVEL 4 • SYSADMIN PRO',
    badge: 'Kelas XII Sem 2',
    title: 'Observabilitas, DRP & Simulasi UKK',
    project: 'Capstone Project: Monitoring, Auto-Backup & Sidang UKK',
    accent: 'text-amber-300',
    glow: 'shadow-[0_0_24px_rgba(251,191,36,0.28)]',
    ring: 'border-amber-400/50',
    dot: 'bg-amber-400',
    line: 'from-amber-400 via-orange-400/60 to-cyan-400/40',
    pillBg: 'bg-amber-500/15 border-amber-400/40 text-amber-200',
    icon: Trophy,
  },
];

export default function RoadmapBoard() {
  const quizMap: Record<string, any> = {};
  const labMap: Record<string, any> = {};

  // null = peta disembunyikan sampai siswa memilih jalur jenjang
  const [tingkat, setTingkat] = useState<'XI' | 'XII' | null>(null);
  const [kelas, setKelas] = useState<string>('');
  const [student, setStudent] = useState<StudentIdentity | null>(null);

  const [modules, setModules] = useState<ApiModule[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<ApiModule | null>(null);

  // Modal pengaman lintas jenjang
  const [blockedModal, setBlockedModal] = useState<{
    attempted: 'XI' | 'XII';
    own: 'XI' | 'XII';
  } | null>(null);

  const loadModules = useCallback(async (targetKelas: string) => {
    if (!targetKelas) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${API_BASE}/api/modules?kelas=${encodeURIComponent(targetKelas)}`
      );
      if (!res.ok) throw new Error('Gagal mengambil data peta modul.');
      const data = await res.json();
      setModules(data.modules || []);
    } catch {
      setError('Gagal terhubung ke server status modul. Coba muat ulang.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Baca identitas tersimpan & URL Query Parameter (?tingkat=... / ?kelas=...)
  useEffect(() => {
    let savedStudent: StudentIdentity | null = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.kelas && ALL_KELAS.includes(parsed.kelas)) {
          savedStudent = parsed;
          setStudent(parsed);
        }
      }
    } catch {
      // Abaikan
    }

    const params = new URLSearchParams(window.location.search);
    const paramKelas = params.get('kelas');
    const paramTingkat = params.get('tingkat')?.toUpperCase();

    if (paramKelas && ALL_KELAS.includes(paramKelas)) {
      const t: 'XI' | 'XII' = paramKelas.startsWith('XII') ? 'XII' : 'XI';
      setTingkat(t);
      setKelas(paramKelas);
      return;
    }

    if (paramTingkat === 'XI' || paramTingkat === 'XII') {
      setTingkat(paramTingkat);
      setKelas(KELAS_BY_TINGKAT[paramTingkat][0]);
      return;
    }

    // Jika siswa sudah pernah memilih identitas, tampilkan jalurnya otomatis?
    // Biarkan tetap tertutup (null) agar selalu memilih dengan sadar jika belum ada query URL
    if (savedStudent) {
      // Identitas tetap tersimpan untuk validasi lintas jenjang saat klik
    }

    const onStudentChanged = (e: Event) => {
      const detail = (e as CustomEvent).detail as StudentIdentity | null;
      setStudent(detail);
    };
    window.addEventListener('asj-student-changed', onStudentChanged);

  return () => window.removeEventListener('asj-student-changed', onStudentChanged);
  }, []);

  useEffect(() => {
    if (kelas) {
      loadModules(kelas);
    }
  }, [kelas, loadModules]);

  const studentTingkat: 'XI' | 'XII' | null = student?.kelas
    ? student.kelas.startsWith('XII')
      ? 'XII'
      : 'XI'
    : null;

  const switchTingkat = (nextTingkat: 'XI' | 'XII') => {
    // Pengaman: Jika identitas siswa sudah terdaftar di jenjang berbeda, blokir & beri peringatan
    if (studentTingkat && studentTingkat !== nextTingkat) {
      setBlockedModal({ attempted: nextTingkat, own: studentTingkat });
      return;
    }

    setTingkat(nextTingkat);
    const defaultKelas =
      student?.kelas && student.kelas.startsWith(nextTingkat)
        ? student.kelas
        : KELAS_BY_TINGKAT[nextTingkat][0];
    setKelas(defaultKelas);

    const url = new URL(window.location.href);
    url.searchParams.set('tingkat', nextTingkat);
    url.searchParams.set('kelas', defaultKelas);
    window.history.replaceState({}, '', url.toString());
  };

  const switchKelas = (nextKelas: string) => {
    const nextTingkat: 'XI' | 'XII' = nextKelas.startsWith('XII') ? 'XII' : 'XI';
    if (studentTingkat && studentTingkat !== nextTingkat) {
      setBlockedModal({ attempted: nextTingkat, own: studentTingkat });
      return;
    }
    setTingkat(nextTingkat);
    setKelas(nextKelas);

    const url = new URL(window.location.href);
    url.searchParams.set('tingkat', nextTingkat);
    url.searchParams.set('kelas', nextKelas);
    window.history.replaceState({}, '', url.toString());
  };

  const visibleTiers = tingkat ? TIERS.filter((t) => t.tingkat === tingkat) : [];
  const visibleModules = tingkat ? modules.filter((m) => m.tingkat === tingkat) : [];
  const totalCount =
    visibleModules.length || (tingkat === 'XI' ? 10 : tingkat === 'XII' ? 4 : 0);
  const unlockedCount = visibleModules.filter((m) => m.is_unlocked).length;
  const progressPct = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* 2 Tombol Besar Pemilihan Jalur Jenjang */}
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          onClick={() => switchTingkat('XI')}
          className={`text-left p-5 sm:p-6 rounded-2xl border transition-all active:scale-[0.99] flex items-center gap-4 ${
            tingkat === 'XI'
              ? 'clay-card-active border-cyan-400/70'
              : 'clay-card opacity-90 hover:opacity-100 border-slate-700/80 hover:border-cyan-400/50'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
              tingkat === 'XI'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)]'
                : 'bg-slate-900 border-slate-700 text-cyan-300/80'
            }`}
          >
            <Terminal size={26} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-mono-code uppercase tracking-wider text-cyan-300 font-bold">
              Jalur Jenjang • 10 Modul
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-white">
              Kelas XI TJKT
            </div>
            <div className="text-xs text-slate-400 truncate mt-0.5">
              Fondasi Linux, Layanan Dasar, Web &amp; Mail
            </div>
          </div>
          {studentTingkat === 'XII' ? (
            <Lock size={18} className="text-slate-500 shrink-0" />
          ) : (
            <ArrowRight size={18} className="text-cyan-300 shrink-0" />
          )}
        </button>

        <button
          onClick={() => switchTingkat('XII')}
          className={`text-left p-5 sm:p-6 rounded-2xl border transition-all active:scale-[0.99] flex items-center gap-4 ${
            tingkat === 'XII'
              ? 'clay-card-active border-emerald-400/70'
              : 'clay-card opacity-90 hover:opacity-100 border-slate-700/80 hover:border-emerald-400/50'
          }`}
        >
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
              tingkat === 'XII'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.25)]'
                : 'bg-slate-900 border-slate-700 text-emerald-300/80'
            }`}
          >
            <GraduationCap size={26} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-mono-code uppercase tracking-wider text-emerald-300 font-bold">
              Jalur Jenjang • 4 Modul
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-white">
              Kelas XII TJKT
            </div>
            <div className="text-xs text-slate-400 truncate mt-0.5">
              Hosting, Proxmox, Docker, VPN &amp; UKK
            </div>
          </div>
          {studentTingkat === 'XI' ? (
            <Lock size={18} className="text-slate-500 shrink-0" />
          ) : (
            <ArrowRight size={18} className="text-emerald-300 shrink-0" />
          )}
        </button>
      </div>

      {/* Pesan ajakan bersih sebelum siswa memilih jalur */}
      {!tingkat && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="clay-card p-8 text-center border border-dashed border-slate-700/90"
        >
          <p className="text-sm sm:text-base text-slate-300 font-semibold">
            Silakan tekan <strong className="text-cyan-300">Kelas XI TJKT</strong> atau{' '}
            <strong className="text-emerald-300">Kelas XII TJKT</strong> di atas untuk menampilkan peta jalur belajar sesuai tingkatmu.
          </p>
          {student && (
            <p className="text-xs text-slate-400 mt-2">
              Identitas aktif terdeteksi: <strong className="text-white">{student.nama}</strong> ({student.kelas})
            </p>
          )}
        </motion.div>
      )}

      {/* Peta hanya tampil setelah siswa memilih jalur jenjang */}
      {tingkat && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Panel Kontrol Kelas Spesifik & Progress Bar Jenjang */}
          <div className="clay-card p-5 sm:p-6 border border-cyan-500/30 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono-code text-cyan-300">
                  <Layers size={14} />
                  <span>
                    Peta Jalur Kelas {tingkat} • {kelas}
                  </span>
                  {loading && (
                    <span className="text-[11px] text-amber-300 animate-pulse">
                      (Memuat...)
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-300">
                  Progres akses <strong className="text-white">{kelas}</strong>:{' '}
                  <strong className="text-emerald-300">
                    {unlockedCount} / {totalCount} Modul Terbuka ({progressPct}%)
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {KELAS_BY_TINGKAT[tingkat].map((k) => {
                  const isActive = kelas === k;
                  return (
                    <button
                      key={k}
                      onClick={() => switchKelas(k)}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all active:scale-95 ${
                        isActive
                          ? 'bg-cyan-500/25 border-cyan-300 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
                          : 'bg-slate-950/75 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
                      )}
                      {k}
                    </button>
                  );
                })}
                <button
                  onClick={() => loadModules(kelas)}
                  className="p-2 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-200 transition active:scale-95"
                  title="Muat ulang status modul"
                >
                  <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${
                  tingkat === 'XI'
                    ? 'from-cyan-400 via-sky-400 to-fuchsia-400'
                    : 'from-emerald-400 via-teal-400 to-amber-400'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-sm text-rose-200">
              {error}
            </div>
          )}

          {/* Peta Jalur Berkelok Sesuai Jenjang */}
          <div className="space-y-14">
            {visibleTiers.map((tier, tierIdx) => {
              const TierIcon = tier.icon;
              const items = visibleModules.filter((m) => m.semester === tier.semester);
              const activeInTier = items.filter((i) => i.is_unlocked).length;

              return (
                <motion.div
                  key={`${tier.key}-${kelas}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: tierIdx * 0.08 }}
                  className="relative"
                >
                  <div
                    className={`clay-card p-5 border ${tier.ring} mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${tier.pillBg} ${tier.glow}`}
                      >
                        <TierIcon size={24} />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-mono-code font-extrabold tracking-wider px-2.5 py-0.5 rounded-full border ${tier.pillBg}`}
                          >
                            {tier.level}
                          </span>
                          <span className="text-[11px] font-mono-code text-slate-400">
                            {tier.badge}
                          </span>
                        </div>
                        <h2 className={`text-lg sm:text-2xl font-extrabold ${tier.accent}`}>
                          {tier.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300/85 mt-0.5">
                          {tier.project}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono-code px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-200 self-start sm:self-center">
                      <strong
                        className={activeInTier > 0 ? 'text-emerald-300' : 'text-slate-400'}
                      >
                        {activeInTier}
                      </strong>{' '}
                      / {items.length} terbuka
                    </span>
                  </div>

                  <div className="relative">
                    <div
                      className={`absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-1 bg-gradient-to-b ${tier.line} rounded-full opacity-70`}
                    />

                    {loading && items.length === 0 ? (
                      <div className="space-y-4 pl-10 md:pl-0">
                        {[1, 2].map((n) => (
                          <div
                            key={n}
                            className="clay-card p-5 h-28 animate-pulse opacity-60 md:w-[46%]"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {items.map((mod, idx) => {
                          const isReady = READY_MODULES.has(mod.kode_modul);
                  const qScore = quizMap[mod.kode_modul];
                  const lScore = labMap[mod.kode_modul];
                  const isDone = typeof qScore === 'number';
                          const isLeft = idx % 2 === 0;

                          return (
                            <motion.div
                              key={mod.kode_modul}
                              initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.35, delay: idx * 0.06 }}
                              className={`relative flex items-center pl-11 md:pl-0 ${
                                isLeft ? 'md:justify-start' : 'md:justify-end'
                              }`}
                            >
                              <div className="absolute left-[9px] md:left-1/2 md:-translate-x-1/2 z-10 flex items-center justify-center">
                                {mod.is_unlocked && (
                                  <span
                                    className={`absolute w-7 h-7 rounded-full ${tier.dot} opacity-35 animate-ping`}
                                  />
                                )}
                                <span
                                  className={`relative w-4 h-4 rounded-full border-2 transition ${
                                    mod.is_unlocked
                                      ? `${tier.dot} border-white shadow-[0_0_14px_rgba(34,211,238,0.8)]`
                                      : 'bg-slate-900 border-slate-600'
                                  }`}
                                />
                              </div>

                              <div
                                className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[4%] h-0.5 ${
                                  mod.is_unlocked ? 'bg-cyan-400/70' : 'bg-slate-700/70'
                                } ${isLeft ? 'left-[46%]' : 'right-[46%]'}`}
                              />

                              <motion.button
                                whileHover={{ scale: 1.02, y: -3 }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => setSelected(mod)}
                                className={`w-full md:w-[46%] text-left p-5 transition-colors flex flex-col justify-between gap-3 ${
                                  mod.is_unlocked
                                    ? 'clay-card-active'
                                    : 'clay-card opacity-75 hover:opacity-100'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-2.5">
                                    <span
                                      className={`font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border font-bold ${tier.pillBg}`}
                                    >
                                      {mod.kode_modul} • {mod.tp_kode}
                                    </span>
                                    {mod.is_unlocked ? (
                                      <span className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1">
                                        {isReady ? (
                                          <CheckCircle2 size={13} />
                                        ) : (
                                          <Unlock size={12} />
                                        )}
                                        Terbuka
                                      </span>
                                    ) : (
                                      <span className="text-[11px] font-semibold text-slate-400 inline-flex items-center gap-1">
                                        <Lock size={12} /> Terkunci
                                      </span>
                                    )}
                                  </div>

                                  <h3 className="text-base font-extrabold text-white leading-snug">
                                    {mod.judul}
                                  </h3>
                                  <p className="text-xs text-slate-300/85 mt-1.5 leading-relaxed">
                                    {mod.lingkup_materi}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between pt-2.5 border-t border-slate-800/80 text-[11px]">
                                  <span className="text-slate-400">
                                    {mod.is_unlocked
                                      ? isReady
                                        ? (isDone
                              ? `Selesai • Kuis: ${qScore}${typeof lScore === 'number' ? ` | Lab: ${lScore}` : ''}`
                              : 'Siap dipelajari & kuis')
                                        : 'Terbuka • Konten menyusul'
                                      : 'Menunggu guru membuka akses'}
                                  </span>
                                  <span
                                    className={`font-bold inline-flex items-center gap-1 ${
                                      mod.is_unlocked ? tier.accent : 'text-slate-500'
                                    }`}
                                  >
                                    Detail <ArrowRight size={12} />
                                  </span>
                                </div>
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Modal Detail Node */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="clay-card-active w-full max-w-lg p-6 relative"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white"
                aria-label="Tutup"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono-code mb-3">
                <span className="px-2.5 py-0.5 rounded-full clay-pill text-cyan-300 font-bold">
                  {selected.kode_modul}
                </span>
                <span className="text-slate-400">
                  Kelas {selected.tingkat} • Sem {selected.semester} • {selected.tp_kode}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-white pr-8">
                {selected.judul}
              </h3>

              <div className="mt-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <BookOpen size={14} /> Lingkup Materi
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selected.lingkup_materi}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {selected.is_unlocked ? (
                  READY_MODULES.has(selected.kode_modul) ? (
                    <a
                      href={`/mapel-asj/modul/${selected.kode_modul.toLowerCase()}/`}
                      className="clay-btn-cyber w-full sm:w-auto px-6 py-2.5 text-sm font-extrabold inline-flex items-center justify-center gap-2"
                    >
                      <Sparkles size={15} /> Buka Modul Interaktif
                    </a>
                  ) : (
                    <div className="w-full p-3 rounded-xl bg-amber-950/50 border border-amber-500/40 text-xs text-amber-200">
                      Modul ini sudah dibuka guru untuk <strong>{kelas}</strong>, namun konten halaman &amp; kuisnya sedang dalam tahap penyusunan.
                    </div>
                  )
                ) : (
                  <div className="w-full p-3 rounded-xl bg-slate-900/90 border border-slate-700 text-xs text-slate-300 flex items-center gap-2">
                    <Lock size={14} className="text-slate-400 shrink-0" />
                    Modul ini masih terkunci untuk <strong>{kelas}</strong>. Tunggu guru membukanya saat jadwal pertemuan di kelas.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Pengaman Lintas Jenjang */}
      <AnimatePresence>
        {blockedModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              className="clay-card w-full max-w-md p-6 border border-amber-500/50 text-center space-y-4"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <ShieldAlert size={28} />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Akses Jenjang Dibatasi
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Identitasmu terdaftar di{' '}
                <strong className="text-cyan-300">
                  Kelas {blockedModal.own} ({student?.kelas})
                </strong>
                . Kamu tidak dapat membuka jalur{' '}
                <strong className="text-amber-300">
                  Kelas {blockedModal.attempted}
                </strong>{' '}
                karena materi dan penilaiannya berbeda.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    const own = blockedModal.own;
                    setBlockedModal(null);
                    setTingkat(own);
                    setKelas(student?.kelas || KELAS_BY_TINGKAT[own][0]);
                  }}
                  className="clay-btn-cyber px-5 py-2.5 text-sm font-extrabold"
                >
                  Kembali ke Jalur Kelas {blockedModal.own}
                </button>
                <button
                  onClick={() => setBlockedModal(null)}
                  className="clay-btn-ghost px-4 py-2.5 text-sm font-bold"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
