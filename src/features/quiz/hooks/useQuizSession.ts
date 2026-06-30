import { useCallback, useEffect, useState } from 'react';
import { AnswerResult, QuestionMode, QuizQuestion } from '@/types';
import {
  applyAnswer,
  generateNextQuestion,
} from '@/services/srs/srsEngine';
import { useCardProgressStore } from '@/stores/cardProgressStore';
import { useSessionStore } from '@/stores/sessionStore';
import { useStatsStore } from '@/stores/statsStore';

interface UseQuizSessionReturn {
  question: QuizQuestion | null;
  isLoading: boolean;
  answer: (input: string) => AnswerResult | null;
  skip: () => void;
  progress: {
    todayAnswered: number;
    dailyGoal: number;
    streak: number;
  };
}

function normalizeAnswer(input: string): string {
  return input.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isCorrectForMode(
  question: QuizQuestion,
  mode: QuestionMode,
  input: string
): boolean {
  const normalized = normalizeAnswer(input);

  if (mode === 'REVIEW') {
    const options = question.options ?? [];
    const correctIndex = question.correctOptionIndex ?? -1;
    return normalized === options[correctIndex]?.toLowerCase();
  }

  // FINAL_TEST and MASTERED_TEST require both hiragana and meaning, separated by |
  const parts = normalized.split('|').map((p) => p.trim());
  const hiraganaInput = parts[0] ?? '';
  const meaningInput = parts[1] ?? '';

  if (!hiraganaInput) return false;

  const hiraganaCorrect = normalizeAnswer(question.hiragana) === hiraganaInput;

  const meaningCorrect = meaningInput
    ? normalizeAnswer(question.meaning)
        .split(/[,;]/)
        .some((m) => {
          const meaning = m.trim();
          return (
            meaning.includes(meaningInput) ||
            meaningInput.includes(meaning)
          );
        })
    : true;

  return hiraganaCorrect && meaningCorrect;
}

export function useQuizSession(): UseQuizSessionReturn {
  const isHydrated = useCardProgressStore((state) => state.isHydrated);
  const currentQuestion = useSessionStore((state) => state.currentQuestion);
  const setQuestion = useSessionStore((state) => state.setQuestion);
  const incrementStreak = useSessionStore((state) => state.incrementStreak);
  const resetStreak = useSessionStore((state) => state.resetStreak);
  const recordCorrect = useSessionStore((state) => state.recordCorrect);
  const recordWrong = useSessionStore((state) => state.recordWrong);
  const startSession = useSessionStore((state) => state.startSession);
  const newCardsPerSession = useSessionStore((state) => state.newCardsPerSession);
  const dailyGoal = useSessionStore((state) => state.dailyGoal);
  const todayAnswered = useSessionStore((state) => state.todayAnswered);
  const streak = useSessionStore((state) => state.streak);
  const startedAt = useSessionStore((state) => state.startedAt);

  const statsRecordCorrect = useStatsStore((state) => state.recordCorrect);
  const statsRecordWrong = useStatsStore((state) => state.recordWrong);
  const statsUpdateLongestStreak = useStatsStore((state) => state.updateLongestStreak);
  const statsRecordSession = useStatsStore((state) => state.recordSession);

  const [isLoading, setIsLoading] = useState(true);

  const advance = useCallback(() => {
    const cards = useCardProgressStore.getState().cards;
    const isFirstQuestion = !startedAt;

    const { question, updatedCards } = generateNextQuestion(
      cards,
      isFirstQuestion ? newCardsPerSession : 0
    );

    useCardProgressStore.getState().setCards(updatedCards);
    setQuestion(question);

    if (isFirstQuestion) {
      startSession();
      statsRecordSession();
    }
  }, [newCardsPerSession, setQuestion, startSession, startedAt, statsRecordSession]);

  useEffect(() => {
    if (!isHydrated) return;

    if (!currentQuestion) {
      advance();
    }
    setIsLoading(false);
  }, [isHydrated, currentQuestion, advance]);

  const answer = useCallback(
    (input: string): AnswerResult | null => {
      if (!currentQuestion) return null;

      const cards = useCardProgressStore.getState().cards;
      const card = cards.find((c) => c.cardId === currentQuestion.cardId);
      if (!card) return null;

      const correct = isCorrectForMode(currentQuestion, currentQuestion.mode, input);
      const previousStatus = card.status;
      const nextCard = applyAnswer(card, currentQuestion.mode, correct);

      useCardProgressStore.getState().updateCards((prev) =>
        prev.map((c) => (c.cardId === currentQuestion.cardId ? nextCard : c))
      );

      if (correct) {
        incrementStreak();
        recordCorrect();
        statsRecordCorrect();
      } else {
        resetStreak();
        recordWrong();
        statsRecordWrong();
      }

      const currentStreak = useSessionStore.getState().streak;
      statsUpdateLongestStreak(currentStreak);

      const result: AnswerResult = {
        correct,
        cardId: currentQuestion.cardId,
        mode: currentQuestion.mode,
        previousStatus,
        nextStatus: nextCard.status,
      };

      setTimeout(() => {
        advance();
      }, 400);

      return result;
    },
    [
      currentQuestion,
      incrementStreak,
      resetStreak,
      recordCorrect,
      recordWrong,
      statsRecordCorrect,
      statsRecordWrong,
      statsUpdateLongestStreak,
      advance,
    ]
  );

  const skip = useCallback(() => {
    if (!currentQuestion) return;
    resetStreak();
    recordWrong();
    statsRecordWrong();
    setTimeout(() => advance(), 200);
  }, [currentQuestion, resetStreak, recordWrong, statsRecordWrong, advance]);

  return {
    question: currentQuestion,
    isLoading,
    answer,
    skip,
    progress: {
      todayAnswered,
      dailyGoal,
      streak,
    },
  };
}
