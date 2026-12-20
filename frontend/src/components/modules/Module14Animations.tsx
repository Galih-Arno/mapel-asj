import React, { useState } from 'react';

const MAIL_STEPS = [
  { label: '1. MUA (Kirim)', port: 'SMTP 25 / 587', desc: 'Pengirim menulis email di Roundcube Webmail / Thunderbird lalu mengirimkannya ke Postfix.' },
  { label: '2. DNS MX Record', port: 'DNS UDP 53', desc: 'Postfix menanyakan record MX ke server DNS BIND9 untuk mengetahui lokasi Mail Server tujuan.' },
  { label: '3. MTA (Postfix)', port: 'SMTP 25', desc: 'Postfix meneruskan pesan ke Mail Server penerima dan mencatat statusnya di /var/log/mail.log.' },
  { label: '4. MDA (Dovecot)', port: 'IMAP 143 / POP3 110', desc: 'Dovecot menyimpan email ke Maildir penerima agar bisa dibaca lewat webmail atau HP.' },
];

export const PemantikMailAnim: React.FC = () => {
  const [step, setStep] = useState<number>(0);
  const cur = MAIL_STEPS[step];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {MAIL_STEPS.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border transition ${
                step === idx
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : idx < step
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <span className="font-mono text-[11px] font-extrabold px-2.5 py-1 rounded-md border bg-slate-900 border-slate-700 text-amber-300">
          {cur.port}
        </span>
      </div>

      <svg viewBox="0 0 420 96" className="w-full h-24 rounded-lg bg-slate-900 border border-slate-800">
        {[
          { x: 10, title: 'MUA', sub: 'Roundcube', idx: 0 },
          { x: 112, title: 'DNS', sub: 'MX Record', idx: 1 },
          { x: 214, title: 'MTA', sub: 'Postfix :25', idx: 2 },
          { x: 316, title: 'MDA', sub: 'Dovecot :143', idx: 3 },
        ].map((n, i) => (
          <g key={n.title}>
            <rect
              x={n.x}
              y="22"
              width="94"
              height="52"
              rx="8"
              fill="#0f172a"
              stroke={step === n.idx ? '#38bdf8' : i < step ? '#34d399' : '#475569'}
              strokeWidth={step === n.idx ? '2.5' : '1.5'}
            />
            <text x={n.x + 47} y="45" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
              {n.title}
            </text>
            <text x={n.x + 47} y="61" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
              {n.sub}
            </text>
            {i < 3 && (
              <line
                x1={n.x + 94}
                y1="48"
                x2={n.x + 102}
                y2="48"
                stroke={i < step ? '#34d399' : '#64748b'}
                strokeWidth="2"
              />
            )}
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-slate-200 leading-relaxed max-w-xl">
          <span className="font-bold text-cyan-300">{cur.label}:</span> {cur.desc}
        </p>
        <button
          type="button"
          onClick={() => setStep((prev) => (prev + 1) % MAIL_STEPS.length)}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 font-bold hover:bg-cyan-500/30 transition shrink-0"
        >
          {step < 3 ? 'Tahap Berikutnya →' : 'Ulangi dari MUA'}
        </button>
      </div>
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
    id: 'arch',
    label: '1. MUA, MTA & MDA',
    dijelaskan: 'Mail Server dibagi 3 peran: MUA (aplikasi baca/tulis email seperti Roundcube), MTA (pengirim/penerus email seperti Postfix), dan MDA (penyimpan kotak masuk seperti Dovecot).',
    dianalogikan: 'Seperti menulis surat (MUA), lalu kantor pos mengantar ke kota tujuan (MTA), dan tukang pos menaruhnya di kotak surat rumah penerima (MDA).',
    detailInteraksi: 'Format Maildir menyimpan setiap email sebagai satu file terpisah sehingga lebih aman.',
    aksiLabel: 'Bandingkan (Postfix ↔ Dovecot)',
    kiriA: 'Postfix (MTA)',
    kiriB: 'Dovecot (MDA)',
    kananA: 'Mengirim Email',
    kananB: 'Menyimpan Inbox',
  },
  {
    id: 'proto',
    label: '2. SMTP, POP3 & IMAP',
    dijelaskan: 'SMTP (port 25/587) digunakan untuk mengirim email. POP3 (port 110) mengunduh email ke perangkat lokal, sedangkan IMAP (port 143) menyinkronkan email langsung di server.',
    dianalogikan: 'POP3 seperti mengambil seluruh surat dari kotak pos ke rumah; IMAP seperti membaca surat di loker yang tetap rapi dan sinkron saat dibuka dari HP maupun laptop.',
    detailInteraksi: 'Untuk webmail modern seperti Roundcube, protokol utama pembaca email adalah IMAP.',
    aksiLabel: 'Bandingkan (POP3 ↔ IMAP)',
    kiriA: 'POP3 :110',
    kiriB: 'IMAP :143',
    kananA: 'Unduh Lokal',
    kananB: 'Sinkron Server',
  },
  {
    id: 'mx',
    label: '3. Integrasi MX Record DNS',
    dijelaskan: 'Agar email domain sendiri (misal guru@lab.local) dapat dikirim ke server yang tepat, DNS BIND9 wajib memiliki record MX (Mail Exchanger) yang menunjuk ke hostname Mail Server.',
    dianalogikan: 'Seperti papan petunjuk resmi di depan kompleks yang menunjukkan gedung mana yang menerima seluruh kiriman surat.',
    detailInteraksi: 'Tanpa record MX, email akan gagal terkirim (bounce) meski Postfix sudah aktif.',
    aksiLabel: 'Bandingkan (Record A ↔ MX)',
    kiriA: 'Record A',
    kiriB: 'Record MX',
    kananA: 'Alamat Web',
    kananB: 'Tujuan Email',
  },
  {
    id: 'log',
    label: '4. Audit /var/log/mail.log',
    dijelaskan: 'Seluruh transaksi pengiriman, antrean, dan penolakan email dicatat di /var/log/mail.log. Status "sent (250 2.0.0 Ok)" menandakan email berhasil dikirim.',
    dianalogikan: 'Seperti buku resi ekspedisi yang mencatat jam berangkat, transit, dan bukti paket sudah diterima.',
    detailInteraksi: 'Gunakan tail -f atau tail -n saat menguji kirim-terima email di lab.',
    aksiLabel: 'Bandingkan (Berhasil ↔ Bounce)',
    kiriA: 'status=sent',
    kiriB: 'status=bounced',
    kananA: '250 OK',
    kananB: 'Cek MX / Akun',
  },
];

export const KonsepIntiModul14: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('arch');
  const [toggled, setToggled] = useState<boolean>(false);
  const active = ASPEK_LIST.find((a) => a.id === activeId) ?? ASPEK_LIST[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {ASPEK_LIST.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => { setActiveId(item.id); setToggled(false); }}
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
              <rect x="14" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#34d399' : '#38bdf8'} strokeWidth="2" />
              <text x="58" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">
                {toggled ? active.kiriB : active.kiriA}
              </text>
              <line x1="102" y1="45" x2="158" y2="45" stroke={toggled ? '#34d399' : '#64748b'} strokeWidth="2" strokeDasharray="5 4" />
              <rect x="158" y="24" width="88" height="42" rx="6" fill="#0f172a" stroke={toggled ? '#a78bfa' : '#475569'} strokeWidth="2" />
              <text x="202" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">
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
