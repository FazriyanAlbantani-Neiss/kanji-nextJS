'use client';

import { useDashboardStats } from '@/features/dashboard/hooks/useDashboardStats';
import { StatCard } from '@/features/dashboard/components/StatCard';
import { CategoryBreakdown } from '@/features/dashboard/components/CategoryBreakdown';
import {
  Target,
  Flame,
  CheckCircle2,
  XCircle,
  Award,
  BookOpen,
  RotateCcw,
  Sparkles,
  TrendingUp,
  BarChart3,
} from 'lucide-react';

export default function StatsPage() {
  const stats = useDashboardStats();

  return (
    <div className="min-h-[calc(100vh-64px)] bg-canvas py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8">
          <h1 className="text-heading-1 text-ink">Statistics</h1>
          <p className="mt-2 text-subtitle text-slate">
            Track your progress and mastery over time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
            label="Total Correct"
            value={stats.totalCorrect}
            description="All-time correct answers"
            icon={<CheckCircle2 className="w-5 h-5" />}
            tint="mint"
          />
          <StatCard
            label="Total Wrong"
            value={stats.totalWrong}
            description="All-time wrong answers"
            icon={<XCircle className="w-5 h-5" />}
            tint="rose"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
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
              tint="sky"
            />
            <StatCard
              label="Review"
              value={stats.reviewCount}
              description="Cards needing review"
              icon={<RotateCcw className="w-5 h-5" />}
              tint="peach"
            />
            <StatCard
              label="New"
              value={stats.newCount}
              description="Cards not yet introduced"
              icon={<Sparkles className="w-5 h-5" />}
              tint="cream"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Today&apos;s Progress"
            value={`${stats.todayProgress}%`}
            description={`${stats.todayCorrect + stats.todayWrong} / ${stats.todayGoal} answered`}
            icon={<BarChart3 className="w-5 h-5" />}
            tint="mint"
          />
          <StatCard
            label="Today Correct"
            value={stats.todayCorrect}
            description="Correct answers today"
            icon={<CheckCircle2 className="w-5 h-5" />}
            tint="lavender"
          />
          <StatCard
            label="Today Wrong"
            value={stats.todayWrong}
            description="Wrong answers today"
            icon={<XCircle className="w-5 h-5" />}
            tint="rose"
          />
          <StatCard
            label="Total Sessions"
            value={stats.totalSessions}
            description="Completed study sessions"
            icon={<TrendingUp className="w-5 h-5" />}
            tint="gray"
          />
        </div>
      </div>
    </div>
  );
}
