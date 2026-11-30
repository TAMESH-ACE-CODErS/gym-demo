import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface TrialPrefill {
  lead_name?: string;
  whatsapp_phone?: string;
  fitness_goal?: string;
  preferred_batch?: string;
  interested_plan?: string;
  bmi_summary?: string;
}

interface TrialPassContextValue {
  isOpen: boolean;
  prefill: TrialPrefill;
  openTrial: (prefill?: TrialPrefill) => void;
  closeTrial: () => void;
  rememberBmi: (summary: string) => void;
}

const TrialPassContext = createContext<TrialPassContextValue | null>(null);

export function TrialPassProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<TrialPrefill>({});
  const [savedBmi, setSavedBmi] = useState('');

  const openTrial = useCallback((next: TrialPrefill = {}) => {
    setPrefill({ bmi_summary: savedBmi, ...next });
    setIsOpen(true);
  }, [savedBmi]);

  const closeTrial = useCallback(() => setIsOpen(false), []);
  const rememberBmi = useCallback((summary: string) => setSavedBmi(summary), []);

  const value = useMemo(
    () => ({ isOpen, prefill, openTrial, closeTrial, rememberBmi }),
    [isOpen, prefill, openTrial, closeTrial, rememberBmi],
  );

  return <TrialPassContext.Provider value={value}>{children}</TrialPassContext.Provider>;
}

export function useTrialPass(): TrialPassContextValue {
  const ctx = useContext(TrialPassContext);
  if (!ctx) throw new Error('useTrialPass must be used inside TrialPassProvider');
  return ctx;
}
