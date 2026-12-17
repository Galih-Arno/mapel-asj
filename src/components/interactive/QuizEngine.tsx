import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Send, UserCheck, Users, AlertCircle } from 'lucide-react';

const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
const KODE_MODUL = 'ATP-01';
const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'];

interface Student {
  nisn: string;
  no_absen: number;
  nama: string;
}

interface PublicQuestion {
  id: number;
  q: string;
  options: string[];
}

export default function QuizEngine() {
  const [kelas, setKelas] = useState(KELAS_LIST[0]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedNisn, setSelectedNisn] = useState('');

  const [questions, setQuestions] = useState<PublicQuestion[]>([]);
  const [loadingQuiz, setLoadingQuiz] = useState(true);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    status: 'saved' | 'duplicate' | 'error';
    message: string;
    skor?: number;
    benar?: number;
    total?: number;
  } | null>(null);

  // Ambil soal publik (tanpa kunci jawaban) dari server
  useEffect(() => {
    setLoadingQuiz(true);
    fetch(`${API_BASE}/api/quiz/${KODE_MODUL}`)
      .then((r) => r.json())
      .then((d) => {
        const qs = d.questions || [];
        setQuestions(qs);
        setAnswers(new Array(qs.length).fill(null));
      })
      .catch(() => setQuestions([]))
      .finally(() => setLoadingQuiz(false));
  }, []);

  // Ambil daftar siswa valid dari Neon berdasarkan kelas
  useEffect(() => {
    setLoadingStudents(true);
    setSelectedNisn('');
    fetch(`${API_BASE}/api/students?kelas=${encodeURIComponent(kelas)}`)
      .then((r) => r.json())
      .then((d) => setStudents(d.students || []))
      .catch(() => setStudents([]))
      .finally(() => setLoadingStudents(false));
  }, [kelas]);

  // Deteksi pindah tab selama mengerjakan
  useEffect(() => {
    if (!started || submitResult) return;
    const onVis = () => {
      if (document.hidden) setTabSwitches((prev) => prev + 1);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [started, submitResult]);

  const currentStudent = students.find((s) => s.nisn === selectedNisn);
  const allAnswered = answers.length > 0 && answers.every((a) => a !== null);

  const handleStart = () => {
    if (!selectedNisn || questions.length === 0) return;
    setStarted(true);
    setStep(0);
    setAnswers(new Array(questions.length).fill(null));
    setStartTime(Date.now());
    setTabSwitches(0);
    setSubmitResult(null);
  };

  const handlePick = (idx: number) => {
    if (submitResult) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = idx;
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!selectedNisn || !allAnswered || submitting) return;
    setSubmitting(true);
    const durasiDetik = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    try {
      const res = await fetch(`${API_BASE}/api/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nisn: selectedNisn,
          kode_modul: KODE_MODUL,
          answers,
          durasi_detik: durasiDetik,
          pindah_tab: tabSwitches,
        }),
      });
      const data = await res.json();
      setSubmitResult({
        status: data.status || (res.ok ? 'saved' : 'error'),
        message: data.message || data.error || 'Terjadi kesalahan saat menyimpan.',
        skor: data.skor,
        benar: data.benar,
        total: data.total,
      });
    } catch {
      setSubmitResult({
        status: 'error',
        message: 'Gagal terhubung ke server nilai. Pastikan koneksi internet aktif lalu coba kirim lagi.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSwitchStudent = () => {
    setSelectedNisn('');
    setStarted(false);
    setStep(0);
    setAnswers(new Array(questions.length).fill(null));
    setSubmitResult(null);
    setTabSwitches(0);
  };

  return (
    <div className="clay-card p-5 sm:p-8 border border-emerald-500/30">
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white">Cek Pemahaman — {KODE_MODUL}</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Satu kali kesempatan per siswa. Nilai otomatis dihitung &amp; dikunci di server guru.
          </p>
        </div>
        <UserCheck className="text-emerald-400 shrink-0" size={24} />
      </div>

      {loadingQuiz ? (
        <p className="text-sm text-slate-400 py-6 text-center">Memuat soal dari server...</p>
      ) : questions.length === 0 ? (
        <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-sm text-rose-200 flex items-center gap-2">
          <AlertCircle size={18} /> Soal gagal dimuat dari server. Muat ulang halaman.
        </div>
      ) : !started ? (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-cyan-300 mb-1.5">1. Pilih Kelas</label>
              <select
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
              >
                {KELAS_LIST.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-cyan-300 mb-1.5">2. Pilih Nama / No. Absen</label>
              <select
                value={selectedNisn}
                onChange={(e) => setSelectedNisn(e.target.value)}
                disabled={loadingStudents || students.length === 0}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400 disabled:opacity-50"
              >
                <option value="">
                  {loadingStudents ? 'Memuat daftar siswa...' : students.length === 0 ? 'Daftar siswa kosong' : '-- Pilih Namamu --'}
                </option>
                {students.map((s) => (
                  <option key={s.nisn} value={s.nisn}>
                    {String(s.no_absen).padStart(2, '0')} — {s.nama}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            disabled={!selectedNisn}
            onClick={handleStart}
            className="clay-btn-cyber px-6 py-2.5 font-extrabold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Mulai Cek Pemahaman
          </button>
        </div>
      ) : submitResult ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4 space-y-4">
          {submitResult.status === 'duplicate' ? (
            <Lock className="mx-auto text-amber-400" size={44} />
          ) : submitResult.status === 'saved' ? (
            <CheckCircle2 className="mx-auto text-emerald-400" size={44} />
          ) : (
            <AlertCircle className="mx-auto text-rose-400" size={44} />
          )}

          <div>
            <h4 className="text-2xl font-extrabold text-white">
              {submitResult.status === 'duplicate'
                ? 'Sudah Pernah Mengirim'
                : submitResult.status === 'saved'
                ? 'Nilai Tercatat & Terkunci'
                : 'Gagal Mengirim'}
            </h4>
            <p className="text-sm text-slate-300 mt-1">
              {currentStudent?.nama} ({kelas})
            </p>
          </div>

          {typeof submitResult.skor === 'number' && (
            <div className="inline-block px-8 py-3.5 rounded-2xl clay-pill">
              <span className="text-[11px] uppercase tracking-widest text-slate-400 block">Skor Tercatat</span>
              <span className="text-4xl font-extrabold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                {submitResult.skor}
              </span>
            </div>
          )}

          <div
            className={`max-w-md mx-auto p-3.5 rounded-xl border text-xs sm:text-sm ${
              submitResult.status === 'saved'
                ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200'
                : submitResult.status === 'duplicate'
                ? 'bg-amber-950/50 border-amber-400 text-amber-200'
                : 'bg-rose-950/50 border-rose-400 text-rose-200'
            }`}
          >
            {submitResult.message}
          </div>

          <div className="pt-2">
            <button onClick={handleSwitchStudent} className="clay-btn-ghost px-5 py-2 text-xs font-bold inline-flex items-center gap-2">
              <Users size={15} /> Ganti Siswa (Giliran Teman)
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div key={step} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono-code text-slate-400">
            <span>{currentStudent?.nama}</span>
            <span className="text-cyan-300">Soal {step + 1} / {questions.length}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>

          <p className="text-base sm:text-lg font-bold text-white">{questions[step].q}</p>

          <div className="grid sm:grid-cols-2 gap-3">
            {questions[step].options.map((opt, idx) => {
              const isPicked = answers[step] === idx;
              const cls = isPicked
                ? 'bg-cyan-950/70 border-cyan-400 text-cyan-100'
                : 'bg-slate-950/75 border-slate-700/80 hover:border-cyan-400/70 text-slate-200';
              return (
                <button
                  key={idx}
                  onClick={() => handlePick(idx)}
                  className={`text-left p-4 rounded-xl border text-sm transition ${cls}`}
                >
                  <span className="font-mono-code font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="clay-btn-ghost px-4 py-2 text-xs font-bold disabled:opacity-40"
            >
              ← Sebelumnya
            </button>

            {step + 1 < questions.length ? (
              <button
                disabled={answers[step] === null}
                onClick={() => setStep((s) => s + 1)}
                className="clay-btn-cyber px-5 py-2 text-xs font-bold disabled:opacity-40"
              >
                Berikutnya →
              </button>
            ) : (
              <button
                disabled={!allAnswered || submitting}
                onClick={handleSubmit}
                className="clay-btn-cyber px-6 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 disabled:opacity-40"
              >
                <Send size={15} /> {submitting ? 'Mengirim ke Server...' : 'Kirim & Kunci Nilai'}
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
