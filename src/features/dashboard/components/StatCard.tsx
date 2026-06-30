'use client';

import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  tint?: 'peach' | 'rose' | 'mint' | 'lavender' | 'sky' | 'yellow' | 'cream' | 'gray' | 'white';
}

const tintMap = {
  peach: 'bg-card-tint-peach',
  rose: 'bg-card-tint-rose',
  mint: 'bg-card-tint-mint',
  lavender: 'bg-card-tint-lavender',
  sky: 'bg-card-tint-sky',
  yellow: 'bg-card-tint-yellow',
  cream: 'bg-card-tint-cream',
  gray: 'bg-card-tint-gray',
  white: 'bg-canvas',
};

export function StatCard({ label, value, description, icon, tint = 'white' }: StatCardProps) {
  return (
    <Card
      className={`rounded-xl p-6 border border-hairline ${tintMap[tint]} transition-shadow hover:shadow-card`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-caption text-steel uppercase tracking-wide">{label}</p>
          <p className="mt-2 text-heading-2 text-ink">{value}</p>
          {description && (
            <p className="mt-1 text-body-sm text-slate">{description}</p>
          )}
        </div>
        {icon && <div className="text-steel">{icon}</div>}
      </div>
    </Card>
  );
}
