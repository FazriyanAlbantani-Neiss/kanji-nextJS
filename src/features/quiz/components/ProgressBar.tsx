'use client';

import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  current: number;
  goal: number;
  streak: number;
}

export function ProgressBar({ current, goal, streak }: ProgressBarProps) {
  const percentage = Math.min(100, Math.round((current / goal) * 100));

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-body-sm">
        <span className="text-slate">
          Today: <span className="text-ink font-medium">{current}</span> / {goal}
        </span>
        <span className="text-slate">
          Streak: <span className="text-ink font-medium">{streak}</span>
        </span>
      </div>
      <Progress value={percentage} className="h-2 bg-surface-soft" />
    </div>
  );
}
