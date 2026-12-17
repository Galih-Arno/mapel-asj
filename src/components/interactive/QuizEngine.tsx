import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, RotateCcw } from 'lucide-react';

interface Question {
  q: string;
  options: string[];
  answer: number;
}

const QUESTIONS: Question[] = [
  {
    q: 'Mengapa sebagian besar server Linux lebih sering dioperasikan menggunakan CLI (layar teks) dibanding GUI?',
    options: [
      'Agar tampilan lebih berwarna-warni',
      'Lebih hemat penggunaan RAM/CPU dan lebih stabil',
      'Karena server tidak bisa memakai keyboard',
      'Supaya file tidak bisa dihapus',
    ],
    answer: 1,
  },
  {
    q: 'Dalam analogi perumahan, alamat IP lokal (IP Address) komputer paling tepat disamakan dengan...',
    options: ['Nama jalan besar', 'Warna cat rumah', 'Nomor rumah unik agar paket tidak salah kirim', 'Jenis pintu gerbang'],
    answer: 2,
  },
  {
    q: 'Apa yang terjadi jika dua komputer di jaringan lokal yang sama memakai alamat IP yang persis sama?',
    options: [
      'Kecepatan internet menjadi dua kali lipat',
      'Terjadi konflik IP sehingga koneksi terganggu',
      'Komputer otomatis membuat folder baru',
      'Tidak terjadi masalah apa pun',
    ],
    answer: 1,
  },
  {
    q: 'Perintah dasar di terminal untuk membuat folder baru bernama "tugas" adalah...',
    options: ['ls tugas', 'cd tugas', 'mkdir tugas', 'pwd tugas'],
    answer: 2,
  },
  {
    q: 'Komponen komputer yang berfungsi sebagai tempat penyimpanan data sementara saat program sedang berjalan adalah...',
    options: ['RAM', 'Monitor', 'Mouse', 'Kabel LAN'],
    answer: 0,
  },
];

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
}

export default function QuizEngine() {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('XI TJKT 1');
  const [absen, setAbsen] = useState('1');
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const score = finished
    ? Math.round((answers.filter((a, i) => a === QUESTIONS[i].answer).length / QUESTIONS.length) * 100)
    : 0;

  const handleSelect = (optIdx: number) => {
    const next = [...answers, optIdx];
    setAnswers(next);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const downloadCsv = () => {
    const timestamp = new Date().toISOString();
    const rawPayload = `${timestamp}|${nama}|${kelas}|${absen}|ATP-01|${score}`;
    const token = simpleHash(rawPayload);
    const csv = [
      'Timestamp,Nama,Kelas,No_Absen,Modul,Skor,Token_Integritas',
      `"${timestamp}","${nama.replace(/"/g, '""')}","${kelas}","${absen}","ATP-01",${score},"${token}"`,
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nilai-atp01-${kelas.replace(/\s+/g, '-')}-absen${absen}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setStarted(false);
    setStep(0);
    setAnswers([]);
    setFinished(false);
  };

  return (
    <div className="clay-card p-6 sm:p-8 border border-emerald-500/30">
      <h3 className="text-xl font-extrabold text-white mb-2">Kuis Cek Pemahaman — ATP 01 (Pra-ASJ)</h3>
      <p className="text-xs sm:text-sm text-slate-400 mb-6">
        Selesaikan 5 soal singkat untuk mengunduh bukti nilai format <code className="text-emerald-300">.CSV</code> bertanda tangan hash.
      </p>

      {!started && (
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Nama Lengkap</label>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Kelas</label>
            <input
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">No. Absen</label>
            <input
              type="number"
              min={1}
              value={absen}
              onChange={(e) => setAbsen(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      )}

      {!started ? (
        <button
          disabled={!nama.trim()}
          onClick={() => setStarted(true)}
          className="clay-btn-cyber px-6 py-2.5 font-extrabold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Mulai Kuis Sekarang
        </button>
      ) : !finished ? (
        <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden mb-5">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300"
              style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>
          <p className="text-xs font-mono-code text-cyan-300 mb-2">
            Soal {step + 1} dari {QUESTIONS.length}
          </p>
          <p className="text-base sm:text-lg font-bold text-white mb-5">{QUESTIONS[step].q}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {QUESTIONS[step].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className="text-left p-4 rounded-xl bg-slate-950/75 border border-slate-700/80 hover:border-cyan-400 hover:bg-cyan-950/30 text-sm text-slate-200 transition"
              >
                <span className="font-mono-code text-cyan-400 font-bold mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
          <CheckCircle2 className="mx-auto text-emerald-400 mb-3" size={44} />
          <h4 className="text-2xl font-extrabold text-white">Kuis Selesai!</h4>
          <p className="text-slate-300 mt-1 text-sm">
            {nama} ({kelas} • Absen {absen})
          </p>
          <div className="my-5 inline-block px-8 py-4 rounded-2xl clay-pill">
            <span className="text-xs uppercase tracking-widest text-slate-400 block">Skor Akhir</span>
            <span className="text-4xl font-extrabold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              {score}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={downloadCsv} className="clay-btn-cyber px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2">
              <Download size={16} /> Unduh Bukti Nilai (.CSV)
            </button>
            <button onClick={reset} className="clay-btn-ghost px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2">
              <RotateCcw size={16} /> Ulangi Kuis
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
