'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useQuizSession } from '@/features/quiz/hooks/useQuizSession';
import { QuestionCard } from '@/features/quiz/components/QuestionCard';
import { ProgressBar } from '@/features/quiz/components/ProgressBar';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import Link from 'next/link';

export default function SessionPage() {
  const { question, isLoading, answer, skip, progress } = useQuizSession();

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-body-sm text-steel">Preparing your session...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-canvas flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-heading-2 text-ink mb-4">Session Complete</h2>
          <p className="text-body-md text-slate mb-6">
            You&apos;ve answered all available questions for now. Come back later to continue reviewing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center h-11 px-5 rounded-md text-button-md bg-primary text-on-primary hover:bg-primary-pressed transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
            <button
              onClick={skip}
              className="inline-flex items-center justify-center h-11 px-5 rounded-md text-button-md border border-hairline-strong text-ink hover:bg-surface-soft transition-colors"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-surface-soft py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] mb-8">
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="inline-flex items-center text-body-sm-medium text-steel hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Dashboard
          </Link>
        </div>
        <ProgressBar
          current={progress.todayAnswered}
          goal={progress.dailyGoal}
          streak={progress.streak}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.cardId + question.mode}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.2 }}
        >
          <QuestionCard question={question} onAnswer={answer} />
        </motion.div>
      </AnimatePresence>

      <div className="mx-auto max-w-2xl mt-6 flex justify-center">
        <button
          onClick={skip}
          disabled={!question}
          className="text-body-sm text-steel hover:text-ink underline underline-offset-2 disabled:opacity-50"
        >
          Skip this question
        </button>
      </div>
    </div>
  );
}
