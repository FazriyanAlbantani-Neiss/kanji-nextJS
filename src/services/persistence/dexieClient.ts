import Dexie, { Table } from 'dexie';
import { StoredCardProgress, StoredSession, StatsRecord } from '@/types';

function isIndexedDBAvailable(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}

function checkAvailability(): void {
  if (!isIndexedDBAvailable()) {
    throw new Error('IndexedDB is not available');
  }
}

/**
 * Local IndexedDB schema for the Kanji N3 Quiz app.
 * All user progress persists here automatically.
 */
export class KanjiQuizDB extends Dexie {
  cards!: Table<StoredCardProgress, number>;
  session!: Table<StoredSession, string>;
  stats!: Table<StatsRecord, string>;

  constructor() {
    super('KanjiQuizDB');
    this.version(1).stores({
      cards: 'cardId',
      session: 'key',
      stats: 'key',
    });
  }
}

export const db = new KanjiQuizDB();

/**
 * Initialize card progress if the database is empty.
 */
export async function initCardProgress(totalCards: number): Promise<void> {
  checkAvailability();
  const count = await db.cards.count();
  if (count > 0) return;

  const initialCards: StoredCardProgress[] = Array.from({ length: totalCards }, (_, i) => ({
    cardId: i + 1,
    status: 'NEW',
    correctCount: 0,
    wrongCount: 0,
    finalTestDelay: 0,
  }));

  await db.cards.bulkAdd(initialCards);
}

/**
 * Load all card progress from IndexedDB.
 */
export async function loadCardProgress(): Promise<StoredCardProgress[]> {
  checkAvailability();
  return db.cards.toArray();
}

/**
 * Save a single card progress update.
 */
export async function saveCardProgress(card: StoredCardProgress): Promise<void> {
  checkAvailability();
  await db.cards.put(card);
}

/**
 * Save multiple card progress updates in bulk.
 */
export async function saveCardProgressBulk(cards: StoredCardProgress[]): Promise<void> {
  checkAvailability();
  await db.cards.bulkPut(cards);
}

/**
 * Load the stored session.
 */
export async function loadStoredSession(): Promise<StoredSession | undefined> {
  checkAvailability();
  return db.session.get('current');
}

/**
 * Save the current session.
 */
export async function saveStoredSession(session: StoredSession): Promise<void> {
  checkAvailability();
  await db.session.put(session);
}

/**
 * Load lifetime stats.
 */
export async function loadStats(): Promise<StatsRecord | undefined> {
  checkAvailability();
  return db.stats.get('lifetime');
}

/**
 * Save lifetime stats.
 */
export async function saveStats(stats: StatsRecord): Promise<void> {
  checkAvailability();
  await db.stats.put(stats);
}

/**
 * Reset all progress. Used for settings / debug.
 */
export async function resetAllProgress(totalCards: number): Promise<void> {
  checkAvailability();
  await db.cards.clear();
  await db.session.clear();
  await db.stats.clear();
  await initCardProgress(totalCards);
}
