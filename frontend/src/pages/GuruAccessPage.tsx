import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Unlock, ShieldCheck, ArrowRight } from 'lucide-react';
import { api, KELAS_LIST } from '../lib/api';
import { useGuruStore } from '../store/useGuruStore';
import GuruLayout from '../components/layout/GuruLayout';

export default function GuruAccessPage() {
  const { token, kelas, data, loading, error, login, logout, setKelas, refresh } = useGuruStore();
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (token) void refresh();
  }, [token, refresh]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  if (!token) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void login(password);
        }}
        className="max-w-md mx-auto mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4"
      >
        <div className="text-center space-y-1">
          <ShieldCheck className="mx-auto text-cyan-300" size={28} />
          <h1 className="text-xl font-extrabold text-white">Kontrol Kelas Guru</h1>
          <p className="text-xs text-slate-400">Masukkan kode akses guru untuk mengelola kelas.</p>
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password Guru"
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
          required
        />
        {error && <p className="text-xs text-rose-400 text-center">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-extrabold text-sm"
        >
          {loading ? 'Memeriksa...' : 'Masuk'}
        </button>
      </form>
    );
  }

  const modules = (data as unknown as { modules?: { kode_modul: string; judul: string; is_unlocked: boolean }[] })
    ?.modules || [];

  return (
    <GuruLayout
      title={`Kontrol Akses Modul (${kelas})`}
      subtitle="Buka atau kunci akses 14 ATP per kelas secara real-time."
    >
      <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold">
          {toast}
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Kontrol Akses Modul ({kelas})</h1>
          <p className="text-xs text-slate-400">Buka/kunci 14 ATP per kelas. Rekap nilai dipisah ke Dashboard Penilaian.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/guru/penilaian"
            className="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5"
          >
            Dashboard Penilaian <ArrowRight size={14} />
          </Link>
          <button
            onClick={logout}
            className="px-3.5 py-2 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs font-bold"
          >
            Keluar
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {KELAS_LIST.map((k) => (
          <button
            key={k}
            onClick={() => void setKelas(k)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border ${
              kelas === k ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {modules.map((m) => (
          <div
            key={m.kode_modul}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex items-center justify-between gap-3"
          >
            <div>
              <p className="text-xs font-mono text-cyan-300 font-bold">{m.kode_modul}</p>
              <p className="text-sm font-bold text-white">{m.judul}</p>
            </div>
            <button
              onClick={async () => {
                await api.guruSetModuleAccess(
                  { kelas, kode_modul: m.kode_modul, is_unlocked: !m.is_unlocked },
                  token,
                );
                await refresh();
                notify(`${m.kode_modul} ${!m.is_unlocked ? 'dibuka' : 'dikunci'}`);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 border shrink-0 ${
                m.is_unlocked
                  ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                  : 'bg-slate-950 border-slate-700 text-slate-400'
              }`}
            >
              {m.is_unlocked ? <Unlock size={13} /> : <Lock size={13} />}
              {m.is_unlocked ? 'Terbuka' : 'Terkunci'}
            </button>
          </div>
        ))}
      </div>
    </div>
      </div>
    </GuruLayout>
  );
}
