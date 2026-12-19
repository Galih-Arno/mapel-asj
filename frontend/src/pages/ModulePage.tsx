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
      {/* Navigasi 1 baris */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          <Link to="/" className="hover:text-cyan-300 transition">
            Peta Belajar
          </Link>
          <span className="mx-2 text-slate-600">/</span>
          <span className="text-white font-semibold">{meta.kode}</span>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition"
        >
          <ArrowLeft size={14} /> Peta Modul
        </Link>
      </div>

      {/* Hero Modul */}
      <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/60 p-6 space-y-2">
        <div className="text-[11px] font-mono text-cyan-300">
          {meta.kode} • Kelas {meta.tingkat} • {meta.jp} JP
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{meta.judul}</h1>
        <p className="text-sm text-slate-300">{meta.ringkasan}</p>
      </div>

      {/* 7 Poin Materi Pembelajaran Mendalam */}
      {lesson && (
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300">
              Materi Pembelajaran Mendalam (7 Poin Pedagogis)
            </span>
            <span className="text-[11px] text-slate-400">
              Memahami → Mengaplikasi → Merefleksi
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-950/80 border border-amber-500/30 p-4 space-y-1.5">
              <div className="text-xs font-bold text-amber-300">1. Pemantik Masalah</div>
              <p className="text-xs text-slate-200 leading-relaxed">{lesson.pemantik}</p>
            </div>
            <div className="rounded-xl bg-slate-950/80 border border-emerald-500/30 p-4 space-y-1.5">
              <div className="text-xs font-bold text-emerald-300">2. Tujuan Pembelajaran</div>
              <ul className="text-xs text-slate-200 space-y-1 list-disc list-inside">
                {lesson.tujuan.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-cyan-300">3. Memahami — Konsep Inti</div>
            <div className="grid md:grid-cols-2 gap-3">
              {lesson.konsepInti.map((k) => (
                <div key={k.judul} className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5">
                  <div className="text-xs font-bold text-white mb-1">{k.judul}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{k.isi}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
              <div className="text-xs font-bold text-sky-300">4. Mengaplikasi — Panduan CLI</div>
              <div className="space-y-2">
                {lesson.langkahCli.map((s) => (
                  <div key={s.perintah} className="text-xs">
                    <code className="px-2 py-0.5 rounded bg-slate-900 text-emerald-300 font-mono">
                      {s.perintah}
                    </code>
                    <p className="text-slate-400 mt-1">{s.fungsi}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
              <div className="text-xs font-bold text-rose-300">6. Klinik Troubleshooting</div>
              <div className="space-y-2">
                {lesson.troubleshooting.map((tr) => (
                  <div key={tr.error} className="text-xs">
                    <div className="font-mono text-rose-200">{tr.error}</div>
                    <p className="text-slate-400 mt-0.5">{tr.solusi}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1.5">
            <div className="text-xs font-bold text-purple-300">7. Pertanyaan Refleksi (Exit Ticket)</div>
            <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
              {lesson.refleksi.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-500 pt-1">
              Lanjutkan ke <strong>poin 5 (Lab Simulasi)</strong> dan <strong>Kuis Cek Pemahaman</strong> di bawah.
            </p>
          </div>
        </section>
      )}

      {/* Identitas & Lab Interaktif */}
      <StudentBar />
      <IpMapper />
      <TerminalSim kodeModul={meta.kode} />
      <QuizPanel kodeModul={meta.kode} />
    </div>
  );
}
