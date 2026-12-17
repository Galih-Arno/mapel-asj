import React from 'react';
import { ArrowLeft, Home, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
  backHref?: string;
  backLabel?: string;
}

export default function BreadcrumbNav({
  items,
  backHref = '/mapel-asj/',
  backLabel = 'Kembali',
}: BreadcrumbNavProps) {
  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.history.length > 1 && document.referrer.includes(window.location.host)) {
      e.preventDefault();
      window.history.back();
    }
  };

  return (
    <div className="clay-card px-4 py-3 border border-slate-700/70 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Jalur Path / Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono-code">
        <a
          href="/mapel-asj/"
          className="text-slate-400 hover:text-cyan-300 inline-flex items-center gap-1 transition"
        >
          <Home size={13} />
          <span>Beranda</span>
        </a>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <ChevronRight size={13} className="text-slate-600 shrink-0" />
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="text-slate-300 hover:text-cyan-300 transition"
                >
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? 'text-cyan-300 font-bold' : 'text-slate-300'}>
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Tombol Aksi Kembali */}
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={backHref}
          onClick={handleBack}
          className="clay-btn-ghost px-3 py-1.5 text-[11px] font-bold inline-flex items-center gap-1.5"
        >
          <ArrowLeft size={13} /> {backLabel}
        </a>
        <a
          href="/mapel-asj/"
          className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:border-cyan-400 hover:text-cyan-200 text-[11px] font-bold inline-flex items-center gap-1.5 transition"
        >
          <Home size={13} /> Home
        </a>
      </div>
    </div>
  );
}
