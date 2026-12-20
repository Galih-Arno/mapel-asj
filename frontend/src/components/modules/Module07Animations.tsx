import React, { useState } from 'react';

interface PermSet {
  r: boolean;
  w: boolean;
  x: boolean;
}

const calcVal = (p: PermSet) => (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);
const calcStr = (p: PermSet) => `${p.r ? 'r' : '-'}${p.w ? 'w' : '-'}${p.x ? 'x' : '-'}`;

const PRESETS = [
  { label: '755', desc: 'Folder / Script', u: { r: true, w: true, x: true }, g: { r: true, w: false, x: true }, o: { r: true, w: false, x: true }, note: 'Umum untuk direktori web & program.' },
  { label: '644', desc: 'File Config', u: { r: true, w: true, x: false }, g: { r: true, w: false, x: false }, o: { r: true, w: false, x: false }, note: 'Pemilik bisa edit, yang lain hanya baca.' },
  { label: '600', desc: 'Kunci Privat', u: { r: true, w: true, x: false }, g: { r: false, w: false, x: false }, o: { r: false, w: false, x: false }, note: 'Hanya pemilik yang boleh baca/tulis (wajib untuk kunci SSH).' },
  { label: '700', desc: 'Folder Privat', u: { r: true, w: true, x: true }, g: { r: false, w: false, x: false }, o: { r: false, w: false, x: false }, note: 'Hanya pemilik yang boleh masuk dan mengelola.' },
];

