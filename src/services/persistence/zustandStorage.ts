import { StateStorage } from 'zustand/middleware';
import {
  db,
  loadCardProgress,
  saveCardProgressBulk,
  loadStoredSession,
  saveStoredSession,
  loadStats,
  saveStats,
} from './dexieClient';
import { StoredCardProgress, StoredSession, StatsRecord } from '@/types';

/**
 * Zustand storage adapter backed by Dexie IndexedDB for card progress.
 */
export const cardProgressStorage: StateStorage = {
  getItem: async (): Promise<string | null> => {
    try {
      await db.open();
      const cards = await loadCardProgress();
      return JSON.stringify({ state: { cards }, version: 0 });
    } catch {
      return null;
    }
  },
  setItem: async (_: string, value: string): Promise<void> => {
    try {
      const parsed = JSON.parse(value) as {
        state?: { cards?: StoredCardProgress[] };
        version?: number;
      };
      const cards = parsed.state?.cards;
      if (cards && cards.length > 0) {
        await saveCardProgressBulk(cards);
      }
    } catch {
      // IndexedDB not available; state stays in memory only.
    }
  },
  removeItem: async (): Promise<void> => {
    try {
      await db.cards.clear();
    } catch {
      // IndexedDB not available.
    }
  },
};

/**
 * Zustand storage adapter for the current session.
 */
export const sessionStorage: StateStorage = {
  getItem: async (): Promise<string | null> => {
    try {
      await db.open();
      const session = await loadStoredSession();
      if (!session) return null;
      return JSON.stringify({ state: session, version: 0 });
    } catch {
      return null;
    }
  },
  setItem: async (_: string, value: string): Promise<void> => {
    try {
      const parsed = JSON.parse(value) as {
        state?: StoredSession;
        version?: number;
      };
      if (parsed.state) {
        await saveStoredSession({ ...parsed.state, key: 'current' });
      }
    } catch {
      // IndexedDB not available.
    }
  },
  removeItem: async (): Promise<void> => {
    try {
      await db.session.clear();
    } catch {
      // IndexedDB not available.
    }
  },
};

/**
 * Zustand storage adapter for lifetime stats.
 */
export const statsStorage: StateStorage = {
  getItem: async (): Promise<string | null> => {
    try {
      await db.open();
      const stats = await loadStats();
      if (!stats) return null;
      return JSON.stringify({ state: stats, version: 0 });
    } catch {
      return null;
    }
  },
  setItem: async (_: string, value: string): Promise<void> => {
    try {
      const parsed = JSON.parse(value) as {
        state?: StatsRecord;
        version?: number;
      };
      if (parsed.state) {
        await saveStats({ ...parsed.state, key: 'lifetime' });
      }
    } catch {
      // IndexedDB not available.
    }
  },
  removeItem: async (): Promise<void> => {
    try {
      await db.stats.clear();
    } catch {
      // IndexedDB not available.
    }
  },
};
