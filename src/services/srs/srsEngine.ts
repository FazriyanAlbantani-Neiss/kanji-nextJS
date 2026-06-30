import { Card, UserCard, QuizQuestion, QuestionMode } from '@/types';
import { getCardById, getCards } from '@/services/cardsLoader';

const REVIEW_WEIGHT = 0.75;
const FINAL_TEST_WEIGHT = 0.2;
const MASTERED_TEST_WEIGHT = 0.05;
const LEARNING_THRESHOLD = 5;
const FINAL_TEST_DELAY_MIN = 3;
const FINAL_TEST_DELAY_MAX = 4;

/**
 * Create a new UserCard for a freshly introduced card.
 */
export function createNewUserCard(cardId: number): UserCard {
  return {
    cardId,
    status: 'LEARNING',
    correctCount: 0,
    wrongCount: 0,
    finalTestDelay: 0,
  };
}

/**
 * Pick a random sentence from the card and replace 【kanji】 with （kanji）.
 */
export function buildReviewSentence(card: Card): string {
  const sentence = card.questions[Math.floor(Math.random() * card.questions.length)];
  return sentence.replace(/【/g, '（').replace(/】/g, '）');
}

/**
 * Build an ABCD choice array for a review question.
 * The correct answer is inserted at a random position.
 */
export function buildReviewOptions(card: Card): { options: string[]; correctIndex: number } {
  const options = [...card.choices];
  const correctIndex = Math.floor(Math.random() * (options.length + 1));
  options.splice(correctIndex, 0, card.hiragana);
  return { options, correctIndex };
}

/**
 * Pick the next question mode based on weighted random distribution.
 */
export function pickQuestionMode(
  learningCount: number,
  reviewCount: number,
  waitFinalTestCount: number,
  masteredCount: number
): QuestionMode {
  const availableModes: { mode: QuestionMode; weight: number }[] = [];

  if (learningCount + reviewCount > 0) {
    availableModes.push({ mode: 'REVIEW', weight: REVIEW_WEIGHT });
  }
  if (waitFinalTestCount > 0) {
    availableModes.push({ mode: 'FINAL_TEST', weight: FINAL_TEST_WEIGHT });
  }
  if (masteredCount > 0) {
    availableModes.push({ mode: 'MASTERED_TEST', weight: MASTERED_TEST_WEIGHT });
  }

  if (availableModes.length === 0) {
    return 'REVIEW';
  }

  const totalWeight = availableModes.reduce((sum, m) => sum + m.weight, 0);
  let random = Math.random() * totalWeight;

  for (const { mode, weight } of availableModes) {
    random -= weight;
    if (random <= 0) {
      return mode;
    }
  }

  return availableModes[availableModes.length - 1].mode;
}

/**
 * Select a card for review mode.
 */
