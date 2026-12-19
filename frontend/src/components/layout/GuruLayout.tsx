import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ClipboardCheck, Map, LogOut } from 'lucide-react';
import { useGuruStore } from '../../store/useGuruStore';

interface GuruLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export default function GuruLayout({ children, title, subtitle }: GuruLayoutProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const logout = useGuruStore((s) => s.logout);

  const isModulActive = pathname === '/guru' || pathname === '/guru/';
  const isPenilaianActive = pathname.startsWith('/guru/penilaian');

  const handleLogout = () => {
    logout();
    navigate('/guru');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col">
      {/* Top Navbar Bersih (4 Menu) */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/guru" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 font-mono font-bold text-sm group-hover:bg-cyan-400 group-hover:text-slate-950 transition">
              &gt;_
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-extrabold text-white tracking-tight">ASJ Studio</div>
              <div className="text-[11px] font-mono text-cyan-300/90">Panel Guru</div>
            </div>
          </Link>

          {/* Menu Navigasi Utama */}
          <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
            <Link
              to="/guru"
              className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition whitespace-nowrap ${
                isModulActive
                  ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                  : 'bg-transparent border-transparent text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <BookOpen size={14} />
              <span>Modul</span>
            </Link>

            <Link
              to="/guru/penilaian"
              className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition whitespace-nowrap ${
                isPenilaianActive
                  ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                  : 'bg-transparent border-transparent text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <ClipboardCheck size={14} />
              <span>Penilaian</span>
            </Link>

            <Link
              to="/"
              className="px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-transparent text-slate-300 hover:bg-slate-900 hover:text-white transition whitespace-nowrap"
            >
              <span className="hidden md:inline">Peta Belajar Siswa</span>
              <span className="md:hidden">Peta Siswa</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 bg-rose-950/60 border border-rose-500/40 text-rose-200 hover:bg-rose-900/70 transition whitespace-nowrap"
            >
              <LogOut size={14} />
              <span>Keluar</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Area Konten Utama Penuh */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {(title || subtitle) && (
          <div>
            {title && (
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-400 mt-1">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
