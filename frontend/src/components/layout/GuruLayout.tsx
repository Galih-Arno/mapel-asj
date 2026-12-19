import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  ClipboardCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useGuruStore } from '../../store/useGuruStore';
import { KELAS_LIST } from '../../lib/api';

interface GuruLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export default function GuruLayout({ title, subtitle, actions, children }: GuruLayoutProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { kelas, setKelas, logout } = useGuruStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/guru', label: 'Kontrol Akses', icon: LayoutGrid, active: pathname === '/guru' },
    { to: '/guru/penilaian', label: 'Penilaian TP', icon: ClipboardCheck, active: pathname === '/guru/penilaian' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/guru');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950/95 border-r border-slate-800/80 p-4 select-none">
      {/* Brand */}
      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 flex items-center justify-center font-mono font-extrabold text-sm shadow-lg shadow-cyan-500/20">
            &gt;_
          </div>
          <div>
            <div className="text-sm font-extrabold text-white leading-tight">ASJ Studio</div>
            <div className="text-[10px] font-mono text-cyan-300 inline-flex items-center gap-1">
              <ShieldCheck size={10} /> Panel Guru
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Tutup menu"
        >
          <X size={18} />
        </button>
      </div>

      {/* Menu Utama */}
      <div className="space-y-1 mb-6">
        <div className="px-2.5 mb-2 text-[10px] font-mono uppercase tracking-wider text-slate-500">
          Menu Utama
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                item.active
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/40 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Pemilih Kelas Ringkas */}
      <div className="space-y-2 mb-6">
        <div className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-slate-500">
          Kelas Aktif
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {KELAS_LIST.map((k) => {
            const active = kelas === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => void setKelas(k)}
                className={`px-2 py-2 rounded-lg text-[11px] font-bold border transition ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                }`}
              >
                {k.replace(' TJKT ', ' ')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Aksi */}
      <div className="mt-auto pt-4 border-t border-slate-800/80 space-y-1.5">
        <Link
          to="/"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition"
        >
          <ExternalLink size={15} />
          <span>Peta Belajar Siswa</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-300 hover:bg-rose-950/60 hover:text-rose-200 transition"
        >
          <LogOut size={15} />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-1rem)] flex bg-slate-950 text-slate-100 rounded-2xl overflow-hidden border border-slate-800/80">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:block w-60 shrink-0">{sidebarContent}</aside>

      {/* Drawer Mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Konten Utama */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="px-5 py-4 border-b border-slate-800/80 bg-slate-900/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200"
              aria-label="Buka menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-white leading-tight">{title}</h1>
              {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>

        <main className="p-4 sm:p-6 space-y-5 flex-1">{children}</main>
      </div>
    </div>
  );
}
