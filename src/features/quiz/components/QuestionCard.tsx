'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QuizQuestion, AnswerResult } from '@/types';
import { ChoiceGrid } from './ChoiceGrid';
import { TestInputForm } from './TestInputForm';
import { FeedbackOverlay } from './FeedbackOverlay';
import { getCardById } from '@/services/cardsLoader';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswer: (input: string) => AnswerResult | null;
}

const modeLabels = {
  REVIEW: 'Review Question',
  FINAL_TEST: 'Final Test',
  MASTERED_TEST: 'Mastered Test',
};

const modeBadgeColors = {
  REVIEW: 'bg-card-tint-sky text-brand-purple-800',
  FINAL_TEST: 'bg-card-tint-yellow-bold text-brand-brown',
  MASTERED_TEST: 'bg-card-tint-mint text-brand-green',
};

export function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const card = getCardById(question.cardId);
  const correctHiragana = card?.hiragana ?? question.hiragana;
  const correctMeaning = card?.meanings ?? question.meaning;

  const handleOptionSelect = (option: string) => {
    if (disabled) return;
    setSelectedOption(option);
    setDisabled(true);

    const result = onAnswer(option);
    if (result) {
      setFeedbackCorrect(result.correct);
      setShowFeedback(true);
    }

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedOption(null);
      setDisabled(false);
    }, 1400);
  };

  const handleTestSubmit = (hiragana: string, meaning: string) => {
    if (disabled) return;
    setDisabled(true);

    const input = `${hiragana}|${meaning}`;
    const result = onAnswer(input);
    if (result) {
      setFeedbackCorrect(result.correct);
      setShowFeedback(true);
    }

    setTimeout(() => {
      setShowFeedback(false);
      setDisabled(false);
    }, 1400);
  };

  return (
    <motion.div
      key={question.cardId + question.mode}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="relative rounded-xl border border-hairline bg-canvas p-6 sm:p-8 overflow-hidden shadow-card">
        <div className="flex items-center justify-between mb-6">
          <Badge
            variant="secondary"
            className={`rounded-full px-3 py-1 text-caption-bold ${modeBadgeColors[question.mode]}`}
          >
            {modeLabels[question.mode]}
          </Badge>
          <span className="text-caption text-steel">
            {question.mode === 'REVIEW' ? 'Read the sentence' : 'Type the answer'}
          </span>
        </div>

        <div className="mb-6">
          <p className="text-caption text-steel uppercase tracking-wide mb-2">
            読み方は何ですか？
          </p>

          {question.mode === 'REVIEW' && question.sentence ? (
            <p className="text-heading-3 text-ink leading-relaxed font-jp">
              {(() => {
                const parts = question.sentence.split(/（|）/);
                return parts.map((part, i) => {
                  if (i % 2 === 1) {
                    return (
                      <span key={i} className="text-primary font-semibold">
                        （{part}）
                      </span>
                    );
                  }
                  return <span key={i}>{part}</span>;
                });
              })()}
            </p>
          ) : (
            <div className="text-center py-8">
              <p className="text-hero-display text-ink font-jp">{question.kanji}</p>
              <p className="text-body-sm text-steel mt-2">Type the hiragana and meaning</p>
            </div>
          )}
        </div>

        {question.mode === 'REVIEW' && question.options && question.correctOptionIndex !== undefined && (
          <ChoiceGrid
            options={question.options}
            onSelect={handleOptionSelect}
            disabled={disabled}
            selectedOption={selectedOption}
            showResult={showFeedback}
            correctOption={question.options[question.correctOptionIndex]}
          />
        )}

        {(question.mode === 'FINAL_TEST' || question.mode === 'MASTERED_TEST') && (
          <TestInputForm onSubmit={handleTestSubmit} disabled={disabled} />
        )}

        <FeedbackOverlay
          show={showFeedback}
          correct={feedbackCorrect}
          correctHiragana={correctHiragana}
          correctMeaning={correctMeaning}
        />
      </Card>
    </motion.div>
  );
}
