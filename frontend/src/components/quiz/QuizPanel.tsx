import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { api, QuizQuestionPublic } from '../../lib/api';
import { useStudentStore } from '../../store/useStudentStore';

export default function QuizPanel({ kodeModul }: { kodeModul: string }) {
  const { activeStudent, isQuizDone, refreshProgress } = useStudentStore();
  const [questions, setQuestions] = useState<QuizQuestionPublic[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [startAt] = useState<number>(() => Date.now());
  const [tabSwitches, setTabSwitches] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [resultMsg, setResultMsg] = useState<{ skor: number; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const locked = isQuizDone(kodeModul);

  useEffect(() => {
    api
      .getQuiz(kodeModul)
      .then((d) => {
        setQuestions(d.questions || []);
        setAnswers(new Array((d.questions || []).length).fill(-1));
      })
      .catch(() => setQuestions([]));
  }, [kodeModul]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setTabSwitches((t) => t + 1);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (!activeStudent) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-400">
        Pilih identitas siswa terlebih dahulu di atas untuk mengerjakan kuis {kodeModul}.
      </div>
    );
  }

  if (locked || resultMsg) {
    const skorFinal = resultMsg?.skor ?? locked?.skor ?? 0;
    return (
      <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-6 space-y-2">
        <div className="flex items-center gap-2 text-emerald-300 font-extrabold">
          {locked ? <Lock size={18} /> : <CheckCircle2 size={18} />}
          <span>{resultMsg?.text || 'Kuis Sudah Dikerjakan & Terkunci'}</span>
        </div>
        <p className="text-sm text-slate-200">
          Skor tercatat untuk <strong>{activeStudent.nama}</strong> ({kodeModul}):{' '}
          <span className="font-mono font-extrabold text-cyan-300">{skorFinal}</span>. Pengulangan dinonaktifkan
          demi integritas penilaian; hubungi guru bila perlu remedial.
        </p>
      </div>
    );
  }

  const allAnswered = questions.length > 0 && answers.every((a) => a >= 0);

  const handleSubmit = async () => {
    if (!allAnswered || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const durasi = Math.max(1, Math.round((Date.now() - startAt) / 1000));
      const res = await api.submitQuiz({
        nisn: activeStudent.nisn,
        kode_modul: kodeModul,
        answers,
        durasi_detik: durasi,
        pindah_tab: tabSwitches,
      });
      await refreshProgress();
      setResultMsg({ skor: res.skor, text: res.message });
    } catch (e) {
      setError((e as Error).message || 'Gagal mengirim jawaban.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-white">Cek Pemahaman — {kodeModul}</h3>
        <span className="text-xs font-mono text-amber-300">1x Kesempatan</span>
      </div>

      {questions.map((q, qIdx) => (
        <div key={q.id} className="space-y-2.5 border-t border-slate-800 pt-4">
          <p className="text-sm font-bold text-white">
            {qIdx + 1}. {q.q}
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((opt, oIdx) => {
              const active = answers[qIdx] === oIdx;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    const next = [...answers];
                    next[qIdx] = oIdx;
                    setAnswers(next);
                  }}
                  className={`text-left p-3 rounded-xl border text-xs transition ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100 font-semibold'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span className="font-mono font-bold mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {error && <p className="text-xs text-rose-400">{error}</p>}

      <button
        type="button"
        disabled={!allAnswered || submitting}
        onClick={() => void handleSubmit()}
        className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-sm inline-flex items-center gap-2 disabled:opacity-40"
      >
        <Send size={15} /> {submitting ? 'Mengirim...' : 'Kirim & Kunci Jawaban'}
      </button>
    </div>
  );
}
