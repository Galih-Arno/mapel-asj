import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { neon } from '@neondatabase/serverless';

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('ERROR: DATABASE_URL belum disetel.');
  process.exit(1);
}

const sql = neon(dbUrl);
const migrationsDir = new URL('./migrations/', import.meta.url);
const files = readdirSync(migrationsDir)
  .filter((f) => f.endsWith('.sql'))
  .sort();

for (const file of files) {
  console.log(`\n=== Menjalankan migrasi: ${file} ===`);
  const rawSql = readFileSync(new URL(file, migrationsDir), 'utf-8');
  const statements = rawSql
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.split('\n').every((line) => line.trim().startsWith('--') || line.trim() === ''));

  for (const stmt of statements) {
    await sql(stmt);
  }
  console.log(`Selesai: ${file} (${statements.length} query)`);
}

const counts = await sql`
  SELECT 'students' AS tabel, COUNT(*)::int AS jumlah FROM students
  UNION ALL SELECT 'modules', COUNT(*)::int FROM modules
  UNION ALL SELECT 'class_module_access', COUNT(*)::int FROM class_module_access
  UNION ALL SELECT 'quiz_logs', COUNT(*)::int FROM quiz_logs
  UNION ALL SELECT 'teacher_grades', COUNT(*)::int FROM teacher_grades
`;

console.table(counts);
console.log('Semua migrasi selesai!');
