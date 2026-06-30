'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

interface FeedbackOverlayProps {
  show: boolean;
  correct: boolean;
  correctHiragana: string;
  correctMeaning: string;
}

export function FeedbackOverlay({
  show,
  correct,
  correctHiragana,
  correctMeaning,
}: FeedbackOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={`absolute inset-x-0 bottom-0 p-4 rounded-b-xl border-t ${
            correct
              ? 'bg-card-tint-mint border-brand-green/30'
              : 'bg-card-tint-rose border-brand-pink/30'
          }`}
        >
          <div className="flex items-start gap-3">
            {correct ? (
              <CheckCircle2 className="w-6 h-6 text-brand-green mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-brand-pink-deep mt-0.5" />
            )}
            <div>
              <p className={`text-body-md-medium ${correct ? 'text-brand-green' : 'text-brand-pink-deep'}`}>
                {correct ? 'Correct!' : 'Incorrect'}
              </p>
              <p className="text-body-sm text-slate mt-1">
                <span className="font-medium text-ink">{correctHiragana}</span>
                {correctMeaning && (
                  <span className="ml-2">· {correctMeaning}</span>
                )}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
