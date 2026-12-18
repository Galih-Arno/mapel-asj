import React, { useState, useEffect } from 'react';
import { UserCheck, RefreshCw, Lock, CheckCircle2 } from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'];
const STORAGE_KEY = 'asj_active_student';

export interface ActiveStudent {
  nisn: string;
  no_absen: number;
  nama: string;
  kelas: string;
  quiz_done?: boolean;
  quiz_score?: number | null;
}

export default function StudentIdentityBar() {
  const [kelas, setKelas] = useState(KELAS_LIST[0]);
  const [students, setStudents] = useState<{ nisn: string; no_absen: number; nama: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeStudent, setActiveStudent] = useState<ActiveStudent | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setActiveStudent(parsed);
        if (parsed.kelas) setKelas(parsed.kelas);
      }
    } catch {}

    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setActiveStudent(detail || null);
    };
    window.addEventListener('asj-student-changed', onChange);
    return () => window.removeEventListener('asj-student-changed', onChange);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/api/students?kelas=${encodeURIComponent(kelas)}`)
      .then((r) => r.json())
      .then((d) => setStudents(d.students || []))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  }, [kelas]);

  const handleSelectStudent = (nisn: string) => {
    const found = students.find((s) => s.nisn === nisn);
    if (!found) return;
    const payload: ActiveStudent = { ...found, kelas, quiz_done: false, quiz_score: null };
    setActiveStudent(payload);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('asj-student-changed', { detail: payload }));
  };

  const handleSwitch = () => {
    setActiveStudent(null);
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('asj-student-changed', { detail: null }));
  };

  return (
    <div className="clay-card p-5 sm:p-6 border border-cyan-500/40 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
            <UserCheck className="text-cyan-300" size={20} />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Identitas Praktikum &amp; Kuis</h3>
            <p className="text-xs text-slate-400">
              {activeStudent
                ? 'Identitas aktif — Lab Interaktif dan Cek Pemahaman sudah tersinkron otomatis.'
                : 'Wajib pilih kelas & nama sebelum masuk ke Lab Interaktif dan Cek Pemahaman.'}
            </p>
          </div>
        </div>

        {activeStudent ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-4 py-2 rounded-xl bg-slate-950/80 border border-cyan-400/40 text-xs flex flex-wrap items-center gap-2">
              <span className="text-cyan-300 font-mono-code font-bold">
                {activeStudent.kelas} • #{String(activeStudent.no_absen).padStart(2, '0')}
              </span>
              <span className="text-white font-bold">{activeStudent.nama}</span>
              {activeStudent.quiz_done ? (
                <span className="px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-400/50 text-amber-200 text-[10px] font-bold inline-flex items-center gap-1">
                  <Lock size={11} /> Selesai {typeof activeStudent.quiz_score === 'number' ? `(Skor: ${activeStudent.quiz_score})` : ''}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold inline-flex items-center gap-1">
                  <CheckCircle2 size={11} /> Aktif
                </span>
              )}
            </div>
            <button
              onClick={handleSwitch}
              className="clay-btn-ghost px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RefreshCw size={14} /> Ganti Siswa
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3 w-full sm:w-auto sm:min-w-[420px]">
            <select
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
            >
              {KELAS_LIST.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
            <select
              value=""
              onChange={(e) => handleSelectStudent(e.target.value)}
              disabled={loading || students.length === 0}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 disabled:opacity-50"
            >
              <option value="">
                {loading ? 'Memuat daftar siswa...' : students.length === 0 ? 'Daftar kosong' : '-- Pilih Namamu --'}
              </option>
              {students.map((s) => (
                <option key={s.nisn} value={s.nisn}>
                  {String(s.no_absen).padStart(2, '0')} — {s.nama}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
