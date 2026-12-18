import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  Unlock,
  Download,
  RotateCcw,
  LogOut,
  ShieldCheck,
  BookOpen,
  Users,
  Layers,
  RefreshCw,
} from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'];
const TOKEN_KEY = 'asj_guru_token';
const KKTP = 75;

interface Student {
  nisn: string;
  nis?: string;
  no_absen: number;
  nama: string;
  kelas: string;
}

interface ModuleItem {
  kode_modul: string;
  tingkat: string;
  semester: number;
  judul: string;
  tp_kode: string;
  lingkup_materi: string;
  urutan: number;
  is_unlocked: boolean;
}

interface QuizLog {
  nisn: string;
  kode_modul: string;
  skor: number;
  durasi_detik: number;
  pindah_tab: number;
  created_at: string;
}

interface LabLog {
  nisn: string;
  kode_modul: string;
  misi_selesai: number;
  total_misi: number;
  skor_lab: number;
  updated_at?: string;
}

interface ManualGrade {
  nisn: string;
  kode_tp: string;
  nilai: number;
  catatan?: string;
}

function getPredikat(nilai: number | null): string {
  if (nilai === null) return '-';
  if (nilai >= 90) return 'A';
  if (nilai >= 80) return 'B';
  if (nilai >= KKTP) return 'C';
  return 'D';
}

