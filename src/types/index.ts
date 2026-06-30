/**
 * Raw card from the dataset (immutable).
 */
export interface Card {
  id: number;
  kanji: string;
  hiragana: string;
  meanings: string;
  questions: string[];
  choices: string[];
}

/**
 * SRS state values.
 */
export type CardStatus = 'NEW' | 'LEARNING' | 'REVIEW' | 'WAIT_FINAL_TEST' | 'MASTERED';

/**
 * User progress for a single card.
 */
export interface UserCard {
  cardId: number;
  status: CardStatus;
  correctCount: number;
  wrongCount: number;
  finalTestDelay: number;
}

/**
 * Question modes during a session.
 */
export type QuestionMode = 'REVIEW' | 'FINAL_TEST' | 'MASTERED_TEST';

/**
 * A prepared question ready for the UI.
 */
export interface QuizQuestion {
  cardId: number;
  mode: QuestionMode;
  kanji: string;
  hiragana: string;
  meaning: string;
  sentence?: string;
  options?: string[];
  correctOptionIndex?: number;
}

/**
 * Result of a single answer.
 */
export interface AnswerResult {
  correct: boolean;
  cardId: number;
  mode: QuestionMode;
  previousStatus: CardStatus;
  nextStatus: CardStatus;
}

/**
 * Aggregated statistics for the dashboard.
 */
export interface AppStats {
  accuracy: number;
  longestStreak: number;
  todayProgress: number;
  todayGoal: number;
  masteredCount: number;
  reviewCount: number;
  learningCount: number;
  waitFinalTestCount: number;
  wrongCount: number;
  newCount: number;
  totalCards: number;
  todayCorrect: number;
  todayWrong: number;
  totalCorrect: number;
  totalWrong: number;
  totalSessions: number;
}

/**
 * Session state stored in Zustand + IndexedDB.
 */
export interface SessionState {
  currentQuestion: QuizQuestion | null;
  streak: number;
  longestStreak: number;
  todayCorrect: number;
  todayWrong: number;
  todayAnswered: number;
  dailyGoal: number;
  newCardsPerSession: number;
  startedAt: string | null;
  isHydrated: boolean;
}

/**
 * Lifetime stats stored in IndexedDB.
 */
export interface StatsRecord {
  key: string;
  longestStreak: number;
  totalSessions: number;
  totalCorrect: number;
  totalWrong: number;
  lastResetDate: string;
}

/**
 * Dexie stored card progress.
 */
export interface StoredCardProgress {
  cardId: number;
  status: CardStatus;
  correctCount: number;
  wrongCount: number;
  finalTestDelay: number;
}

/**
 * Dexie stored session.
 */
export interface StoredSession {
  key: string;
  currentQuestion: QuizQuestion | null;
  streak: number;
  longestStreak: number;
  todayCorrect: number;
  todayWrong: number;
  todayAnswered: number;
  dailyGoal: number;
  newCardsPerSession: number;
  startedAt: string | null;
}
