import React, { useState, useEffect, useCallback } from 'react';
import { Download, RefreshCw, ShieldCheck, ArrowLeft, RotateCcw, X, LogOut } from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'];
const TOKEN_KEY = 'asj_guru_token';
const KKTP = 75;

interface Student {
  nisn: string;
  no_absen: number;
  nama: string;
  kelas: string;
}

interface QuizLog {
  nisn: string;
  kode_modul: string;
  skor: number;
}

interface ManualGrade {
  nisn: string;
  kode_tp: string;
  nilai: number;
}

function getPredikat(nilai: number | null): string {
  if (nilai === null) return '-';
  if (nilai >= 90) return 'A';
  if (nilai >= 80) return 'B';
  if (nilai >= KKTP) return 'C';
  return 'D';
}

export default function PenilaianDashboard() {
  const [token, setToken] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [kelas, setKelas] = useState(KELAS_LIST[0]);
  const [loading, setLoading] = useState(false);

  const [students, setStudents] = useState<Student[]>([]);
  const [quizLogs, setQuizLogs] = useState<QuizLog[]>([]);
  const [manualGrades, setManualGrades] = useState<ManualGrade[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY);
    if (saved) setToken(saved);
  }, []);

  const fetchData = useCallback(async (targetKelas: string, authToken: string) => {
    if (!authToken) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/guru/dashboard?kelas=${encodeURIComponent(targetKelas)}`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401 || res.status === 403) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken('');
        return;
      }
      const data = await res.json();
      setStudents(data.students || []);
      setQuizLogs(data.quizLogs || []);
      setManualGrades(data.manualGrades || []);
    } catch {
      showToast('Gagal memuat matriks nilai.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) fetchData(kelas, token);
  }, [token, kelas, fetchData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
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
      setLoginError('Gagal terhubung ke server.');
    }
  };

  const handleSaveGrade = async (nisn: string, kodeTp: string, rawVal: string) => {
    const num = Number(rawVal);
    if (rawVal === '' || Number.isNaN(num) || num < 0 || num > 100) return;
    try {
      const res = await fetch(`${API_BASE}/api/guru/manual-grade`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ nisn, kode_tp: kodeTp, nilai: Math.round(num) }),
      });
      if (res.ok) {
        setManualGrades((prev) => [
          ...prev.filter((g) => !(g.nisn === nisn && g.kode_tp === kodeTp)),
          { nisn, kode_tp: kodeTp, nilai: Math.round(num) },
        ]);
        showToast(`Nilai ${kodeTp} tersimpan.`);
      }
    } catch {
      showToast('Gagal menyimpan nilai.');
    }
  };

  const handleReset = async (nisn: string, nama: string, kodeModul: string) => {
    if (!confirm(`Yakin ingin mereset ${kodeModul} untuk ${nama}?`)) return;
    try {
      const res = await fetch(`${API_BASE}/api/guru/reset-attempt`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ nisn, kode_modul: kodeModul }),
      });
      if (res.ok) {
        setQuizLogs((prev) => prev.filter((q) => !(q.nisn === nisn && q.kode_modul === kodeModul)));
        showToast(`${kodeModul} untuk ${nama} direset.`);
      }
    } catch {
      showToast('Gagal mereset percobaan.');
    }
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto py-16 px-4">
        <form onSubmit={handleLogin} className="clay-card p-6 sm:p-8 border border-cyan-500/40 space-y-4">
          <div className="text-center space-y-1">
            <ShieldCheck className="mx-auto text-cyan-300" size={30} />
            <h1 className="text-xl font-extrabold text-white">Dashboard Penilaian Guru</h1>
            <p className="text-xs text-slate-400">Masukkan kunci rahasia guru (`GURU_KEY`).</p>
          </div>
          <input
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Password / GURU_KEY"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
            required
          />
          {loginError && <p className="text-xs text-rose-400 text-center">{loginError}</p>}
          <button type="submit" className="w-full clay-btn-cyber py-2.5 text-sm font-extrabold">
            Masuk Dashboard Penilaian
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
            Dashboard Penilaian • Layar Penuh
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">Matriks Nilai Siswa ({kelas})</h1>
          <p className="text-xs text-slate-400">
            Klik <strong>Nama Siswa</strong> untuk membuka detail &amp; aksi reset remedial yang aman.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/mapel-asj/guru/"
            className="clay-btn-ghost px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Kontrol Kelas
          </a>
          <button
            onClick={() => fetchData(kelas, token)}
            className="clay-btn-ghost px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button
            onClick={() => window.open(`${API_BASE}/api/export-csv?kelas=${encodeURIComponent(kelas)}&key=${encodeURIComponent(token)}`, '_blank')}
            className="px-3.5 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-900/70 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download size={14} /> Ekspor CSV
          </button>
          <button
            onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setToken(''); }}
            className="px-3.5 py-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <LogOut size={14} /> Keluar
          </button>
        </div>
      </div>

      {/* Switcher Kelas */}
      <div className="flex flex-wrap gap-2">
        {KELAS_LIST.map((k) => (
          <button
            key={k}
            onClick={() => setKelas(k)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition ${
              kelas === k
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      {/* Tabel Nilai Bersih Tanpa Kolom Reset Berbahaya */}
      <div className="clay-card p-4 sm:p-5 border border-slate-700/60 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] font-mono-code uppercase text-slate-400">
              <th className="py-3 px-2 w-12">No</th>
              <th className="py-3 px-2">Nama Siswa</th>
              <th className="py-3 px-2 text-center">Kuis (25%)</th>
              <th className="py-3 px-2 text-center">STS (20%)</th>
              <th className="py-3 px-2 text-center">SAS (20%)</th>
              <th className="py-3 px-2 text-center">Akhir</th>
              <th className="py-3 px-2 text-center">Pred</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-xs">
            {students.map((s) => {
              const sQuizzes = quizLogs.filter((q) => q.nisn === s.nisn);
              const avgQuiz = sQuizzes.length > 0
                ? Math.round(sQuizzes.reduce((a, b) => a + b.skor, 0) / sQuizzes.length)
                : null;
              const sts = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'STS');
              const sas = manualGrades.find((g) => g.nisn === s.nisn && g.kode_tp === 'SAS');
              const vals = [avgQuiz, sts?.nilai, sas?.nilai].filter((v): v is number => typeof v === 'number');
              const akhir = vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;

              return (
                <tr key={s.nisn} className="hover:bg-slate-900/50">
                  <td className="py-2.5 px-2 font-mono-code text-slate-400">{String(s.no_absen).padStart(2, '0')}</td>
                  <td className="py-2.5 px-2">
                    <button
                      onClick={() => setSelectedStudent(s)}
                      className="font-bold text-white hover:text-cyan-300 text-left transition"
                    >
                      {s.nama}
                    </button>
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    {avgQuiz !== null ? (
                      <span className={`px-2.5 py-1 rounded-lg font-mono-code font-bold ${
                        avgQuiz >= KKTP
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-950/60 text-rose-300 border border-rose-500/30'
                      }`}>
                        {avgQuiz} ({sQuizzes.length})
                      </span>
                    ) : <span className="text-slate-500">—</span>}
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      defaultValue={sts?.nilai ?? ''}
                      onBlur={(e) => handleSaveGrade(s.nisn, 'STS', e.target.value)}
                      placeholder="-"
                      className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono-code text-white focus:outline-none focus:border-cyan-400"
                    />
                  </td>
                  <td className="py-2.5 px-2 text-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      defaultValue={sas?.nilai ?? ''}
                      onBlur={(e) => handleSaveGrade(s.nisn, 'SAS', e.target.value)}
                      placeholder="-"
                      className="w-14 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-mono-code text-white focus:outline-none focus:border-cyan-400"
                    />
                  </td>
                  <td className="py-2.5 px-2 text-center font-mono-code font-extrabold text-cyan-300">{akhir ?? '—'}</td>
                  <td className="py-2.5 px-2 text-center font-extrabold text-white">{getPredikat(akhir)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal Detail & Reset Remedial Aman */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="clay-card p-6 border border-cyan-500/40 max-w-md w-full space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-white">{selectedStudent.nama}</h3>
                <p className="text-xs text-slate-400">{selectedStudent.kelas} • Absen #{String(selectedStudent.no_absen).padStart(2, '0')}</p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-cyan-300">Riwayat Kuis Terkirim (Aksi Remedial):</p>
              {quizLogs.filter((q) => q.nisn === selectedStudent.nisn).length === 0 ? (
                <p className="text-xs text-slate-400">Belum ada kuis yang dikirim.</p>
              ) : (
                quizLogs.filter((q) => q.nisn === selectedStudent.nisn).map((q) => (
                  <div key={q.kode_modul} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
                    <div>
                      <span className="font-mono-code font-bold text-white">{q.kode_modul}</span>
                      <span className="ml-2 text-slate-400">Skor: <strong className="text-cyan-300">{q.skor}</strong></span>
                    </div>
                    <button
                      onClick={() => handleReset(selectedStudent.nisn, selectedStudent.nama, q.kode_modul)}
                      className="px-2.5 py-1 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-200 hover:bg-amber-900/70 text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <RotateCcw size={12} /> Reset Remedial
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
