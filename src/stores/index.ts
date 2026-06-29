import { create } from 'zustand';
import { Grade } from '../services/gradeConversion';

export interface BoulderEntry {
  id: string;
  grade: Grade;
  normalizedGrade: number | null;
  attempts: number;
  isFlash: boolean;
  isSend: boolean;
  notes?: string;
  date: number;
  gymId?: string;
}

export interface SessionState {
  id: string | null;
  gymId: string | null;
  startTime: number | null;
  boulders: BoulderEntry[];
  isActive: boolean;
}

interface SessionStore {
  currentSession: SessionState;
  recentBoulders: BoulderEntry[];
  setActiveSession: (id: string, gymId?: string) => void;
  addBoulder: (boulder: BoulderEntry) => void;
  closeSession: () => void;
  setGymId: (gymId: string) => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  currentSession: {
    id: null,
    gymId: null,
    startTime: null,
    boulders: [],
    isActive: false,
  },
  recentBoulders: [],

  setActiveSession: (id, gymId) =>
    set({
      currentSession: {
        id,
        gymId: gymId ?? null,
        startTime: Date.now(),
        boulders: [],
        isActive: true,
      },
    }),

  addBoulder: (boulder) =>
    set((state) => ({
      currentSession: {
        ...state.currentSession,
        boulders: [...state.currentSession.boulders, boulder],
      },
      recentBoulders: [boulder, ...state.recentBoulders].slice(0, 100),
    })),

  closeSession: () =>
    set((state) => ({
      currentSession: { ...state.currentSession, isActive: false },
    })),

  setGymId: (gymId) =>
    set((state) => ({
      currentSession: { ...state.currentSession, gymId },
    })),
}));

interface SettingsStore {
  gradeScale: 'vscale' | 'font';
  homeGym: string | null;
  displayName: string;
  hapticEnabled: boolean;
  setGradeScale: (scale: 'vscale' | 'font') => void;
  setHomeGym: (gym: string | null) => void;
  setDisplayName: (name: string) => void;
  setHapticEnabled: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  gradeScale: 'vscale',
  homeGym: null,
  displayName: 'Climber',
  hapticEnabled: true,
  setGradeScale: (scale) => set({ gradeScale: scale }),
  setHomeGym: (gym) => set({ homeGym: gym }),
  setDisplayName: (name) => set({ displayName: name }),
  setHapticEnabled: (enabled) => set({ hapticEnabled: enabled }),
}));