export const PemantikChmodAnim: React.FC = () => {
  const [owner, setOwner] = useState<PermSet>({ r: true, w: true, x: true });
  const [group, setGroup] = useState<PermSet>({ r: true, w: false, x: true });
  const [other, setOther] = useState<PermSet>({ r: true, w: false, x: true });
  const [note, setNote] = useState<string>('Atur centang r/w/x di bawah untuk melihat perubahan angka oktal chmod.');

  const octal = `${calcVal(owner)}${calcVal(group)}${calcVal(other)}`;
  const symbolic = `-${calcStr(owner)}${calcStr(group)}${calcStr(other)}`;
  const isRisky = octal === '777' || other.w;

  const toggle = (setter: React.Dispatch<React.SetStateAction<PermSet>>, key: keyof PermSet) => {
    setter((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((pr) => (
            <button
              key={pr.label}
              type="button"
              onClick={() => {
                setOwner(pr.u);
                setGroup(pr.g);
                setOther(pr.o);
                setNote(pr.note);
              }}
              className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-200 transition"
            >
              {pr.label} ({pr.desc})
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setOwner({ r: true, w: true, x: true });
              setGroup({ r: true, w: true, x: true });
              setOther({ r: true, w: true, x: true });
              setNote('PERINGATAN: 777 memberi semua orang izin penuh (rwx). Hindari di server produksi!');
            }}
            className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-rose-950/50 border border-rose-500/40 text-rose-300 hover:bg-rose-900/50 transition"
          >
            777 (Berisiko)
          </button>
        </div>

        <span
          className={`font-mono text-xs font-extrabold px-3 py-1 rounded-md border ${
            isRisky
              ? 'bg-rose-950/60 border-rose-500/50 text-rose-300'
              : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
          }`}
        >
          {octal} ({symbolic})
        </span>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 text-xs">
        {[
          { title: 'Owner (u)', desc: 'Pemilik file', state: owner, setter: setOwner, color: 'text-cyan-300' },
          { title: 'Group (g)', desc: 'Kelompok kerja', state: group, setter: setGroup, color: 'text-fuchsia-300' },
          { title: 'Others (o)', desc: 'Pengguna lain', state: other, setter: setOther, color: 'text-amber-300' },
        ].map((col) => (
          <div key={col.title} className="rounded-lg bg-slate-900/80 border border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className={`font-bold ${col.color}`}>{col.title}</div>
                <div className="text-[10px] text-slate-400">{col.desc}</div>
              </div>
              <span className="font-mono font-bold text-white px-2 py-0.5 rounded bg-slate-950 border border-slate-700">
                {calcVal(col.state)}
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              {([
                { key: 'r', label: 'Read (r) = 4' },
                { key: 'w', label: 'Write (w) = 2' },
                { key: 'x', label: 'Execute (x) = 1' },
              ] as const).map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-600"
                >
                  <span className="text-slate-200">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={col.state[item.key]}
                    onChange={() => toggle(col.setter, item.key)}
                    className="accent-cyan-400 w-3.5 h-3.5 cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className={`text-[11px] leading-relaxed ${isRisky ? 'text-rose-300 font-semibold' : 'text-slate-400'}`}>
        {note}
      </p>
    </div>
  );
};

interface AspekItem {
  id: string;
  label: string;
  dijelaskan: string;
  dianalogikan: string;
  detailInteraksi: string;
  aksiLabel: string;
  kiriA: string;
  kiriB: string;
  kananA: string;
  kananB: string;
}

const ASPEK_LIST: AspekItem[] = [
  {
    id: 'akun',
    label: '1. User & /etc/passwd',
    dijelaskan: 'Linux menyimpan daftar akun pengguna di /etc/passwd dan hash password terenkripsi di /etc/shadow. Setiap staf sebaiknya punya akun sendiri agar aktivitasnya terlacak.',
    dianalogikan: 'Seperti buku daftar karyawan (/etc/passwd) dan brankas PIN akses (/etc/shadow) yang hanya boleh dibuka satpam utama.',
    detailInteraksi: 'Hindari memakai akun root untuk pekerjaan harian; gunakan akun biasa.',
    aksiLabel: 'Ganti File (/etc/passwd ↔ /etc/shadow)',
    kiriA: '/etc/passwd',
    kiriB: '/etc/shadow',
    kananA: 'Daftar Akun',
    kananB: 'Hash Password',
  },
  {
    id: 'grup',
    label: '2. Grup & Hak sudo',
    dijelaskan: 'Grup mengelompokkan beberapa user yang bekerja pada proyek sama. Perintah sudo memberi izin sementara kepada user terpercaya untuk menjalankan perintah administratif tanpa login sebagai root.',
    dianalogikan: 'Seperti kartu akses tim desain yang membuka pintu ruang kerja bersama, ditambah izin khusus manajer saat perlu membuka ruang server.',
    detailInteraksi: 'Tambahkan user ke grup sudo hanya jika benar-benar membutuhkan wewenang admin.',
    aksiLabel: 'Bandingkan (User Biasa ↔ sudo)',
    kiriA: 'User Biasa $',
    kiriB: 'sudo (Admin)',
    kananA: 'Akses Terbatas',
    kananB: 'Akses Sementara',
  },
  {
    id: 'chmod',
    label: '3. Least Privilege & chmod',
    dijelaskan: 'Prinsip Least Privilege berarti memberikan hak akses seminimal mungkin sesuai tugas. Perintah chmod mengubah izin baca (r=4), tulis (w=2), dan eksekusi (x=1) untuk Owner, Group, dan Others.',
    dianalogikan: 'Seperti memberi kunci ruang tamu saja kepada tamu, bukan menyerahkan kunci master ke semua lemari dan brankas kantor.',
    detailInteraksi: 'Kode 777 sangat berbahaya karena membiarkan siapa saja mengubah atau menghapus file penting.',
    aksiLabel: 'Bandingkan (600 Aman ↔ 777 Bahaya)',
    kiriA: 'chmod 600',
    kiriB: 'chmod 777',
    kananA: 'Privat & Aman',
    kananB: 'Terbuka Semua',
  },
  {
    id: 'chown',
    label: '4. Kepemilikan (chown)',
    dijelaskan: 'Perintah chown mengubah pemilik (owner) dan grup dari sebuah file atau direktori. Ini penting saat web server atau aplikasi perlu membaca folder proyek tertentu.',
    dianalogikan: 'Seperti memindahkan nama pemilik di sertifikat atau papan nama loker agar divisi yang tepat bisa mengelolanya.',
    detailInteraksi: 'Format umum penulisan: pemilik diikuti tanda titik dua lalu nama grup.',
    aksiLabel: 'Ubah Fokus (Owner ↔ Group)',
    kiriA: 'chown user',
    kiriB: 'user:grup',
    kananA: 'Pemilik Tunggal',
    kananB: 'Pemilik + Tim',
  },
];

export const KonsepIntiModul07: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('akun');
  const [toggled, setToggled] = useState<boolean>(false);

  const active = ASPEK_LIST.find((a) => a.id === activeId) ?? ASPEK_LIST[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ASPEK_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveId(item.id);
              setToggled(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              activeId === item.id
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <div className="space-y-3 text-xs">
          <div>
            <div className="font-bold text-cyan-300 mb-1">Dijelaskan</div>
            <p className="text-slate-200 leading-relaxed">{active.dijelaskan}</p>
          </div>
          <div>
            <div className="font-bold text-amber-300 mb-1">Dianalogikan</div>
            <p className="text-slate-300 leading-relaxed">{active.dianalogikan}</p>
          </div>
        </div>

        <div className="space-y-3 text-xs flex flex-col justify-between">
          <div>
            <div className="font-bold text-emerald-300 mb-2">Digambarkan &amp; Dianimasikan</div>
            <svg viewBox="0 0 260 90" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
              <rect
                x="14"
                y="24"
                width="82"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#34d399' : '#38bdf8'}
                strokeWidth="2"
              />
              <text x="55" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {toggled ? active.kiriB : active.kiriA}
              </text>

              <line
                x1="96"
                y1="45"
                x2="164"
                y2="45"
                stroke={toggled ? '#34d399' : '#64748b'}
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              <rect
                x="164"
                y="24"
                width="82"
                height="42"
                rx="6"
                fill="#0f172a"
                stroke={toggled ? '#a78bfa' : '#475569'}
                strokeWidth="2"
              />
              <text x="205" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                {toggled ? active.kananB : active.kananA}
              </text>
            </svg>
            <p className="text-slate-400 mt-2">{active.detailInteraksi}</p>
          </div>

          <button
            type="button"
            onClick={() => setToggled((prev) => !prev)}
            className="self-start px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold hover:bg-cyan-500/30 transition"
          >
            {active.aksiLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