export function selectReviewCard(cards: UserCard[]): UserCard | undefined {
  const pool = cards.filter(
    (c) => c.status === 'LEARNING' || c.status === 'REVIEW'
  );
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Select a card for final test mode (delay must be 0).
 */
export function selectFinalTestCard(cards: UserCard[]): UserCard | undefined {
  const pool = cards.filter((c) => c.status === 'WAIT_FINAL_TEST' && c.finalTestDelay === 0);
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Select a card for mastered test mode.
 */
export function selectMasteredTestCard(cards: UserCard[]): UserCard | undefined {
  const pool = cards.filter((c) => c.status === 'MASTERED');
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Build a QuizQuestion for the given user card.
 */
export function buildQuizQuestion(cardId: number, mode: QuestionMode): QuizQuestion | null {
  const card = getCardById(cardId);
  if (!card) return null;

  const base = {
    cardId: card.id,
    mode,
    kanji: card.kanji,
    hiragana: card.hiragana,
    meaning: card.meanings,
  };

  if (mode === 'REVIEW') {
    const sentence = buildReviewSentence(card);
    const { options, correctIndex } = buildReviewOptions(card);
    return {
      ...base,
      sentence,
      options,
      correctOptionIndex: correctIndex,
    };
  }

  return base;
}

/**
 * Decrement final test delays for all WAIT_FINAL_TEST cards.
 */
export function decrementFinalTestDelays(cards: UserCard[]): UserCard[] {
  return cards.map((card) => {
    if (card.status === 'WAIT_FINAL_TEST' && card.finalTestDelay > 0) {
      return { ...card, finalTestDelay: card.finalTestDelay - 1 };
    }
    return card;
  });
}

/**
 * Introduce a batch of NEW cards into LEARNING state.
 */
export function introduceNewCards(cards: UserCard[], count: number): UserCard[] {
  const newCards = cards.filter((c) => c.status === 'NEW');
  const toIntroduce = newCards.slice(0, count);

  if (toIntroduce.length === 0) return cards;

  const introducedIds = new Set(toIntroduce.map((c) => c.cardId));

  return cards.map((card) => {
    if (introducedIds.has(card.cardId)) {
      return createNewUserCard(card.cardId);
    }
    return card;
  });
}

/**
 * Apply the answer result to a user card.
 */
export function applyAnswer(
  card: UserCard,
  mode: QuestionMode,
  correct: boolean
): UserCard {
  const next = { ...card };

  if (mode === 'REVIEW') {
    if (correct) {
      next.correctCount += 1;
      if (next.status === 'LEARNING' && next.correctCount >= LEARNING_THRESHOLD) {
        next.status = 'WAIT_FINAL_TEST';
        next.finalTestDelay =
          FINAL_TEST_DELAY_MIN + Math.floor(Math.random() * (FINAL_TEST_DELAY_MAX - FINAL_TEST_DELAY_MIN + 1));
      }
    } else {
      next.wrongCount += 1;
    }
    return next;
  }

  if (mode === 'FINAL_TEST') {
    if (correct) {
      next.status = 'MASTERED';
    } else {
      next.status = 'LEARNING';
      next.correctCount = 0;
      next.wrongCount = 0;
      next.finalTestDelay = 0;
    }
    return next;
  }

  if (mode === 'MASTERED_TEST') {
    if (correct) {
      // stay MASTERED
    } else {
      next.status = 'REVIEW';
      next.correctCount = 0;
      next.wrongCount = 0;
    }
    return next;
  }

  return next;
}

/**
 * Generate the next quiz question from the current user cards.
 */
export function generateNextQuestion(
  cards: UserCard[],
  introduceBatch: number = 0
): { question: QuizQuestion | null; updatedCards: UserCard[] } {
  let updatedCards = [...cards];

  // Introduce new cards if requested
  if (introduceBatch > 0) {
    updatedCards = introduceNewCards(updatedCards, introduceBatch);
  }

  // Decrement delays
  updatedCards = decrementFinalTestDelays(updatedCards);

  const counts = {
    learning: updatedCards.filter((c) => c.status === 'LEARNING').length,
    review: updatedCards.filter((c) => c.status === 'REVIEW').length,
    waitFinalTest: updatedCards.filter((c) => c.status === 'WAIT_FINAL_TEST').length,
    mastered: updatedCards.filter((c) => c.status === 'MASTERED').length,
  };

  const mode = pickQuestionMode(
    counts.learning,
    counts.review,
    counts.waitFinalTest,
    counts.mastered
  );

  let selectedCard: UserCard | undefined;
  if (mode === 'REVIEW') {
    selectedCard = selectReviewCard(updatedCards);
  } else if (mode === 'FINAL_TEST') {
    selectedCard = selectFinalTestCard(updatedCards);
  } else if (mode === 'MASTERED_TEST') {
    selectedCard = selectMasteredTestCard(updatedCards);
  }

  if (!selectedCard) {
    // Fallback: try any available card
    selectedCard = selectReviewCard(updatedCards) ||
      selectFinalTestCard(updatedCards) ||
      selectMasteredTestCard(updatedCards);
  }

  if (!selectedCard) {
    return { question: null, updatedCards };
  }

  const question = buildQuizQuestion(selectedCard.cardId, mode);
  return { question, updatedCards };
}

/**
 * Check if all cards are mastered.
 */
export function allCardsMastered(cards: UserCard[]): boolean {
  return cards.length > 0 && cards.every((c) => c.status === 'MASTERED');
}

/**
 * Count cards by status.
 */
export function countByStatus(cards: UserCard[]) {
  return {
    new: cards.filter((c) => c.status === 'NEW').length,
    learning: cards.filter((c) => c.status === 'LEARNING').length,
    review: cards.filter((c) => c.status === 'REVIEW').length,
    waitFinalTest: cards.filter((c) => c.status === 'WAIT_FINAL_TEST').length,
    mastered: cards.filter((c) => c.status === 'MASTERED').length,
  };
}

/**
 * Get total number of cards in the dataset.
 */
export function getTotalCardCount(): number {
  return getCards().length;
}
