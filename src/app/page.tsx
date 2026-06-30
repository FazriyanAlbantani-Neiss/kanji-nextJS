'use client';

import { HeroBand } from '@/features/dashboard/components/HeroBand';
import { StatCard } from '@/features/dashboard/components/StatCard';
import { StartSessionCard } from '@/features/dashboard/components/StartSessionCard';
import { CategoryBreakdown } from '@/features/dashboard/components/CategoryBreakdown';
import { useDashboardStats } from '@/features/dashboard/hooks/useDashboardStats';
import {
  Target,
  Flame,
  CheckCircle2,
  Award,
  BookOpen,
  TrendingUp,
} from 'lucide-react';

export default function DashboardPage() {
  const stats = useDashboardStats();

  return (
    <div className="min-h-screen bg-canvas">
      <HeroBand todayProgress={stats.todayProgress} streak={stats.longestStreak} />

      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <StartSessionCard
          todayProgress={stats.todayProgress}
          todayAnswered={stats.todayCorrect + stats.todayWrong}
          dailyGoal={stats.todayGoal}
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Accuracy"
            value={`${stats.accuracy}%`}
            description="Lifetime correct rate"
            icon={<Target className="w-5 h-5" />}
            tint="lavender"
          />
          <StatCard
            label="Longest Streak"
            value={stats.longestStreak}
            description="Best consecutive correct"
            icon={<Flame className="w-5 h-5" />}
            tint="peach"
          />
          <StatCard
            label="Today&apos;s Progress"
            value={`${stats.todayProgress}%`}
            description={`${stats.todayCorrect + stats.todayWrong} / ${stats.todayGoal} answered`}
            icon={<CheckCircle2 className="w-5 h-5" />}
            tint="mint"
          />
          <StatCard
            label="Total Sessions"
            value={stats.totalSessions}
            description="Completed study sessions"
            icon={<TrendingUp className="w-5 h-5" />}
            tint="sky"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <CategoryBreakdown
              masteredCount={stats.masteredCount}
              learningCount={stats.learningCount}
              reviewCount={stats.reviewCount}
              waitFinalTestCount={stats.waitFinalTestCount}
              newCount={stats.newCount}
              totalCards={stats.totalCards}
            />
          </div>
          <div className="space-y-4">
            <StatCard
              label="Mastered"
              value={stats.masteredCount}
              description="Cards fully learned"
              icon={<Award className="w-5 h-5" />}
              tint="yellow"
            />
            <StatCard
              label="Learning"
              value={stats.learningCount}
              description="Cards in active review"
              icon={<BookOpen className="w-5 h-5" />}
              tint="rose"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
