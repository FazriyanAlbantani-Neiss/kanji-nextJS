'use client';

import { Button } from '@/components/ui/button';

interface ChoiceGridProps {
  options: string[];
  onSelect: (option: string) => void;
  disabled: boolean;
  selectedOption: string | null;
  showResult: boolean;
  correctOption: string;
}

export function ChoiceGrid({
  options,
  onSelect,
  disabled,
  selectedOption,
  showResult,
  correctOption,
}: ChoiceGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option, index) => {
        const isSelected = selectedOption === option;
        const isCorrect = option === correctOption;
        const isWrong = showResult && isSelected && !isCorrect;
        const showCorrect = showResult && isCorrect;

        return (
          <Button
            key={`${option}-${index}`}
            onClick={() => onSelect(option)}
            disabled={disabled}
            variant="outline"
            className={`h-14 justify-start px-4 rounded-md text-body-md-medium border-hairline-strong transition-all ${
              showCorrect
                ? 'bg-card-tint-mint border-brand-green text-brand-green'
                : isWrong
                ? 'bg-card-tint-rose border-brand-pink text-brand-pink-deep'
                : isSelected
                ? 'bg-surface border-ink text-ink'
                : 'bg-canvas text-ink hover:bg-surface-soft'
            }`}
          >
            <span className="w-8 text-body-sm text-steel">{String.fromCharCode(65 + index)}</span>
            <span className="font-jp">{option}</span>
          </Button>
        );
      })}
    </div>
  );
}
