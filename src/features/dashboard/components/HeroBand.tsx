'use client';

import Link from 'next/link';
import { Play, BarChart3 } from 'lucide-react';
import { colors } from '@/lib/tokens';

interface HeroBandProps {
  todayProgress: number;
  streak: number;
}

export function HeroBand({ todayProgress, streak }: HeroBandProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: colors['brand-navy'] }}
    >
      {/* Decorative dots */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute top-12 left-[10%] w-3 h-3 rounded-full"
          style={{ backgroundColor: colors['brand-pink'] }}
        />
        <div
          className="absolute top-24 right-[15%] w-4 h-4 rounded-full"
          style={{ backgroundColor: colors['brand-teal'] }}
        />
        <div
          className="absolute bottom-20 left-[20%] w-2 h-2 rounded-full"
          style={{ backgroundColor: colors['brand-yellow'] }}
        />
        <div
          className="absolute top-1/2 right-[8%] w-3 h-3 rounded-full"
          style={{ backgroundColor: colors['brand-purple'] }}
        />
        <div
          className="absolute bottom-16 right-[25%] w-2 h-2 rounded-full"
          style={{ backgroundColor: colors['brand-orange'] }}
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32 text-center">
        <h1 className="text-hero-display text-on-dark max-w-4xl mx-auto">
          Master JLPT N3 Kanji
        </h1>
        <p className="mt-6 text-subtitle text-on-dark-muted max-w-2xl mx-auto">
          A spaced repetition quiz built from 559 N3 vocabulary cards. Practice readings, meanings, and natural sentences.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/session"
            className="inline-flex items-center justify-center h-11 px-5 rounded-md text-button-md bg-primary text-on-primary hover:bg-primary-pressed shadow-mockup transition-colors"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Session
          </Link>
          <Link
            href="/stats"
            className="inline-flex items-center justify-center h-11 px-5 rounded-md text-button-md border border-on-dark-muted text-on-dark bg-transparent hover:bg-on-dark/10 transition-colors"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            View Stats
          </Link>
        </div>

        <div className="mt-10 flex items-center justify-center gap-8 text-on-dark-muted text-body-sm">
          <div>
            <span className="block text-heading-4 text-on-dark">{todayProgress}%</span>
            <span>Today&apos;s goal</span>
          </div>
          <div className="w-px h-10 bg-on-dark-muted/30" />
          <div>
            <span className="block text-heading-4 text-on-dark">{streak}</span>
            <span>Current streak</span>
          </div>
        </div>
      </div>
    </section>
  );
}
