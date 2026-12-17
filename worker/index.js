import { neon } from '@neondatabase/serverless';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const sql = neon(env.DATABASE_URL);

    try {
      // 1. Ambil daftar siswa per kelas untuk Dropdown (Anti Salah Ketik)
      if (url.pathname === '/api/students' && request.method === 'GET') {
        const kelas = url.searchParams.get('kelas');
        if (!kelas) {
          const classes = await sql`SELECT DISTINCT kelas FROM students ORDER BY kelas`;
          return jsonResponse({ classes: classes.map((c) => c.kelas) });
        }
        const students = await sql`
          SELECT nisn, no_absen, nama
          FROM students
          WHERE kelas = ${kelas}
          ORDER BY no_absen ASC
        `;
        return jsonResponse({ students });
      }

      // 2. Simpan nilai kuis siswa (Anti-Duplikat & Validasi Foreign Key)
      if (url.pathname === '/api/submit' && request.method === 'POST') {
        const body = await request.json();
        const { nisn, kode_modul, skor, durasi_detik = 0, pindah_tab = 0 } = body;

        if (!nisn || !kode_modul || typeof skor !== 'number') {
          return jsonResponse({ error: 'Data tidak lengkap.' }, 400);
        }

        // Cek apakah sudah pernah mengirim (Mode Kunci Percobaan Pertama)
        const existing = await sql`
          SELECT skor, created_at FROM quiz_logs
          WHERE nisn = ${nisn} AND kode_modul = ${kode_modul}
        `;

        if (existing.length > 0) {
          return jsonResponse({
            status: 'duplicate',
            message: 'Nilai kamu untuk modul ini sudah tercatat sebelumnya.',
            skor: existing[0].skor,
          });
        }

        await sql`
          INSERT INTO quiz_logs (nisn, kode_modul, skor, percobaan_ke, durasi_detik, pindah_tab)
          VALUES (${nisn}, ${kode_modul}, ${Math.round(skor)}, 1, ${Math.round(durasi_detik)}, ${Math.round(pindah_tab)})
        `;

        return jsonResponse({ status: 'saved', message: 'Nilai berhasil tersimpan di jurnal guru!' });
      }

      // 3. Khusus Guru: Unduh Jurnal Harian CSV
      if (url.pathname === '/api/export-csv' && request.method === 'GET') {
        const key = url.searchParams.get('key');
        if (!env.GURU_KEY || key !== env.GURU_KEY) {
          return new Response('Akses ditolak.', { status: 403 });
        }

        const rows = await sql`
          SELECT
            s.kelas,
            s.no_absen,
            s.nisn,
            COALESCE(s.nis, '-') AS nis,
            s.nama,
            q.kode_modul,
            q.skor,
            q.durasi_detik,
            q.pindah_tab,
            q.created_at
          FROM quiz_logs q
          JOIN students s ON s.nisn = q.nisn
          ORDER BY s.kelas, s.no_absen, q.kode_modul
        `;

        const header = 'Kelas,No_Absen,NISN,NIS,Nama,Modul,Skor,Durasi_Detik,Pindah_Tab,Waktu_Kirim';
        const csvRows = rows.map((r) =>
          `"${r.kelas}",${r.no_absen},"${r.nisn}","${r.nis}","${r.nama.replace(/"/g, '""')}","${r.kode_modul}",${r.skor},${r.durasi_detik},${r.pindah_tab},"${r.created_at}"`
        );

        return new Response([header, ...csvRows].join('\n'), {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="jurnal-nilai-asj.csv"',
          },
        });
      }

      return jsonResponse({ ok: true, service: 'ASJ Lab Studio API' });
    } catch (err) {
      return jsonResponse({ error: err.message }, 500);
    }
  },
};
