import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import TopNav from './components/layout/TopNav';

const HomePage = lazy(() => import('./pages/HomePage'));
const ModulePage = lazy(() => import('./pages/ModulePage'));
const GuruAccessPage = lazy(() => import('./pages/GuruAccessPage'));
const GuruGradesPage = lazy(() => import('./pages/GuruGradesPage'));

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <TopNav />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <Suspense fallback={<div className="text-sm text-slate-400">Memuat halaman...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/modul/:slug" element={<ModulePage />} />
            <Route path="/guru" element={<GuruAccessPage />} />
            <Route path="/guru/penilaian" element={<GuruGradesPage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
