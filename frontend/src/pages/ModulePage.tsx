import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock, MessageSquareText, UserCheck } from 'lucide-react';
import { MODULE_CATALOG } from '../data/modules/catalog';
import { formatKelasUi, ROADMAP_NODES } from '../data/modules/roadmap';
import { LESSON_CONTENT } from '../data/modules/lessons';
import { api } from '../lib/api';
import { useStudentStore } from '../store/useStudentStore';
import { useGuruStore } from '../store/useGuruStore';
import IpMapper from '../components/widgets/IpMapper';
import TerminalSim from '../components/terminal/TerminalSim';
import QuizPanel from '../components/quiz/QuizPanel';
import {
  KonsepIntiModul01,
  PemantikServerAnim,
} from '../components/widgets/Module01Animations';
import {
  KonsepIntiModul02,
  PemantikNosAnim,
} from '../components/modules/Module02Animations';
import {
  KonsepIntiModul03,
  PemantikFhsAnim,
} from '../components/modules/Module03Animations';
import {
  KonsepIntiModul04,
  PemantikPipeAnim,
} from '../components/modules/Module04Animations';
import {
  KonsepIntiModul05,
  PemantikLvmAnim,
} from '../components/modules/Module05Animations';
import {
  KonsepIntiModul06,
  PemantikIpRepoAnim,
} from '../components/modules/Module06Animations';
import {
  KonsepIntiModul07,
  PemantikChmodAnim,
} from '../components/modules/Module07Animations';
import {
  KonsepIntiModul08,
  PemantikSshAnim,
} from '../components/modules/Module08Animations';
import {
  KonsepIntiModul09,
  PemantikDoraAnim,
} from '../components/modules/Module09Animations';
import {
  KonsepIntiModul10,
  PemantikDnsAnim,
} from '../components/modules/Module10Animations';
import {
  KonsepIntiModul11,
  PemantikFileServerAnim,
} from '../components/modules/Module11Animations';
import {
  KonsepIntiModul12,
  PemantikWebAnim,
} from '../components/modules/Module12Animations';
import {
  KonsepIntiModul13,
  PemantikDbAnim,
} from '../components/modules/Module13Animations';
import {
  KonsepIntiModul14,
  PemantikMailAnim,
} from '../components/modules/Module14Animations';
import {
  KonsepIntiXII01,
  PemantikCliRefreshAnim,
} from '../components/modules/ModuleXII01Animations';
import {
  KonsepIntiXII02,
  PemantikHostingAnim,
} from '../components/modules/ModuleXII02Animations';
import {
  KonsepIntiXII03,
  PemantikHypervisorAnim,
} from '../components/modules/ModuleXII03Animations';
import {
  KonsepIntiXII04,
  PemantikDockerAnim,
} from '../components/modules/ModuleXII04Animations';
import {
  KonsepIntiXII05,
  PemantikVpnAnim,
} from '../components/modules/ModuleXII05Animations';
import {
  KonsepIntiXII06,
  PemantikFirewallAnim,
} from '../components/modules/ModuleXII06Animations';
import {
  KonsepIntiXII07,
  PemantikBackupMonitoringAnim,
} from '../components/modules/ModuleXII07Animations';
import {
  KonsepIntiXII08,
  PemantikAuditLogAnim,
} from '../components/modules/ModuleXII08Animations';
import {
  KonsepIntiXII09,
  PemantikCapstoneAnim,
} from '../components/modules/ModuleXII09Animations';

