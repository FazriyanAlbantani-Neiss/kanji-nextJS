'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Play } from 'lucide-react';

interface StartSessionCardProps {
  todayProgress: number;
  todayAnswered: number;
  dailyGoal: number;
}

export function StartSessionCard({
  todayProgress,
  todayAnswered,
  dailyGoal,
}: StartSessionCardProps) {
  return (
    <Card className="rounded-xl p-6 border border-hairline bg-card-tint-yellow-bold">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-heading-5 text-charcoal">Ready to practice?</h3>
          <p className="mt-1 text-body-md text-slate">
            You&apos;ve answered {todayAnswered} of {dailyGoal} questions today.
          </p>
        </div>
        <Link
          href="/session"
          className="inline-flex items-center justify-center h-11 px-6 rounded-md text-button-md bg-primary text-on-primary hover:bg-primary-pressed shadow-card transition-colors"
        >
          <Play className="w-4 h-4 mr-2" />
          {todayProgress >= 100 ? 'Continue Session' : 'Start Session'}
        </Link>
      </div>
    </Card>
  );
}
