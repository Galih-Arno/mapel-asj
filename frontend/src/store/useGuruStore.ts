import { create } from 'zustand';
import { api, GuruDashboardData, KELAS_LIST } from '../lib/api';

const TOKEN_KEY = 'asj_v3_guru_token';

interface GuruState {
  token: string;
  kelas: string;
  loading: boolean;
  error: string | null;
  data: GuruDashboardData | null;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  setKelas: (kelas: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export const useGuruStore = create<GuruState>((set, get) => ({
  token: sessionStorage.getItem(TOKEN_KEY) || '',
  kelas: KELAS_LIST[0],
  loading: false,
  error: null,
  data: null,

  login: async (password) => {
    set({ error: null, loading: true });
    try {
      const res = await api.guruLogin(password);
      if (!res.ok || !res.token) {
        set({ error: 'Password guru salah.', loading: false });
        return false;
      }
      sessionStorage.setItem(TOKEN_KEY, res.token);
      set({ token: res.token, loading: false });
      await get().refresh();
      return true;
    } catch (e) {
      set({ error: (e as Error).message || 'Gagal login.', loading: false });
      return false;
    }
  },

  logout: () => {
    sessionStorage.removeItem(TOKEN_KEY);
    set({ token: '', data: null, error: null });
  },

  setKelas: async (kelas) => {
    set({ kelas });
    await get().refresh();
  },

  refresh: async () => {
    const { token, kelas } = get();
    if (!token) return;
    set({ loading: true, error: null });
    try {
      const data = await api.guruDashboard(kelas, token);
      set({ data, loading: false });
    } catch (e) {
      set({ error: (e as Error).message || 'Gagal memuat data.', loading: false });
    }
  },
}));