export default function ModulePage() {
  const [presentationMode, setPresentationMode] = useState(false);
  const { slug } = useParams();
  const activeStudent = useStudentStore((s) => s.activeStudent);
  const roadmapMatch = ROADMAP_NODES.find((n) => n.slug === slug);
  const meta = MODULE_CATALOG.find((m) => m.slug === slug)
    ?? (roadmapMatch ? MODULE_CATALOG.find((m) => m.kode === roadmapMatch.kodeAtp) : undefined);

  // Sinkronkan judul & nomor modul dari roadmap siswa (bila tersedia)
  const displayNomor = roadmapMatch ? `Modul ${roadmapMatch.nomor}` : meta?.kode || '';
  const displayJudul = roadmapMatch ? roadmapMatch.judul : meta?.judul || '';
  const displayRingkasan = roadmapMatch ? roadmapMatch.ringkasan : meta?.ringkasan || '';

  // State Exit Ticket / Refleksi (lokal di Tahap M1, terhubung ke Neon di Tahap M2)
  const storageKey =
    activeStudent && meta
      ? `asj_reflection_${activeStudent.nisn}_${meta.kode.toUpperCase()}`
      : '';
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  useEffect(() => {
    if (!storageKey) {
      setReflectionText('');
      setReflectionSaved(false);
      return;
    }
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        setReflectionText(raw);
        setReflectionSaved(true);
      } else {
        setReflectionText('');
        setReflectionSaved(false);
      }
    } catch {
      setReflectionText('');
      setReflectionSaved(false);
    }
  }, [storageKey]);

  const handleSaveReflection = async () => {
    if (!activeStudent || !meta || reflectionText.trim().length < 10) return;
    const text = reflectionText.trim();
    try {
      await api.submitReflection({
        nisn: activeStudent.nisn,
        kode_modul: meta.kode.toUpperCase(),
        jawaban_esai: text,
      });
    } catch {
      // Tetap simpan lokal sebagai fallback jika API belum di-deploy
    }
    try {
      if (storageKey) localStorage.setItem(storageKey, text);
    } catch {
      // Abaikan bila storage penuh
    }
    setReflectionSaved(true);
  };

  if (!meta) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-mono">
          404 • Modul Tidak Ditemukan
        </div>
        <h1 className="text-2xl font-bold text-white">Modul "{slug}" tidak tersedia</h1>
        <p className="text-sm text-slate-400">
          Pastikan tautan modul sesuai dengan daftar Peta Belajar.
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

  const kodeUpper = meta.kode.toUpperCase();
  const isModul02 = roadmapMatch?.id === 'xi-modul-02' || slug === 'atp-01-nos';
  const isModul03 = roadmapMatch?.id === 'xi-modul-03' || slug === 'atp-02';
  const isModul04 = roadmapMatch?.id === 'xi-modul-04' || slug === 'atp-02-pipe';
  const isModul05 = roadmapMatch?.id === 'xi-modul-05' || slug === 'atp-03';
  const isModul06 = roadmapMatch?.id === 'xi-modul-06' || slug === 'atp-03-ip';
  const isModul07 = roadmapMatch?.id === 'xi-modul-07' || slug === 'atp-04';
  const isModul08 = roadmapMatch?.id === 'xi-modul-08' || slug === 'atp-04-ssh';
  const isModul09 = roadmapMatch?.id === 'xi-modul-09' || slug === 'atp-05';
  const isModul10 = roadmapMatch?.id === 'xi-modul-10' || slug === 'atp-06';
  const isModul11 = roadmapMatch?.id === 'xi-modul-11' || slug === 'atp-07';
  const isModul12 = roadmapMatch?.id === 'xi-modul-12' || slug === 'atp-08';
  const isModul13 = roadmapMatch?.id === 'xi-modul-13' || slug === 'atp-09';
  const isModul14 = roadmapMatch?.id === 'xi-modul-14' || slug === 'atp-10';
  const isXiiModul01 = roadmapMatch?.id === 'xii-modul-01' || slug === 'atp-11';
  const isXiiModul02 = roadmapMatch?.id === 'xii-modul-02' || slug === 'atp-11-hosting';
  const isXiiModul03 = roadmapMatch?.id === 'xii-modul-03' || slug === 'atp-12';
  const isXiiModul04 = roadmapMatch?.id === 'xii-modul-04' || slug === 'atp-12-docker';
  const isXiiModul05 = roadmapMatch?.id === 'xii-modul-05' || slug === 'atp-13';
  const isXiiModul06 = roadmapMatch?.id === 'xii-modul-06' || slug === 'atp-13-fw';
  const isXiiModul07 = roadmapMatch?.id === 'xii-modul-07' || slug === 'atp-14';
  const isXiiModul08 = roadmapMatch?.id === 'xii-modul-08' || slug === 'atp-14-log';
  const isXiiModul09 = roadmapMatch?.id === 'xii-modul-09' || slug === 'atp-14-proyek';
  const lessonKey = isModul02 ? 'XI-MODUL-02' : isModul03 ? 'XI-MODUL-03' : isModul04 ? 'XI-MODUL-04' : isModul05 ? 'XI-MODUL-05' : isModul06 ? 'XI-MODUL-06' : isModul07 ? 'XI-MODUL-07' : isModul08 ? 'XI-MODUL-08' : isModul09 ? 'XI-MODUL-09' : isModul10 ? 'XI-MODUL-10' : isModul11 ? 'XI-MODUL-11' : isModul12 ? 'XI-MODUL-12' : isModul13 ? 'XI-MODUL-13' : isModul14 ? 'XI-MODUL-14' : isXiiModul01 ? 'XII-MODUL-01' : isXiiModul02 ? 'XII-MODUL-02' : isXiiModul03 ? 'XII-MODUL-03' : isXiiModul04 ? 'XII-MODUL-04' : isXiiModul05 ? 'XII-MODUL-05' : isXiiModul06 ? 'XII-MODUL-06' : isXiiModul07 ? 'XII-MODUL-07' : isXiiModul08 ? 'XII-MODUL-08' : isXiiModul09 ? 'XII-MODUL-09' : kodeUpper;
  const lesson = LESSON_CONTENT[lessonKey];
  const isModul01 = kodeUpper === 'ATP-01' && !isModul02 && !isModul03 && !isModul04 && !isModul05 && !isModul06 && !isModul07 && !isModul08 && !isModul09 && !isModul10 && !isModul11 && !isModul12 && !isModul13 && !isModul14 && !isXiiModul01 && !isXiiModul02 && !isXiiModul03 && !isXiiModul04 && !isXiiModul05 && !isXiiModul06 && !isXiiModul07 && !isXiiModul08 && !isXiiModul09;

  const guruToken = useGuruStore((s) => s.token);
  const [accessStatus, setAccessStatus] = useState<'loading' | 'unlocked' | 'locked'>('loading');

  useEffect(() => {
    if (guruToken) {
      setAccessStatus('unlocked');
      return;
    }
    const targetKelas = activeStudent?.kelas || 'XI TJKT 1';
    const targetKode = (meta?.kode || '').toUpperCase();
    if (!targetKode) return;

    let cancelled = false;
    setAccessStatus('loading');
    api
      .getModules(targetKelas)
      .then((res) => {
        if (cancelled) return;
        const found = (res.modules || []).find(
          (m) => (m.kode_modul || '').toUpperCase() === targetKode,
        );
        setAccessStatus(found?.is_unlocked ? 'unlocked' : 'locked');
      })
      .catch(() => {
        if (!cancelled) setAccessStatus('locked');
      });

    return () => {
      cancelled = true;
    };
  }, [activeStudent?.kelas, meta?.kode, guruToken]);

  if (!guruToken && accessStatus === 'loading') {
    return (
      <div className="max-w-xl mx-auto mt-16 rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center space-y-3">
        <div className="text-sm font-bold text-slate-200">Memeriksa izin akses modul...</div>
        <div className="text-xs text-slate-400">Mohon tunggu sebentar.</div>
      </div>
    );
  }

  if (!guruToken && accessStatus === 'locked') {
    return (
      <div className="max-w-xl mx-auto mt-16 rounded-2xl border border-amber-500/40 bg-slate-900/80 p-8 text-center space-y-4 shadow-xl">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
          <Lock size={24} />
        </div>
        <div className="space-y-1">
          <div className="text-[11px] font-mono font-bold uppercase text-amber-300">
            Akses Dibatasi • {meta?.kode}
          </div>
          <h1 className="text-xl font-extrabold text-white">Modul Masih Terkunci</h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Modul ini belum dibuka oleh guru untuk kelas{' '}
            <strong className="text-slate-200">{activeStudent?.kelas || 'XI TJKT 1'}</strong>.
            Silakan kembali ke Peta Belajar dan pilih modul yang sudah terbuka.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition"
        >
          <ArrowLeft size={14} /> Kembali ke Peta Belajar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Navigasi 1 baris */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-slate-400">
          <Link to="/" className="hover:text-cyan-300 transition">
            Peta Belajar
          </Link>
          <span className="mx-2 text-slate-600">/</span>
          <span className="text-white font-semibold">{displayNomor}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPresentationMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
              presentationMode
                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200'
            }`}
            title="Sembunyikan panel identitas, lab, & kuis untuk mengajar di proyektor kelas"
          >
            {presentationMode ? 'Keluar Presentasi' : 'Mode Presentasi'}
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200 transition"
          >
            <ArrowLeft size={14} /> Peta Modul
          </Link>
        </div>
      </div>

      {/* Hero Modul (Judul Sinkron dengan Peta Siswa) */}
      <header className="rounded-3xl border border-cyan-500/35 bg-slate-900/75 p-6 sm:p-8 space-y-2">
        <div className="text-[11px] font-mono text-cyan-300">
          {displayNomor} • Kelas {meta.tingkat === 'XI' ? '11' : '12'} TKJ • {meta.jp} JP
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {displayJudul}
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">{displayRingkasan}</p>
      </header>

      {/* ================================================================= */}
      {/* CARD 1: PEMANTIK MASALAH + ANIMASI                                */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-amber-500/35 bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
              1. Pemantik Masalah
            </span>
            <span className="text-[11px] text-slate-500">Memahami Konteks</span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">{lesson.pemantik}</p>
          {isModul01 && <PemantikServerAnim />}
          {isModul02 && <PemantikNosAnim />}
          {isModul03 && <PemantikFhsAnim />}
          {isModul04 && <PemantikPipeAnim />}
          {isModul05 && <PemantikLvmAnim />}
          {isModul06 && <PemantikIpRepoAnim />}
          {isModul07 && <PemantikChmodAnim />}
          {isModul08 && <PemantikSshAnim />}
          {isModul09 && <PemantikDoraAnim />}
          {isModul10 && <PemantikDnsAnim />}
          {isModul11 && <PemantikFileServerAnim />}
          {isModul12 && <PemantikWebAnim />}
          {isModul13 && <PemantikDbAnim />}
          {isModul14 && <PemantikMailAnim />}
          {isXiiModul01 && <PemantikCliRefreshAnim />}
          {isXiiModul02 && <PemantikHostingAnim />}
          {isXiiModul03 && <PemantikHypervisorAnim />}
          {isXiiModul04 && <PemantikDockerAnim />}
          {isXiiModul05 && <PemantikVpnAnim />}
          {isXiiModul06 && <PemantikFirewallAnim />}
          {isXiiModul07 && <PemantikBackupMonitoringAnim />}
          {isXiiModul08 && <PemantikAuditLogAnim />}
          {isXiiModul09 && <PemantikCapstoneAnim />}
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 2: TUJUAN PEMBELAJARAN                                       */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-emerald-500/35 bg-slate-900/60 p-5 sm:p-6 space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 block">
            2. Tujuan Pembelajaran
          </span>
          <ul className="space-y-2 text-sm text-slate-200 list-disc list-inside leading-relaxed">
            {lesson.tujuan.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 3: MEMAHAMI — KONSEP INTI MENDALAM                           */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-cyan-500/35 bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
              3. Memahami — Konsep Inti Mendalam
            </span>
            <span className="text-[11px] text-slate-400">
              Dijelaskan • Digambarkan • Dianalogikan • Dianimasikan
            </span>
          </div>

          {isModul01 ? (
            <KonsepIntiModul01 noAbsen={activeStudent?.no_absen || 1} />
          ) : isModul02 ? (
            <KonsepIntiModul02 />
          ) : isModul03 ? (
            <KonsepIntiModul03 />
          ) : isModul04 ? (
            <KonsepIntiModul04 />
          ) : isModul05 ? (
            <KonsepIntiModul05 />
          ) : isModul06 ? (
            <KonsepIntiModul06 />
          ) : isModul07 ? (
            <KonsepIntiModul07 />
          ) : isModul08 ? (
            <KonsepIntiModul08 />
          ) : isModul09 ? (
            <KonsepIntiModul09 />
          ) : isModul10 ? (
            <KonsepIntiModul10 />
          ) : isModul11 ? (
            <KonsepIntiModul11 />
          ) : isModul12 ? (
            <KonsepIntiModul12 />
          ) : isModul13 ? (
            <KonsepIntiModul13 />
          ) : isModul14 ? (
            <KonsepIntiModul14 />
          ) : isXiiModul01 ? (
            <KonsepIntiXII01 />
          ) : isXiiModul02 ? (
            <KonsepIntiXII02 />
          ) : isXiiModul03 ? (
            <KonsepIntiXII03 />
          ) : isXiiModul04 ? (
            <KonsepIntiXII04 />
          ) : isXiiModul05 ? (
            <KonsepIntiXII05 />
          ) : isXiiModul06 ? (
            <KonsepIntiXII06 />
          ) : isXiiModul07 ? (
            <KonsepIntiXII07 />
          ) : isXiiModul08 ? (
            <KonsepIntiXII08 />
          ) : isXiiModul09 ? (
            <KonsepIntiXII09 />
          ) : (
            <div className="space-y-3">
              {lesson.konsepInti.map((k) => (
                <div
                  key={k.judul}
                  className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 space-y-1"
                >
                  <div className="text-sm font-bold text-white">{k.judul}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{k.isi}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 4: MENGAPLIKASI — PANDUAN CLI                                */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-sky-500/35 bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300 block">
            4. Mengaplikasi — Panduan CLI
          </span>
          <div className="space-y-3">
            {lesson.langkahCli.map((s) => (
              <div
                key={s.perintah}
                className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <code className="px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm inline-block">
                    {s.perintah}
                  </code>
                  <p className="text-xs text-slate-400">{s.fungsi}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 5: LAB SIMULASI INTERAKTIF                                   */}
      {/* ================================================================= */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 sm:p-6 space-y-5">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 block">
          5. Lab Simulasi Interaktif
        </span>
        {activeStudent ? (
          <div className="rounded-xl border border-emerald-500/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <UserCheck size={16} className="text-emerald-300 shrink-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-mono font-bold text-cyan-300">
                  {formatKelasUi(activeStudent.kelas)} • Absen #{String(activeStudent.no_absen).padStart(2, '0')}
                </span>
                <span className="mx-2 text-slate-600">|</span>
                <span className="font-extrabold text-white">{activeStudent.nama}</span>
              </div>
            </div>
            <Link
              to="/"
              className="text-[11px] font-bold text-slate-400 hover:text-cyan-300 transition"
            >
              Ganti di Peta Belajar →
            </Link>
          </div>
        ) : (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
            <span>Identitas siswa belum dipilih. Kembali ke Peta Belajar untuk memilih kelas dan namamu.</span>
            <Link to="/" className="font-bold underline hover:text-white">
              Pilih Identitas →
            </Link>
          </div>
        )}
        <IpMapper />
        {isModul01 && (
          <div className="rounded-xl border border-sky-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
              Instruksi Tugas Praktikum (Kerjakan Secara Mandiri)
            </div>
            <p className="text-xs text-slate-400">
              Ketik sendiri perintah yang sesuai di terminal di bawah (tanpa tombol bantuan). Rujuk kembali <strong>Card 4: Panduan CLI</strong> jika lupa perintahnya.
            </p>
            <ol className="text-xs text-slate-200 list-decimal list-inside space-y-1.5 leading-relaxed">
              <li>
                <strong>Periksa antarmuka jaringan &amp; alamat IP aktif</strong> yang sedang digunakan oleh server lab.
              </li>
              <li>
                <strong>Buat satu direktori (folder) kerja baru</strong> bernama <code className="text-emerald-300 font-mono">asj</code> untuk menyimpan berkas praktikum.
              </li>
              <li>
                <strong>Uji konektivitas jaringan</strong> dari server menuju alamat <strong>gateway lokal</strong> yang tertera pada kartu Alokasi IP di atas.
              </li>
            </ol>
          </div>
        )}
        {isModul02 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 02</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa identitas akun pengguna yang sedang aktif di sesi terminal.</li>
              <li>Tampilkan informasi kernel dan sistem operasi yang berjalan pada server.</li>
              <li>Amati ketersediaan ruang memori (RAM) untuk memastikan layanan tetap lega.</li>
              <li>Pastikan status layanan akses jarak jauh (SSH) berada dalam kondisi aktif.</li>
            </ol>
          </div>
        )}
        {isModul03 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 03</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa dan tampilkan posisi direktori aktif saat ini di terminal.</li>
              <li>Tampilkan seluruh isi direktori termasuk berkas tersembunyi beserta detailnya.</li>
              <li>Amati perbedaan berkas konfigurasi sistem dengan catatan log di direktori server.</li>
              <li>Pastikan status layanan dasar server dapat dicek dari terminal tanpa bantuan tampilan grafis.</li>
            </ol>
          </div>
        )}
        {isModul04 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 04</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa isi berkas atau log sistem yang tersedia pada direktori simulasi.</li>
              <li>Gunakan penyaring kata kunci melalui aliran pipe untuk menampilkan baris yang bermasalah saja.</li>
              <li>Cek status layanan jarak jauh (SSH) untuk memastikan apakah daemon berjalan normal.</li>
              <li>Catat kesimpulanmu mengenai kegunaan pipe saat menganalisis log panjang.</li>
            </ol>
          </div>
        )}
        {isModul05 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 05</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa identitas dan versi sistem operasi server yang sedang berjalan.</li>
              <li>Tampilkan susunan blok disk, partisi, dan volume LVM pada server.</li>
              <li>Amati sisa kapasitas penyimpanan dan memori cadangan (swap) yang aktif.</li>
              <li>Catat alasan pemisahan partisi /var dari partisi root (/) pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isModul06 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 06</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa antarmuka jaringan aktif beserta alamat IP yang sedang terpasang pada server.</li>
              <li>Uji keterjangkauan koneksi lokal menuju alamat gateway jaringan lab.</li>
              <li>Amati perbedaan berkas konfigurasi jaringan pada Debian 12 CLI dan Ubuntu Server CLI.</li>
              <li>Tuliskan alasan mengapa server produksi tidak disarankan memakai IP dinamis (DHCP) pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isModul07 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 07</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Buat satu akun pengguna baru beserta direktori home miliknya melalui terminal.</li>
              <li>Ubah hak akses berkas sensitif agar hanya dapat dibaca dan ditulis oleh pemiliknya.</li>
              <li>Amati perbedaan tampilan izin simbolik (rwx) dan nilai oktal pada hasil daftar file.</li>
              <li>Tuliskan bahaya penggunaan izin terbuka penuh (777) pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul08 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 08</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status layanan OpenSSH Server di terminal untuk memastikan layanan aktif.</li>
              <li>Lakukan pengarsipan dan kompresi direktori konfigurasi penting sebagai berkas cadangan.</li>
              <li>Identifikasi dua langkah hardening dasar pada konfigurasi SSH untuk mencegah serangan brute-force.</li>
              <li>Tuliskan perbedaan fungsi snapshot VM dan backup arsip pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul09 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 09</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa isi konfigurasi subnet dan rentang pool DHCP pada server melalui terminal.</li>
              <li>Pastikan status layanan DHCP Server sedang aktif berjalan.</li>
              <li>Buka daftar sewa IP aktif untuk melihat perangkat klien yang terhubung.</li>
              <li>Uji permintaan alamat IP dinamis dari klien dan amati 4 tahap DORA yang muncul.</li>
            </ol>
          </div>
        )}
        {isModul10 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 10</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Validasi sintaks berkas konfigurasi utama BIND9 melalui terminal.</li>
              <li>Periksa status layanan DNS Server untuk memastikan port 53 aktif.</li>
              <li>Lakukan pengujian Forward Lookup pada domain lokal yang sudah disediakan.</li>
              <li>Catat fungsi perbedaan record A dan record PTR pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul11 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 11</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa validitas sintaks konfigurasi berbagi berkas Samba pada server.</li>
              <li>Pastikan layanan Samba daemon sedang berjalan aktif di port 445.</li>
              <li>Tampilkan daftar folder berbagi (share) yang tersedia pada server lokal.</li>
              <li>Tuliskan alasan mengapa SFTP lebih aman dibanding FTP biasa pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul12 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 12</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status layanan Web Server agar memastikan layanan berjalan normal.</li>
              <li>Validasi sintaks konfigurasi Virtual Host sebelum layanan dimuat ulang.</li>
              <li>Cek port HTTP dan HTTPS yang sedang mendengarkan pada server.</li>
              <li>Jelaskan perbedaan kode status 403, 404, dan 500 pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul13 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 13</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status layanan basis data MariaDB melalui terminal.</li>
              <li>Tampilkan daftar basis data yang tersedia pada server.</li>
              <li>Verifikasi bahwa port default basis data (3306) hanya aktif untuk koneksi lokal.</li>
              <li>Tuliskan bahaya memakai akun root pada koneksi aplikasi web di kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isModul14 && (
          <div className="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-cyan-300">Instruksi Tugas Praktikum Modul 14</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status layanan pengirim email (MTA) dan kotak masuk (MDA) pada server.</li>
              <li>Buka beberapa baris terakhir catatan log pengiriman email untuk memeriksa statusnya.</li>
              <li>Pastikan keterkaitan antara layanan Mail Server dan record MX di DNS.</li>
              <li>Jelaskan perbedaan fungsi IMAP dibanding POP3 pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isXiiModul01 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 01</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Tampilkan ringkasan alamat IP dan status antarmuka jaringan di server.</li>
              <li>Periksa daftar port TCP/UDP yang sedang aktif mendengarkan koneksi.</li>
              <li>Saring baris error pada catatan log sistem menggunakan operator pipe.</li>
              <li>Tuliskan alasan mengapa penguasaan CLI tetap wajib sebelum memakai Control Panel di kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul02 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 02</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa sisa ruang penyimpanan pada seluruh partisi server hosting.</li>
              <li>Cek penggunaan RAM dan swap saat layanan berjalan.</li>
              <li>Bandingkan kapasitas direktori web antar-akun untuk audit kuota.</li>
              <li>Jelaskan kapan bisnis perlu migrasi dari Shared Hosting ke VPS pada kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isXiiModul03 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 03</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa spesifikasi core CPU dan dukungan virtualisasi perangkat keras host.</li>
              <li>Amati total RAM yang tersedia untuk dialokasikan ke beberapa VM dengan headroom aman.</li>
              <li>Identifikasi daftar disk fisik dan volume penyimpanan VM yang terpasang.</li>
              <li>Tuliskan risiko overselling pada layanan VPS di kolom refleksi di bawah.</li>
            </ol>
          </div>
        )}
        {isXiiModul04 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 04</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Tampilkan daftar image Docker lokal yang tersedia di server.</li>
              <li>Periksa daftar container yang sedang aktif beserta pemetaan port-nya.</li>
              <li>Jalankan satu container web server di latar belakang dengan port mapping host ke container.</li>
              <li>Jelaskan mengapa layanan database di dalam container wajib memakai Volume pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul05 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 05</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status antarmuka tunnel VPN WireGuard beserta peer yang terhubung.</li>
              <li>Pastikan pengaturan kernel penerusan paket (IP Forwarding) telah aktif.</li>
              <li>Amati jalur rute paket menuju jaringan internal melalui utilitas pelacakan rute.</li>
              <li>Tuliskan alasan industri meninggalkan PPTP dan beralih ke WireGuard/OpenVPN pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul06 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 06</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa status firewall UFW beserta daftar port yang diizinkan dan ditolak.</li>
              <li>Cek status jail Fail2Ban untuk melihat daftar IP penyerang yang diblokir otomatis.</li>
              <li>Audit seluruh port aktif agar layanan yang tidak terpakai dapat ditutup.</li>
              <li>Jelaskan mengapa Default Deny lebih aman daripada Default Allow pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul07 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 07</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Periksa sisa kapasitas disk pada seluruh partisi aktif di server.</li>
              <li>Tampilkan daftar penjadwalan otomatis cron yang sedang terdaftar.</li>
              <li>Lakukan pencadangan basis data ke dalam berkas arsip SQL sebagai bagian strategi 3-2-1.</li>
              <li>Jelaskan mengapa backup wajib diuji restore secara berkala pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul08 && (
          <div className="rounded-xl border border-fuchsia-500/30 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-fuchsia-300">Instruksi Tugas Praktikum Kelas XII Modul 08</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Pantau catatan error terbaru pada layanan web secara real-time.</li>
              <li>Tampilkan riwayat log layanan SSH melalui utilitas systemd journal.</li>
              <li>Saring baris percobaan login gagal pada berkas log autentikasi.</li>
              <li>Tuliskan urutan lapisan diagnosis lintas layanan (DNS hingga Database) pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        {isXiiModul09 && (
          <div className="rounded-xl border border-emerald-500/40 bg-slate-950/80 p-4 space-y-2">
            <div className="text-xs font-bold text-emerald-300">Instruksi Tugas Proyek Mandiri: Mini Cloud UMKM/Sekolah</div>
            <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Verifikasi seluruh container layanan aplikasi dan database berstatus aktif.</li>
              <li>Pastikan aturan firewall hanya membuka port publik yang benar-benar diperlukan.</li>
              <li>Periksa koneksi tunnel VPN WireGuard sebagai jalur tunggal administrasi server.</li>
              <li>Susun ringkasan arsitektur serta bukti uji restore backup 1 halaman pada kolom refleksi.</li>
            </ol>
          </div>
        )}
        <TerminalSim kodeModul={meta.kode} labKey={lessonKey} />
      </section>

      {/* ================================================================= */}
      {/* CARD 6: KLINIK TROUBLESHOOTING                                    */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-rose-500/35 bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-300 block">
            6. Klinik Troubleshooting (Error &amp; Fix)
          </span>
          <div className="space-y-3">
            {lesson.troubleshooting.map((tr) => (
              <div
                key={tr.error}
                className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-1"
              >
                <div className="font-mono text-xs sm:text-sm font-bold text-rose-200">
                  {tr.error}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{tr.solusi}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 7: PERTANYAAN REFLEKSI (EXIT TICKET) — SEBELUM KUIS          */}
      {/* ================================================================= */}
      {lesson && (
        <section className="rounded-2xl border border-purple-500/40 bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300 inline-flex items-center gap-1.5">
              <MessageSquareText size={14} /> 7. Pertanyaan Refleksi (Exit Ticket)
            </span>
            {reflectionSaved && (
              <span className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1">
                <CheckCircle2 size={13} /> Tersimpan
              </span>
            )}
          </div>

          <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside leading-relaxed">
            {lesson.refleksi.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          {!activeStudent ? (
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-xs text-slate-400">
              Pilih identitas siswa terlebih dahulu di <strong>Card 5 (Lab Simulasi)</strong> untuk mengisi jawaban refleksi.
            </div>
          ) : (
            <div className="space-y-3">
              <textarea
                rows={4}
                value={reflectionText}
                disabled={reflectionSaved}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="Tuliskan jawaban dan pemikiranmu sendiri untuk pertanyaan refleksi di atas (minimal 10 karakter)..."
                className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 disabled:opacity-75"
              />
              {!reflectionSaved ? (
                <button
                  type="button"
                  disabled={reflectionText.trim().length < 10}
                  onClick={handleSaveReflection}
                  className="px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-extrabold text-xs transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Simpan Jawaban Refleksi
                </button>
              ) : (
                <p className="text-[11px] text-slate-400">
                  Jawaban refleksi sudah tersimpan dan terkunci untuk sesi ini. Lanjutkan ke <strong>Card 8 (Kuis Cek Pemahaman)</strong> di bawah.
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* CARD 8: KUIS CEK PEMAHAMAN (TERBUKA SETELAH EXIT TICKET)          */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 block px-1">
          8. Kuis Cek Pemahaman (1× Kesempatan)
        </span>
        {activeStudent && lesson && !reflectionSaved ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex items-center gap-3 text-sm text-slate-300">
            <Lock size={18} className="text-purple-300 shrink-0" />
            <span>
              Selesaikan dan simpan <strong>Pertanyaan Refleksi (Card 7)</strong> terlebih dahulu untuk membuka Kuis Cek Pemahaman.
            </span>
          </div>
        ) : (
          <QuizPanel kodeModul={meta.kode} />
        )}
      </section>
    </div>
  );
}
