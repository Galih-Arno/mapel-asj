import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { api, KELAS_LIST, ModuleItem } from '../lib/api';
import { MODULE_CATALOG } from '../data/modules/catalog';
import { useStudentStore } from '../store/useStudentStore';
import StudentBar from '../components/ui/StudentBar';

export default function HomePage() {
  const { activeStudent, isQuizDone, refreshProgress } = useStudentStore();
  const [kelas, setKelas] = useState<string>(activeStudent?.kelas || KELAS_LIST[0]);
  const [accessMap, setAccessMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeStudent?.kelas) setKelas(activeStudent.kelas);
  }, [activeStudent]);

  useEffect(() => {
    if (activeStudent) void refreshProgress();
  }, [activeStudent, refreshProgress]);

  useEffect(() => {
    api
      .getModules(kelas)
      .then((d) => {
        const map: Record<string, boolean> = {};
        (d.modules || []).forEach((m: ModuleItem) => {
          map[m.kode_modul] = m.is_unlocked;
        });
        setAccessMap(map);
      })
      .catch(() => setAccessMap({}));
  }, [kelas]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-6 sm:p-10 space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
          Fase F • PjBL • KKTP 75
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Peta Jalur Belajar Administrasi Sistem Jaringan
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
          Materi terbuka sesuai kontrol guru. Identitas siswa tersinkron otomatis ke simulasi lab dan kuis terproteksi.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {KELAS_LIST.map((k) => (
            <button
              key={k}
              onClick={() => setKelas(k)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                kelas === k
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </section>

      <StudentBar />

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MODULE_CATALOG.map((m) => {
          const unlocked = accessMap[m.kode] ?? m.kode === 'ATP-01';
          const done = activeStudent ? isQuizDone(m.kode) : undefined;
          const canOpen = unlocked && m.ready;

          return (
            <div
              key={m.kode}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                done
                  ? 'border-emerald-500/50 bg-emerald-950/15'
                  : unlocked
                  ? 'border-cyan-500/30 bg-slate-900/70'
                  : 'border-slate-800/80 bg-slate-950/60 opacity-75'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold">{m.kode}</span>
                  {done ? (
                    <span className="text-emerald-300 inline-flex items-center gap-1">
                      <CheckCircle2 size={13} /> Skor {done.skor}
                    </span>
                  ) : unlocked ? (
                    <span className="text-emerald-300">Terbuka</span>
                  ) : (
                    <span className="text-slate-500 inline-flex items-center gap-1">
                      <Lock size={13} /> Terkunci
                    </span>
                  )}
                </div>
                <h2 className="text-base font-extrabold text-white">{m.judul}</h2>
                <p className="text-xs text-slate-400">{m.ringkasan}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Kelas {m.tingkat} • Sem {m.semester} • {m.jp} JP
                </span>
                {canOpen ? (
                  <Link
                    to={`/modul/${m.slug}`}
                    className="text-cyan-300 hover:text-cyan-200 font-bold inline-flex items-center gap-1"
                  >
                    Buka <ArrowRight size={13} />
                  </Link>
                ) : (
                  <span className="text-slate-500">{unlocked ? 'Segera' : 'Menunggu Guru'}</span>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
