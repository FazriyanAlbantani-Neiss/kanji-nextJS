'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const testSchema = z.object({
  hiragana: z.string().min(1, 'Hiragana is required'),
  meaning: z.string().min(1, 'Meaning is required'),
});

type TestFormValues = z.infer<typeof testSchema>;

interface TestInputFormProps {
  onSubmit: (hiragana: string, meaning: string) => void;
  disabled: boolean;
}

export function TestInputForm({ onSubmit, disabled }: TestInputFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TestFormValues>({
    resolver: zodResolver(testSchema),
    defaultValues: {
      hiragana: '',
      meaning: '',
    },
  });

  const handleFormSubmit = (values: TestFormValues) => {
    onSubmit(values.hiragana, values.meaning);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label className="text-body-sm-medium text-ink">Hiragana</Label>
        <Input
          {...register('hiragana')}
          disabled={disabled}
          placeholder="かんりょう"
          className="h-11 rounded-md border-hairline-strong focus-visible:ring-2 focus-visible:ring-primary text-body-md font-jp"
          autoComplete="off"
          autoFocus
        />
        {errors.hiragana && (
          <p className="text-body-sm text-brand-pink-deep">{errors.hiragana.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label className="text-body-sm-medium text-ink">Meaning (Indonesian)</Label>
        <Input
          {...register('meaning')}
          disabled={disabled}
          placeholder="Penyelesaian"
          className="h-11 rounded-md border-hairline-strong focus-visible:ring-2 focus-visible:ring-primary text-body-md"
          autoComplete="off"
        />
        {errors.meaning && (
          <p className="text-body-sm text-brand-pink-deep">{errors.meaning.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={disabled}
        className="w-full h-11 rounded-md text-button-md bg-primary text-on-primary hover:bg-primary-pressed"
      >
        Submit Answer
      </Button>
    </form>
  );
}
