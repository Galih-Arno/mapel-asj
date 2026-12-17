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
} from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'];
const READY_MODULES = new Set(['ATP-01']);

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

const TIERS = [
  {
    key: 'XI-1',
    tingkat: 'XI',
    semester: 1,
    badge: 'Tier 1 • Kelas XI Sem 1',
    title: 'Fondasi Linux & Layanan Dasar',
    project: 'Mini-Project 1: Membangun Server Kantor Startup dari Nol',
    accent: 'text-cyan-300',
    line: 'from-cyan-400/70 to-sky-400/30',
  },
  {
    key: 'XI-2',
    tingkat: 'XI',
    semester: 2,
    badge: 'Tier 2 • Kelas XI Sem 2',
    title: 'Layanan Aplikasi & Komunikasi',
    project: 'Mini-Project 2: File, Web, Database & Mail Server',
    accent: 'text-fuchsia-300',
    line: 'from-fuchsia-400/70 to-purple-400/30',
  },
  {
    key: 'XII-1',
    tingkat: 'XII',
    semester: 1,
    badge: 'Tier 3 • Kelas XII Sem 1',
    title: 'Hosting, Virtualisasi & Keamanan',
    project: 'Mini-Project 3: Control Panel, Proxmox, Docker & VPN',
    accent: 'text-emerald-300',
    line: 'from-emerald-400/70 to-teal-400/30',
  },
  {
    key: 'XII-2',
    tingkat: 'XII',
    semester: 2,
    badge: 'Tier 4 • Kelas XII Sem 2',
    title: 'Observabilitas, DRP & Simulasi UKK',
    project: 'Capstone Project: Monitoring, Auto-Backup & Sidang UKK',
    accent: 'text-amber-300',
    line: 'from-amber-400/70 to-orange-400/30',
  },
] as const;

export default function RoadmapBoard() {
  const [kelas, setKelas] = useState<string>(KELAS_LIST[0]);
  const [modules, setModules] = useState<ApiModule[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<ApiModule | null>(null);

  const loadModules = useCallback(async (targetKelas: string) => {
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

  // Sinkronkan kelas awal jika siswa sudah memilih di StudentIdentityBar
  useEffect(() => {
    try {
      const raw = localStorage.getItem('asj_student_identity');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.kelas && KELAS_LIST.includes(parsed.kelas)) {
          setKelas(parsed.kelas);
          return;
        }
      }
    } catch {
      // Abaikan jika localStorage kosong / rusak
    }
  }, []);

  useEffect(() => {
    loadModules(kelas);
  }, [kelas, loadModules]);

  const unlockedCount = modules.filter((m) => m.is_unlocked).length;

  return (
    <div className="space-y-8">
      {/* Bar Kontrol Kelas & Status Real-Time */}
      <div className="clay-card p-5 border border-cyan-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-cyan-300 mb-1">
            <Layers size={14} />
            <span>Peta Jalur Belajar Real-Time</span>
          </div>
          <p className="text-sm text-slate-300">
            Pilih kelasmu untuk melihat modul yang sudah dibuka oleh guru:{' '}
            <strong className="text-emerald-300">
              {unlockedCount} / {modules.length || 14} Terbuka
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {KELAS_LIST.map((k) => (
            <button
              key={k}
              onClick={() => setKelas(k)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition ${
                kelas === k
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
              }`}
            >
              {k}
            </button>
          ))}
          <button
            onClick={() => loadModules(kelas)}
            className="p-2 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-200 transition"
            title="Muat ulang status modul"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* Peta Roadmap 4 Tier */}
      <div className="space-y-12">
        {TIERS.map((tier) => {
          const items = modules.filter(
            (m) => m.tingkat === tier.tingkat && m.semester === tier.semester
          );

          return (
            <div key={tier.key} className="relative">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <span className="text-[11px] font-mono-code uppercase tracking-wider px-3 py-1 rounded-full clay-pill text-slate-200 inline-block mb-2">
                    {tier.badge}
                  </span>
                  <h2 className={`text-xl sm:text-2xl font-extrabold ${tier.accent}`}>
                    {tier.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {tier.project}
                  </p>
                </div>
                <span className="text-xs font-mono-code text-slate-400">
                  {items.filter((i) => i.is_unlocked).length}/{items.length} aktif
                </span>
              </div>

              {/* Garis Konektor + Grid Node ala roadmap.sh */}
              <div className="relative pl-5 sm:pl-7">
                <div
                  className={`absolute left-1.5 sm:left-2.5 top-2 bottom-2 w-0.5 bg-gradient-to-b ${tier.line} rounded-full`}
                />

                {loading && items.length === 0 ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    {[1, 2].map((n) => (
                      <div
                        key={n}
                        className="clay-card p-5 h-32 animate-pulse opacity-60"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {items.map((mod) => {
                      const isReady = READY_MODULES.has(mod.kode_modul);
                      return (
                        <button
                          key={mod.kode_modul}
                          onClick={() => setSelected(mod)}
                          className={`relative text-left p-5 transition-all hover:-translate-y-1 flex flex-col justify-between gap-3 ${
                            mod.is_unlocked
                              ? 'clay-card-active'
                              : 'clay-card opacity-75 hover:opacity-95'
                          }`}
                        >
                          {/* Titik Node di Garis Jalur */}
                          <span
                            className={`absolute -left-[23px] sm:-left-[27px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                              mod.is_unlocked
                                ? 'bg-cyan-300 border-cyan-100 shadow-[0_0_10px_#22d3ee]'
                                : 'bg-slate-800 border-slate-600'
                            }`}
                          />

                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2.5">
                              <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full clay-pill text-cyan-300 font-bold">
                                {mod.kode_modul} • {mod.tp_kode}
                              </span>
                              {mod.is_unlocked ? (
                                <span className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1">
                                  <Unlock size={12} /> Terbuka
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

                          <div className="flex items-center justify-between pt-2 border-t border-slate-800/70 text-[11px]">
                            <span className="text-slate-400">
                              {mod.is_unlocked
                                ? isReady
                                  ? 'Siap dipelajari & kuis'
                                  : 'Terbuka • Konten menyusul'
                                : 'Menunggu guru membuka akses'}
                            </span>
                            <span
                              className={`font-bold inline-flex items-center gap-1 ${
                                mod.is_unlocked ? 'text-cyan-300' : 'text-slate-500'
                              }`}
                            >
                              Detail <ArrowRight size={12} />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Drawer / Modal Detail Node */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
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
    </div>
  );
}
