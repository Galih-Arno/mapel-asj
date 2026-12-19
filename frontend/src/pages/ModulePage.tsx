import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MODULE_CATALOG } from '../data/modules/catalog';
import { LESSON_CONTENT } from '../data/modules/lessons';
import StudentBar from '../components/ui/StudentBar';
import IpMapper from '../components/widgets/IpMapper';
import TerminalSim from '../components/terminal/TerminalSim';
import QuizPanel from '../components/quiz/QuizPanel';

export default function ModulePage() {
  const { slug } = useParams();
  const meta = MODULE_CATALOG.find((m) => m.slug === slug);

  if (!meta) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-mono">
          404 • Modul Tidak Ditemukan
        </div>
        <h1 className="text-2xl font-bold text-white">Modul "{slug}" tidak tersedia</h1>
        <p className="text-sm text-slate-400">
          Pastikan tautan modul sesuai dengan daftar Peta Belajar 14 ATP.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition"
        >
          <ArrowLeft size={16} /> Kembali ke Peta Belajar
        </Link>
      </div>
    );
  }

  const lesson = LESSON_CONTENT[meta.kode.toUpperCase()];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="text-xs text-slate-400">
          <Link to="/" className="hover:text-cyan-300">
            Peta Belajar
          </Link>{' '}
          <span className="mx-1.5">/</span>
          <span className="text-white font-semibold">{meta.kode}</span>
        </div>
        <Link
          to="/"
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-cyan-400 inline-flex items-center gap-1.5"
        >
          <ArrowLeft size={14} /> Peta Modul
        </Link>
      </div>

      <section className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6 space-y-2">
        <span className="text-xs font-mono text-cyan-300">
          {meta.kode} • Kelas {meta.tingkat} • {meta.jp} JP
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{meta.judul}</h1>
        <p className="text-sm text-slate-300">{meta.ringkasan}</p>
      </section>

      <StudentBar kodeModul={meta.kode} />

      <IpMapper />

      <TerminalSim kodeModul={meta.kode} />

      <QuizPanel kodeModul={meta.kode} />
    </div>
  );
}
