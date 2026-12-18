import { create } from 'zustand';
import { api, ProgressLog, Student } from '../lib/api';

const STORAGE_KEY = 'asj_v3_student';

interface StudentState {
  activeStudent: Student | null;
  quizzes: ProgressLog[];
  labs: ProgressLog[];
  setStudent: (student: Student | null) => Promise<void>;
  refreshProgress: () => Promise<void>;
  isQuizDone: (kodeModul: string) => ProgressLog | undefined;
  isLabDone: (kodeModul: string) => ProgressLog | undefined;
}

function loadInitialStudent(): Student | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Student) : null;
  } catch {
    return null;
  }
}

export const useStudentStore = create<StudentState>((set, get) => ({
  activeStudent: loadInitialStudent(),
  quizzes: [],
  labs: [],

  setStudent: async (student) => {
    if (student) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(student));
      set({ activeStudent: student });
      await get().refreshProgress();
    } else {
      localStorage.removeItem(STORAGE_KEY);
      set({ activeStudent: null, quizzes: [], labs: [] });
    }
  },

  refreshProgress: async () => {
    const student = get().activeStudent;
    if (!student) return;
    try {
      const data = await api.getProgress(student.nisn);
      set({ quizzes: data.quizzes || [], labs: data.labs || [] });
    } catch {
      // Biarkan state lama bila jaringan gagal
    }
  },

  isQuizDone: (kodeModul) =>
    get().quizzes.find((q) => q.kode_modul.toUpperCase() === kodeModul.toUpperCase()),

  isLabDone: (kodeModul) =>
    get().labs.find((l) => l.kode_modul.toUpperCase() === kodeModul.toUpperCase()),
}));
