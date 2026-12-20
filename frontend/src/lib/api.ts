import { getDeviceId } from './deviceId';
export const API_BASE = 'https://asj-lab-api.mapel-asj.workers.dev';
export const KELAS_LIST = ['XI TJKT 1', 'XI TJKT 2', 'XII TJKT 1', 'XII TJKT 2'] as const;

export interface Student {
  nisn: string;
  nis?: string;
  no_absen: number;
  nama: string;
  kelas: string;
}

export interface ModuleItem {
  kode_modul: string;
  tingkat: string;
  semester: number;
  judul: string;
  tp_kode: string;
  lingkup_materi: string;
  urutan: number;
  is_unlocked: boolean;
}

export interface QuizQuestionPublic {
  id: number;
  q: string;
  options: string[];
}

export interface ReflectionLog {
  nisn?: string;
  kode_modul: string;
  jawaban_esai: string;
  created_at?: string;
  skor_indikatif?: number;
  label_indikatif?: string;
  kata_kunci_cocok?: number;
  kata_kunci_total?: number;
  device_id?: string | null;
}

export interface ProgressLog {
  kode_modul: string;
  skor: number;
  created_at?: string;
}

export interface GuruDashboardData {
  kelas: string;
  students: Student[];
  modules?: ModuleItem[];
  quizLogs: { nisn: string; kode_modul: string; skor: number; durasi_detik?: number; pindah_tab?: number; device_id?: string | null }[];
  labLogs: { nisn: string; kode_modul: string; skor: number; device_id?: string | null }[];
  manualGrades: { nisn: string; kode_tp: string; nilai: number }[];
  reflections?: ReflectionLog[];
}

async function reqJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || `HTTP ${res.status}`);
  }
  return data as T;
}

export const api = {
  getStudents: (kelas: string) =>
    reqJson<{ kelas: string; students: Student[] }>(`/api/students?kelas=${encodeURIComponent(kelas)}`),

  getModules: (kelas: string) =>
    reqJson<{ kelas: string; modules: ModuleItem[] }>(`/api/modules?kelas=${encodeURIComponent(kelas)}`),

  getProgress: (nisn: string) =>
    reqJson<{ nisn: string; quizzes: ProgressLog[]; labs: ProgressLog[]; reflections?: ReflectionLog[] }>(
      `/api/student/progress?nisn=${encodeURIComponent(nisn)}`,
    ),

  getQuiz: (kodeModul: string) =>
    reqJson<{ kode_modul: string; questions: QuizQuestionPublic[] }>(
      `/api/quiz/${encodeURIComponent(kodeModul)}`,
    ),

  submitQuiz: (payload: {
    nisn: string;
    kode_modul: string;
    answers: number[];
    durasi_detik: number;
    pindah_tab: number;
  }) =>
    reqJson<{ status: 'saved' | 'duplicate'; skor: number; message: string }>('/api/submit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitReflection: (payload: {
    nisn: string;
    kode_modul: string;
    jawaban_esai: string;
  }) =>
    reqJson<{ status: string; message: string }>('/api/reflection-submit', {
      method: 'POST',
      body: JSON.stringify({ ...payload, device_id: getDeviceId() }),
    }),

  submitLab: (payload: {
    nisn: string;
    kode_modul: string;
    skor: number;
    misi_selesai: string[];
  }) =>
    reqJson<{ status: 'saved' | 'duplicate'; skor: number; message: string }>('/api/lab-submit', {
      method: 'POST',
      body: JSON.stringify({ ...payload, device_id: getDeviceId() }),
    }),

  guruLogin: (password: string) =>
    reqJson<{ ok: boolean; token: string }>('/api/guru/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  guruDashboard: (kelas: string, token: string) =>
    reqJson<GuruDashboardData>(`/api/guru/dashboard?kelas=${encodeURIComponent(kelas)}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  guruSetModuleAccess: (
    payload: { kelas: string; kode_modul: string; is_unlocked: boolean },
    token: string,
  ) =>
    reqJson<{ ok: boolean }>('/api/guru/module-access', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),

  guruManualGrade: (
    payload: { nisn: string; kode_tp: string; nilai: number },
    token: string,
  ) =>
    reqJson<{ ok: boolean }>('/api/guru/manual-grade', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),

  guruResetAttempt: (payload: { nisn: string; kode_modul: string }, token: string) =>
    reqJson<{ ok: boolean }>('/api/guru/reset-attempt', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),

  guruResetLab: (payload: { nisn: string; kode_modul: string }, token: string) =>
    reqJson<{ ok: boolean }>('/api/guru/reset-lab', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),

  guruResetReflection: (payload: { nisn: string; kode_modul: string }, token: string) =>
    reqJson<{ ok: boolean }>('/api/guru/reset-reflection', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),

  exportCsv: async (kelas: string, token: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/api/export-csv?kelas=${encodeURIComponent(kelas)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error(`Gagal ekspor CSV (HTTP ${res.status})`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jurnal-nilai-${kelas.toLowerCase().replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
};