export default function GuruDashboard() {
  const [token, setToken] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [kelas, setKelas] = useState(KELAS_LIST[0]);
  const [activeTab, setActiveTab] = useState<'nilai' | 'akses' | 'kurikulum'>('nilai');
  const [loading, setLoading] = useState(false);

  const [students, setStudents] = useState<Student[]>([]);
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [quizLogs, setQuizLogs] = useState<QuizLog[]>([]);
  const [labLogs, setLabLogs] = useState<LabLog[]>([]);
  const [manualGrades, setManualGrades] = useState<ManualGrade[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY);
    if (saved) setToken(saved);
  }, []);

  const fetchDashboard = useCallback(
    async (targetKelas: string, authToken: string) => {
      if (!authToken) return;
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/guru/dashboard?kelas=${encodeURIComponent(targetKelas)}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (res.status === 403 || res.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken('');
          setLoginError('Sesi berakhir atau kunci tidak valid.');
          return;
        }
        const data = await res.json();
        setStudents(data.students || []);
        setModules(data.modules || []);
        setQuizLogs(data.quizLogs || []);
      setLabLogs(data.labLogs || []);
        setManualGrades(data.manualGrades || []);
      } catch {
        showToast('Gagal memuat data dashboard.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (token) fetchDashboard(kelas, token);
  }, [token, kelas, fetchDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch(`${API_BASE}/api/guru/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Password guru salah.');
        return;
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPasswordInput('');
    } catch {
      setLoginError('Gagal terhubung ke server API.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
  };

  const handleToggleModule = async (kodeModul: string, currentUnlocked: boolean) => {
    try {
      const res = await fetch(`${API_BASE}/api/guru/module-access`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          kelas,
          kode_modul: kodeModul,
          is_unlocked: !currentUnlocked,
        }),
      });
      if (res.ok) {
        setModules((prev) =>
          prev.map((m) => (m.kode_modul === kodeModul ? { ...m, is_unlocked: !currentUnlocked } : m))
        );
        showToast(`${kodeModul} untuk ${kelas} ${!currentUnlocked ? 'dibuka' : 'dikunci'}.`);
      }
    } catch {
      showToast('Gagal mengubah status modul.');
    }
  };

  const handleResetAttempt = async (nisn: string, nama: string, kodeModul: string) => {
    if (!confirm(`Reset percobaan ${kodeModul} untuk ${nama}? Siswa akan bisa mengerjakan ulang untuk remedial.`)) return;
    try {
      const res = await fetch(`${API_BASE}/api/guru/reset-attempt`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nisn, kode_modul: kodeModul }),
      });
      if (res.ok) {
        setQuizLogs((prev) => prev.filter((q) => !(q.nisn === nisn && q.kode_modul === kodeModul)));
        showToast(`Percobaan ${nama} (${kodeModul}) berhasil direset.`);
      }
    } catch {
      showToast('Gagal mereset percobaan siswa.');
    }
  };

  const handleSaveManualGrade = async (nisn: string, kodeTp: string, rawVal: string) => {
    const num = Number(rawVal);
    if (rawVal === '' || Number.isNaN(num) || num < 0 || num > 100) return;
    try {
      const res = await fetch(`${API_BASE}/api/guru/manual-grade`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nisn, kode_tp: kodeTp, nilai: Math.round(num) }),
      });
      if (res.ok) {
        setManualGrades((prev) => {
          const rest = prev.filter((g) => !(g.nisn === nisn && g.kode_tp === kodeTp));
          return [...rest, { nisn, kode_tp: kodeTp, nilai: Math.round(num) }];
        });
        showToast(`Nilai ${kodeTp} tersimpan.`);
      }
    } catch {
      showToast('Gagal menyimpan nilai manual.');
    }
  };

  const handleExportCsv = () => {
    const url = `${API_BASE}/api/export-csv?kelas=${encodeURIComponent(kelas)}&key=${encodeURIComponent(token)}`;
    window.open(url, '_blank');
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto py-16 px-4">
        <form onSubmit={handleLogin} className="clay-card p-6 sm:p-8 border border-cyan-500/40 space-y-5">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mx-auto">
              <ShieldCheck className="text-cyan-300" size={26} />
            </div>
            <h1 className="text-xl font-extrabold text-white">Ruang Kerja Guru ASJ</h1>
            <p className="text-xs text-slate-400">Masukkan kunci rahasia guru (`GURU_KEY`) untuk mengakses dashboard.</p>
          </div>
          <div>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Password / GURU_KEY"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>
          {loginError && <p className="text-xs text-rose-400 text-center">{loginError}</p>}
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full clay-btn-cyber py-2.5 text-sm font-extrabold disabled:opacity-50"
          >
            {loggingIn ? 'Memverifikasi...' : 'Masuk Dashboard Guru'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold shadow-xl">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="clay-card p-5 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-cyan-300">
            ASJ Lab Studio • Panel Guru
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            Monitoring Nilai &amp; Kontrol Akses Materi
          </h1>
          <p className="text-xs text-slate-400">
            Kelas aktif: <strong className="text-white">{kelas}</strong> ({students.length} siswa) • KKTP: {KKTP}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => fetchDashboard(kelas, token)}
            className="clay-btn-ghost px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Muat Ulang
          </button>
          <a href="/mapel-asj/guru/penilaian/" className="clay-btn-cyber px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5">Buka Penilaian →</a>
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-900/70 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download size={14} /> Ekspor CSV
          </button>
          <button
            onClick={handleLogout}
            className="px-3.5 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 hover:bg-rose-900/60 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </div>

      {/* Switcher Kelas Horizontal */}
      <div className="flex flex-wrap gap-2">
        {KELAS_LIST.map((k) => (
          <button
            key={k}
            onClick={() => setKelas(k)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition ${
              kelas === k
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      {/* Tab Navigasi */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('nilai')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition ${
            activeTab === 'nilai' ? 'bg-slate-800 text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users size={15} /> Matriks Nilai ({students.length})
        </button>
        <button
          onClick={() => setActiveTab('akses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition ${
            activeTab === 'akses' ? 'bg-slate-800 text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Lock size={15} /> Kontrol Akses Modul ({modules.filter((m) => m.is_unlocked).length}/{modules.length})
        </button>
        <button
          onClick={() => setActiveTab('kurikulum')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition ${
            activeTab === 'kurikulum' ? 'bg-slate-800 text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers size={15} /> TP &amp; Lingkup Materi
        </button>
      </div>

      {/* TAB 1: MATRIKS NILAI */}
      {activeTab === 'nilai' && (
        <div className="clay-card p-4 sm:p-5 border border-slate-700/60 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono-code uppercase text-slate-400">
                <th className="py-3 px-2 w-12">No</th>
                <th className="py-3 px-2">Nama Siswa</th>
                <th className="py-3 px-2 text-center">Kuis (25%)</th>
                <th className="py-3 px-2 text-center">Lab (35%)</th>
                <th className="py-3 px-2 text-center">STS (20%)</th>
                <th className="py-3 px-2 text-center">SAS (20%)</th>
                <th className="py-3 px-2 text-center">Akhir</th>
                <th className="py-3 px-2 text-center">Pred</th>
                <th className="py-3 px-2 text-right">Reset Kuis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {students.map((s) => {
                const sQuizzes = quizLogs.filter((q) => q.nisn === s.nisn);
                const sLabs = labLogs.filter((l) => l.nisn === s.nisn);
                const avgQ = sQuizzes.length > 0
                  ? Math.round(sQuizzes.reduce((acc, q) => acc + Number(q.skor), 0) / sQuizzes.length)
                  : null;
                const avgL = sLabs.length > 0
                  ? Math.round(sLabs.reduce((acc, l) => acc + Number(l.skor_lab), 0) / sLabs.length)
                  : null;
                const sts = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS');
                const sas = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS');

                let weighted = 0;
                let totalWeight = 0;
                if (avgQ !== null) { weighted += avgQ * 0.25; totalWeight += 0.25; }
                if (avgL !== null) { weighted += avgL * 0.35; totalWeight += 0.35; }
                if (typeof sts?.nilai === 'number') { weighted += sts.nilai * 0.20; totalWeight += 0.20; }
                if (typeof sas?.nilai === 'number') { weighted += sas.nilai * 0.20; totalWeight += 0.20; }
                const akhir = totalWeight > 0 ? Math.round(weighted / totalWeight) : null;
                const pred = getPredikat(akhir);

                return (
                  <tr key={s.nisn} className="hover:bg-slate-900/50">
                    <td className="py-2.5 px-2 font-mono-code text-slate-400">{String(s.no_absen).padStart(2, '0')}</td>
                    <td className="py-2.5 px-2 font-bold text-white">{s.nama}</td>
                    <td className="py-2.5 px-2 text-center">
                      {avgQ !== null ? (
                        <span
                          title={sQuizzes.map((q) => `${q.kode_modul}: ${q.skor}`).join(' | ')}
                          className={`px-2.5 py-1 rounded-lg font-mono-code font-bold cursor-help ${
                            avgQ >= KKTP
                              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-950/60 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {avgQ} <span className="text-[10px] opacity-70">({sQuizzes.length})</span>
                        </span>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      {avgL !== null ? (
                        <span
                          title={sLabs.map((l) => `${l.kode_modul}: ${l.skor_lab}`).join(' | ')}
                          className={`px-2.5 py-1 rounded-lg font-mono-code font-bold cursor-help ${
                            avgL >= KKTP
                              ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/30'
                              : 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {avgL} <span className="text-[10px] opacity-70">({sLabs.length})</span>
                        </span>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <input
                        type="text"
                        inputMode="numeric"
                        defaultValue={sts?.nilai ?? ''}
                        onBlur={(e) => handleSaveManualGrade(s.nisn, 'STS', e.target.value)}
                        placeholder="-"
                        className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono-code text-white focus:outline-none focus:border-cyan-400"
                      />
                    </td>
                    <td className="py-2.5 px-2 text-center">
                      <input
                        type="text"
                        inputMode="numeric"
                        defaultValue={sas?.nilai ?? ''}
                        onBlur={(e) => handleSaveManualGrade(s.nisn, 'SAS', e.target.value)}
                        placeholder="-"
                        className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono-code text-white focus:outline-none focus:border-cyan-400"
                      />
                    </td>
                    <td className="py-2.5 px-2 text-center font-mono-code font-extrabold text-cyan-300">
                      {akhir ?? '—'}
                    </td>
                    <td className="py-2.5 px-2 text-center font-extrabold text-white">{pred}</td>
                    <td className="py-2.5 px-2 text-right">
                      {sQuizzes.length > 0 ? (
                        <div className="inline-flex flex-wrap justify-end gap-1">
                          {sQuizzes.map((q) => (
                            <button
                              key={q.kode_modul}
                              onClick={() => handleResetAttempt(s.nisn, s.nama, q.kode_modul)}
                              className="px-2 py-1 rounded-lg bg-amber-950/60 border border-amber-500/40 text-amber-200 hover:bg-amber-900/60 text-[10px] font-bold inline-flex items-center gap-1"
                              title={`Reset kuis ${q.kode_modul}`}
                            >
                              <RotateCcw size={10} /> {q.kode_modul}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-500">Belum kirim</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: KONTROL AKSES MODUL */}
      {activeTab === 'akses' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((m) => (
            <div
              key={m.kode_modul}
              className={`clay-card p-4 border flex items-start justify-between gap-3 ${
                m.is_unlocked ? 'border-emerald-500/40' : 'border-slate-800'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono-code mb-1">
                  <span className="text-cyan-300 font-bold">{m.kode_modul}</span>
                  <span className="text-slate-500">• Kelas {m.tingkat} S{m.semester}</span>
                </div>
                <p className="text-sm font-bold text-white leading-snug">{m.judul}</p>
                <p className="text-[11px] text-slate-400 mt-1">{m.tp_kode} — {m.lingkup_materi}</p>
              </div>
              <button
                onClick={() => handleToggleModule(m.kode_modul, m.is_unlocked)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 shrink-0 border transition ${
                  m.is_unlocked
                    ? 'bg-emerald-950/70 border-emerald-400/50 text-emerald-200 hover:bg-emerald-900/70'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400'
                }`}
              >
                {m.is_unlocked ? <Unlock size={13} /> : <Lock size={13} />}
                {m.is_unlocked ? 'Terbuka' : 'Terkunci'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: TP & LINGKUP MATERI */}
      {activeTab === 'kurikulum' && (
        <div className="clay-card p-4 sm:p-5 border border-slate-700/60 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono-code uppercase text-slate-400">
                <th className="py-3 px-2">Kode</th>
                <th className="py-3 px-2">Tingkat / Sem</th>
                <th className="py-3 px-2">TP</th>
                <th className="py-3 px-2">Lingkup Materi</th>
                <th className="py-3 px-2">Judul Modul</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {modules.map((m) => (
                <tr key={m.kode_modul} className="hover:bg-slate-900/50">
                  <td className="py-2.5 px-2 font-mono-code font-bold text-cyan-300">{m.kode_modul}</td>
                  <td className="py-2.5 px-2 text-slate-300">Kelas {m.tingkat} / Sem {m.semester}</td>
                  <td className="py-2.5 px-2 font-mono-code text-emerald-300">{m.tp_kode}</td>
                  <td className="py-2.5 px-2 text-white font-semibold">{m.lingkup_materi}</td>
                  <td className="py-2.5 px-2 text-slate-300">{m.judul}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
