'use client';

import { useEffect, useState } from 'react';
import { useCardProgressStore } from '@/stores/cardProgressStore';
import { useSessionStore } from '@/stores/sessionStore';
import { useStatsStore } from '@/stores/statsStore';

export function HydrationProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const initializeCards = useCardProgressStore((state) => state.initialize);
  const setSessionHydrated = useSessionStore((state) => state.setHydrated);
  const setStatsHydrated = useStatsStore((state) => state.setHydrated);

  useEffect(() => {
    async function hydrate() {
      try {
        await initializeCards();
      } catch (error) {
        // IndexedDB may not be available in some environments (e.g., SSR, private mode).
        // In that case, default in-memory state is used.
        console.warn('Failed to hydrate from IndexedDB:', error);
      } finally {
        setSessionHydrated(true);
        setStatsHydrated(true);
        setIsReady(true);
      }
    }

    hydrate();
  }, [initializeCards, setSessionHydrated, setStatsHydrated]);

  if (!isReady) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-body-sm text-steel">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
