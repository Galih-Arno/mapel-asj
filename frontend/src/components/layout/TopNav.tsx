import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function TopNav() {
  const { pathname } = useLocation();
  const isGuru = pathname.startsWith('/guru');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 font-mono font-extrabold flex items-center justify-center">
            &gt;_
          </span>
          <span className="font-extrabold text-white tracking-tight">ASJ Lab Studio</span>
          <span className="hidden sm:inline-block text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            v3.0
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-lg transition ${
              !isGuru ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Peta Belajar
          </Link>
          <Link
            to="/guru"
            className={`px-3 py-1.5 rounded-lg transition ${
              pathname === '/guru' ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Kontrol Guru
          </Link>
          <Link
            to="/guru/penilaian"
            className={`px-3 py-1.5 rounded-lg transition ${
              pathname.startsWith('/guru/penilaian')
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Penilaian
          </Link>
        </nav>
      </div>
    </header>
  );
}
