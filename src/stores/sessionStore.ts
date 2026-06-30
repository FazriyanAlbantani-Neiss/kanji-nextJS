import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { QuizQuestion, SessionState } from '@/types';
import { sessionStorage } from '@/services/persistence/zustandStorage';

interface SessionActions {
  setQuestion: (question: QuizQuestion | null) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  recordCorrect: () => void;
  recordWrong: () => void;
  setDailyGoal: (goal: number) => void;
  setNewCardsPerSession: (count: number) => void;
  startSession: () => void;
  resetSession: () => void;
  setHydrated: (hydrated: boolean) => void;
}

const defaultSession: SessionState = {
  currentQuestion: null,
  streak: 0,
  longestStreak: 0,
  todayCorrect: 0,
  todayWrong: 0,
  todayAnswered: 0,
  dailyGoal: 20,
  newCardsPerSession: 10,
  startedAt: null,
  isHydrated: false,
};

export const useSessionStore = create<SessionState & SessionActions>()(
  persist(
    (set, get) => ({
      ...defaultSession,

      setQuestion: (question) => set({ currentQuestion: question }),

      incrementStreak: () =>
        set((state) => {
          const newStreak = state.streak + 1;
          const newLongest = Math.max(state.longestStreak, newStreak);
          return { streak: newStreak, longestStreak: newLongest };
        }),

      resetStreak: () => set({ streak: 0 }),

      recordCorrect: () =>
        set((state) => ({
          todayCorrect: state.todayCorrect + 1,
          todayAnswered: state.todayAnswered + 1,
        })),

      recordWrong: () =>
        set((state) => ({
          todayWrong: state.todayWrong + 1,
          todayAnswered: state.todayAnswered + 1,
        })),

      setDailyGoal: (goal) => set({ dailyGoal: goal }),

      setNewCardsPerSession: (count) => set({ newCardsPerSession: count }),

      startSession: () =>
        set({
          startedAt: new Date().toISOString(),
          streak: 0,
          currentQuestion: null,
        }),

      resetSession: () =>
        set({
          ...defaultSession,
          longestStreak: get().longestStreak,
          dailyGoal: get().dailyGoal,
          newCardsPerSession: get().newCardsPerSession,
        }),

      setHydrated: (hydrated) => set({ isHydrated: hydrated }),
    }),
    {
      name: 'session',
      storage: createJSONStorage(() => sessionStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
      partialize: (state) => ({
        currentQuestion: state.currentQuestion,
        streak: state.streak,
        longestStreak: state.longestStreak,
        todayCorrect: state.todayCorrect,
        todayWrong: state.todayWrong,
        todayAnswered: state.todayAnswered,
        dailyGoal: state.dailyGoal,
        newCardsPerSession: state.newCardsPerSession,
        startedAt: state.startedAt,
      }),
    }
  )
);
