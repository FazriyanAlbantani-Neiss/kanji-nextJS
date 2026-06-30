import { useMemo } from 'react';
import { AppStats } from '@/types';
import { useCardProgressStore } from '@/stores/cardProgressStore';
import { useSessionStore } from '@/stores/sessionStore';
import { useStatsStore } from '@/stores/statsStore';
import { countByStatus } from '@/services/srs/srsEngine';

export function useDashboardStats(): AppStats {
  const cards = useCardProgressStore((state) => state.cards);

  const todayCorrect = useSessionStore((state) => state.todayCorrect);
  const todayWrong = useSessionStore((state) => state.todayWrong);
  const todayAnswered = useSessionStore((state) => state.todayAnswered);
  const dailyGoal = useSessionStore((state) => state.dailyGoal);

  const longestStreak = useStatsStore((state) => state.longestStreak);
  const totalCorrect = useStatsStore((state) => state.totalCorrect);
  const totalWrong = useStatsStore((state) => state.totalWrong);
  const totalSessions = useStatsStore((state) => state.totalSessions);

  return useMemo(() => {
    const counts = countByStatus(cards);
    const totalAnswered = totalCorrect + totalWrong;
    const wrongCount = cards.reduce((sum, card) => sum + card.wrongCount, 0);

    return {
      accuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
      longestStreak,
      todayProgress: Math.min(100, Math.round((todayAnswered / dailyGoal) * 100)),
      todayGoal: dailyGoal,
      masteredCount: counts.mastered,
      reviewCount: counts.review + counts.waitFinalTest,
      learningCount: counts.learning,
      waitFinalTestCount: counts.waitFinalTest,
      wrongCount,
      newCount: counts.new,
      totalCards: cards.length,
      todayCorrect,
      todayWrong,
      totalCorrect,
      totalWrong,
      totalSessions,
    } as AppStats;
  }, [
    cards,
    totalCorrect,
    totalWrong,
    longestStreak,
    todayAnswered,
    dailyGoal,
    todayCorrect,
    todayWrong,
    totalSessions,
  ]);
}
