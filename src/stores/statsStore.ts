import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { StatsRecord } from '@/types';
import { statsStorage } from '@/services/persistence/zustandStorage';

interface StatsState extends StatsRecord {
  isHydrated: boolean;
}

interface StatsActions {
  recordCorrect: () => void;
  recordWrong: () => void;
  recordSession: () => void;
  updateLongestStreak: (streak: number) => void;
  resetStats: () => void;
  setHydrated: (hydrated: boolean) => void;
}

const defaultStats: StatsRecord = {
  key: 'lifetime',
  longestStreak: 0,
  totalSessions: 0,
  totalCorrect: 0,
  totalWrong: 0,
  lastResetDate: new Date().toISOString().split('T')[0],
};

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export const useStatsStore = create<StatsState & StatsActions>()(
  persist(
    (set) => ({
      ...defaultStats,
      isHydrated: false,

      recordCorrect: () =>
        set((state) => ({
          totalCorrect: state.totalCorrect + 1,
        })),

      recordWrong: () =>
        set((state) => ({
          totalWrong: state.totalWrong + 1,
        })),

      recordSession: () =>
        set((state) => ({
          totalSessions: state.totalSessions + 1,
        })),

      updateLongestStreak: (streak) =>
        set((state) => ({
          longestStreak: Math.max(state.longestStreak, streak),
        })),

      resetStats: () =>
        set({
          ...defaultStats,
          lastResetDate: getTodayDate(),
        }),

      setHydrated: (hydrated) => set({ isHydrated: hydrated }),
    }),
    {
      name: 'stats',
      storage: createJSONStorage(() => statsStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
      partialize: (state) => ({
        key: state.key,
        longestStreak: state.longestStreak,
        totalSessions: state.totalSessions,
        totalCorrect: state.totalCorrect,
        totalWrong: state.totalWrong,
        lastResetDate: state.lastResetDate,
      }),
    }
  )
);
