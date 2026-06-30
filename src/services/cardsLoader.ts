import { Card } from '@/types';
import cardsData from '@/data/cards.json';

/**
 * Load and validate the merged dataset.
 * The dataset is embedded at build time from kanji-n3/dataset/.
 */
export function loadCards(): Card[] {
  const raw = cardsData as unknown[];

  if (!Array.isArray(raw)) {
    throw new Error('Dataset is not an array');
  }

  const cards: Card[] = raw.map((item, index) => {
    const card = item as Partial<Card>;

    if (typeof card.id !== 'number') {
      throw new Error(`Card at index ${index} has invalid id`);
    }
    if (typeof card.kanji !== 'string' || card.kanji.length === 0) {
      throw new Error(`Card ${card.id} has invalid kanji`);
    }
    if (typeof card.hiragana !== 'string' || card.hiragana.length === 0) {
      throw new Error(`Card ${card.id} has invalid hiragana`);
    }
    if (typeof card.meanings !== 'string' || card.meanings.length === 0) {
      throw new Error(`Card ${card.id} has invalid meanings`);
    }
    if (!Array.isArray(card.questions) || card.questions.length !== 3) {
      throw new Error(`Card ${card.id} must have exactly 3 questions`);
    }
    if (!Array.isArray(card.choices) || card.choices.length !== 3) {
      throw new Error(`Card ${card.id} must have exactly 3 choices`);
    }
    if (card.choices.includes(card.hiragana)) {
      throw new Error(`Card ${card.id} has correct answer in choices`);
    }

    return {
      id: card.id,
      kanji: card.kanji,
      hiragana: card.hiragana,
      meanings: card.meanings,
      questions: card.questions,
      choices: card.choices,
    } as Card;
  });

  return cards;
}

/**
 * Singleton cache for the loaded cards.
 */
let cardsCache: Card[] | null = null;

export function getCards(): Card[] {
  if (cardsCache === null) {
    cardsCache = loadCards();
  }
  return cardsCache;
}

export function getCardById(id: number): Card | undefined {
  return getCards().find((card) => card.id === id);
}
