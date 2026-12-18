import React, { useEffect, useState } from 'react';
import { Lock, RefreshCw, UserCheck } from 'lucide-react';
import { api, KELAS_LIST, Student } from '../../lib/api';
import { useStudentStore } from '../../store/useStudentStore';

export default function StudentBar({ kodeModul }: { kodeModul?: string }) {
  const { activeStudent, setStudent, isQuizDone } = useStudentStore();
  const [kelas, setKelas] = useState<string>(activeStudent?.kelas || KELAS_LIST[0]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeStudent) return;
    setLoading(true);
    api
      .getStudents(kelas)
      .then((d) => setStudents(d.students || []))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  }, [kelas, activeStudent]);

  const doneLog = kodeModul ? isQuizDone(kodeModul) : undefined;

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
          <UserCheck size={18} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Identitas Praktikum</p>
          {activeStudent ? (
            <p className="text-sm font-bold text-white">
              {activeStudent.kelas} • #{String(activeStudent.no_absen).padStart(2, '0')} {activeStudent.nama}
            </p>
          ) : (
            <p className="text-xs text-slate-400">Pilih kelas &amp; nama untuk sinkronisasi lab dan kuis.</p>
          )}
        </div>
      </div>

      {activeStudent ? (
        <div className="flex items-center gap-2">
          {doneLog && (
            <span className="px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1">
              <Lock size={12} /> Selesai (Skor: {doneLog.skor})
            </span>
          )}
          <button
            onClick={() => void setStudent(null)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5"
          >
            <RefreshCw size={13} /> Ganti Siswa
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-2 w-full sm:w-auto sm:min-w-[380px]">
          <select
            value={kelas}
            onChange={(e) => setKelas(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
          >
            {KELAS_LIST.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <select
            value=""
            disabled={loading || students.length === 0}
            onChange={(e) => {
              const found = students.find((s) => s.nisn === e.target.value);
              if (found) void setStudent({ ...found, kelas });
            }}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white disabled:opacity-50"
          >
            <option value="">{loading ? 'Memuat...' : '-- Pilih Nama --'}</option>
            {students.map((s) => (
              <option key={s.nisn} value={s.nisn}>
                {String(s.no_absen).padStart(2, '0')} — {s.nama}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
