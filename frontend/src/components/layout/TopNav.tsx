import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function TopNav() {
  const { pathname } = useLocation();

  // Di area guru gunakan Sidebar GuruLayout agar tidak dobel header
  if (pathname.startsWith('/guru')) {
    return null;
  }

  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-950 font-mono font-extrabold text-sm shadow-lg shadow-cyan-500/20">
            &gt;_
          </div>
          <span className="font-extrabold tracking-tight text-white">ASJ Lab Studio</span>
          <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-cyan-300 border border-slate-700">
            v3.0
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-xs font-bold">
          <Link
            to="/"
            className={`px-3.5 py-2 rounded-xl transition ${
              isHome
                ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/40'
                : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
            }`}
          >
            Peta Belajar
          </Link>
          <Link
            to="/guru"
            className="px-3.5 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-800 transition"
          >
            Guru
          </Link>
        </nav>
      </div>
    </header>
  );
}
