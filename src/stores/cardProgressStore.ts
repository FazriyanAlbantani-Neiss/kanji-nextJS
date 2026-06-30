import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { UserCard, CardStatus } from '@/types';
import { getTotalCardCount } from '@/services/srs/srsEngine';
import { cardProgressStorage } from '@/services/persistence/zustandStorage';
import { initCardProgress } from '@/services/persistence/dexieClient';

interface CardProgressState {
  cards: UserCard[];
  isHydrated: boolean;
  _hasHydrated: boolean;
}

interface CardProgressActions {
  setCards: (cards: UserCard[]) => void;
  initialize: () => Promise<void>;
  updateCard: (cardId: number, updater: (card: UserCard) => UserCard) => void;
  updateCards: (updater: (cards: UserCard[]) => UserCard[]) => void;
  setHydrated: (hydrated: boolean) => void;
}

const defaultCards: UserCard[] = Array.from({ length: getTotalCardCount() }, (_, i) => ({
  cardId: i + 1,
  status: 'NEW' as CardStatus,
  correctCount: 0,
  wrongCount: 0,
  finalTestDelay: 0,
}));

export const useCardProgressStore = create<CardProgressState & CardProgressActions>()(
  persist(
    (set) => ({
      cards: defaultCards,
      isHydrated: false,
      _hasHydrated: false,

      setCards: (cards) => set({ cards }),

      initialize: async () => {
        const total = getTotalCardCount();
        await initCardProgress(total);
        const stored = await cardProgressStorage.getItem('card-progress');
        if (stored) {
          const parsed = JSON.parse(stored) as { state?: { cards?: UserCard[] } };
          if (parsed.state?.cards && parsed.state.cards.length === total) {
            set({ cards: parsed.state.cards, isHydrated: true, _hasHydrated: true });
            return;
          }
        }
        set({ cards: defaultCards, isHydrated: true, _hasHydrated: true });
      },

      updateCard: (cardId, updater) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.cardId === cardId ? updater(card) : card
          ),
        }));
      },

      updateCards: (updater) => {
        set((state) => ({
          cards: updater(state.cards),
        }));
      },

      setHydrated: (hydrated) =>
        set({ isHydrated: hydrated, _hasHydrated: hydrated }),
    }),
    {
      name: 'card-progress',
      storage: createJSONStorage(() => cardProgressStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
      partialize: (state) => ({ cards: state.cards }),
    }
  )
);
