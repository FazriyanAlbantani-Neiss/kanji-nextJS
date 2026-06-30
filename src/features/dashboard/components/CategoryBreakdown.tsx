'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Award, BookOpen, RotateCcw, Sparkles, Clock } from 'lucide-react';

interface CategoryBreakdownProps {
  masteredCount: number;
  learningCount: number;
  reviewCount: number;
  waitFinalTestCount: number;
  newCount: number;
  totalCards: number;
}

export function CategoryBreakdown({
  masteredCount,
  learningCount,
  reviewCount,
  waitFinalTestCount,
  newCount,
  totalCards,
}: CategoryBreakdownProps) {
  const masteredPercent = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

  const categories = [
    {
      label: 'Mastered',
      count: masteredCount,
      icon: <Award className="w-5 h-5" />,
      color: 'bg-brand-green',
      textColor: 'text-brand-green',
    },
    {
      label: 'Learning',
      count: learningCount,
      icon: <BookOpen className="w-5 h-5" />,
      color: 'bg-card-tint-yellow-bold',
      textColor: 'text-brand-brown',
    },
    {
      label: 'Review',
      count: reviewCount,
      icon: <RotateCcw className="w-5 h-5" />,
      color: 'bg-brand-orange',
      textColor: 'text-brand-orange',
    },
    {
      label: 'Waiting Final Test',
      count: waitFinalTestCount,
      icon: <Clock className="w-5 h-5" />,
      color: 'bg-brand-purple',
      textColor: 'text-brand-purple',
    },
    {
      label: 'New',
      count: newCount,
      icon: <Sparkles className="w-5 h-5" />,
      color: 'bg-link-blue',
      textColor: 'text-link-blue',
    },
  ];

  return (
    <Card className="rounded-xl p-6 border border-hairline bg-canvas">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading-5 text-ink">Card Breakdown</h3>
        <span className="text-caption text-steel">{totalCards} total</span>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between text-body-sm mb-2">
          <span className="text-slate">Mastered</span>
          <span className="text-ink font-medium">{masteredPercent}%</span>
        </div>
        <Progress value={masteredPercent} className="h-2 bg-surface-soft" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {categories.map((cat) => (
          <div
            key={cat.label}
            className="flex items-center gap-3 p-3 rounded-lg bg-surface-soft"
          >
            <div className={`p-2 rounded-md ${cat.color} text-on-primary`}>{cat.icon}</div>
            <div className="flex-1">
              <p className="text-body-sm text-slate">{cat.label}</p>
              <p className={`text-heading-5 ${cat.textColor}`}>{cat.count}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
