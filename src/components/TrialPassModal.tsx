import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, MessageCircle, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import { buildTrialMessage, newLeadId, openWhatsApp, submitLead } from '../lib/leadApi';
import type { LeadPayload } from '../lib/leadApi';

type Status = 'idle' | 'saving' | 'done';

interface FormState {
  lead_name: string;
  whatsapp_phone: string;
  fitness_goal: string;
  preferred_batch: string;
  interested_plan: string;
}

const emptyForm: FormState = {
  lead_name: '',
  whatsapp_phone: '',
  fitness_goal: 'Fat Loss',
  preferred_batch: 'Evening',
  interested_plan: 'Not sure yet',
};

const goalOptions = Array.from(
  new Set(['Fat Loss', 'Muscle Gain', 'General Fitness', ...gymConfig.programs.map((p) => p.title)]),
);
const batchOptions = ['Morning', 'Evening', 'Ladies Special', 'Flexible'];
const planOptions = ['Not sure yet', ...gymConfig.plans.map((p) => p.name)];

export default function TrialPassModal() {
  const { isOpen, prefill, closeTrial } = useTrialPass();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [lead, setLead] = useState<LeadPayload | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setForm({
      ...emptyForm,
      lead_name: prefill.lead_name ?? '',
      whatsapp_phone: prefill.whatsapp_phone ?? '',
      fitness_goal: prefill.fitness_goal ?? emptyForm.fitness_goal,
      preferred_batch: prefill.preferred_batch ?? emptyForm.preferred_batch,
      interested_plan: prefill.interested_plan ?? emptyForm.interested_plan,
    });
    setStatus('idle');
    setError('');
    setLead(null);
    const timer = window.setTimeout(() => nameRef.current?.focus(), 260);
    return () => window.clearTimeout(timer);
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeTrial();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeTrial]);

  const update = (key: keyof FormState, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.lead_name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = form.whatsapp_phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('Please enter a valid WhatsApp number with country code.');
      return;
    }

    const newLead: LeadPayload = {
      id: newLeadId(),
      gym_name: gymConfig.gymName,
      lead_name: form.lead_name.trim(),
      whatsapp_phone: digits,
      fitness_goal: form.fitness_goal,
      preferred_batch: form.preferred_batch,
      interested_plan: form.interested_plan,
      bmi_summary: prefill.bmi_summary ?? '',
      source: typeof window === 'undefined' ? 'landing' : `landing:${new URLSearchParams(window.location.search).get('gym') ?? 'default'}`,
    };

    setLead(newLead);
    setError('');
    setStatus('saving');
    // Non-blocking: the UI moves on immediately, the sheet write happens in the background.
    void submitLead(newLead).then(() => setStatus('done'));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close trial pass form"
            onClick={closeTrial}
            className="absolute inset-0 cursor-default bg-obsidian/85 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="trial-title"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[94svh] w-full overflow-y-auto border border-white/12 bg-charcoal shadow-lift sm:max-w-lg sm:rounded-sm"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-charcoal/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div>
                <p className="font-body text-[9px] font-extrabold uppercase tracking-[0.2em] text-ember">
                  {gymConfig.gymName} · FREE PASS
                </p>
                <h2 id="trial-title" className="display mt-1 text-3xl leading-none text-chalk">
                  1-DAY TRIAL
                </h2>
              </div>
              <button
                type="button"
                onClick={closeTrial}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center border border-white/10 text-muted transition-colors hover:border-white/40 hover:text-chalk"
              >
                <X size={18} />
              </button>
            </div>

            {status === 'done' && lead ? (
              <div className="px-5 py-10 text-center sm:px-7">
                <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
                <h3 className="display mt-5 text-4xl text-chalk">PASS REQUESTED.</h3>
                <p className="mx-auto mt-3 max-w-sm font-body text-[13px] leading-relaxed text-muted">
                  Thanks, {lead.lead_name.split(' ')[0]}. Your details are saved. Send them to our team on WhatsApp to lock your slot instantly.
                </p>
                <button
                  type="button"
                  onClick={() => openWhatsApp(buildTrialMessage(lead))}
                  className="btn-ember mt-7 w-full"
                >
                  <MessageCircle size={16} /> Send Pass on WhatsApp
                </button>
                <button type="button" onClick={closeTrial} className="mt-4 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-muted hover:text-chalk">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="px-5 py-6 sm:px-7 sm:py-8">
                <p className="font-body text-[13px] leading-relaxed text-muted">
                  Fill this in and our team confirms your trial slot the same day. Takes under 30 seconds.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="lead-name" className="mb-2 block font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      Full Name *
                    </label>
                    <input
                      ref={nameRef}
                      id="lead-name"
                      className="field"
                      placeholder="Your full name"
                      value={form.lead_name}
                      onChange={(e) => update('lead_name', e.target.value)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lead-phone" className="mb-2 block font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      WhatsApp Number *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      className="field"
                      placeholder="919876543210"
                      value={form.whatsapp_phone}
                      onChange={(e) => update('whatsapp_phone', e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="lead-goal" className="mb-2 block font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      Fitness Goal
                    </label>
                    <select id="lead-goal" className="field" value={form.fitness_goal} onChange={(e) => update('fitness_goal', e.target.value)}>
                      {goalOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-batch" className="mb-2 block font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      Preferred Batch Time
                    </label>
                    <select id="lead-batch" className="field" value={form.preferred_batch} onChange={(e) => update('preferred_batch', e.target.value)}>
                      {batchOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="lead-plan" className="mb-2 block font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      Selected Plan
                    </label>
                    <select id="lead-plan" className="field" value={form.interested_plan} onChange={(e) => update('interested_plan', e.target.value)}>
                      {planOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                </div>

                {prefill.bmi_summary && (
                  <p className="mt-4 border border-ember/20 bg-ember/[0.06] px-3 py-2 font-body text-[11px] text-chalk/80">
                    Calculator summary saved: {prefill.bmi_summary}
                  </p>
                )}

                {error && <p className="mt-4 font-body text-xs text-ember">{error}</p>}

                <button type="submit" disabled={status === 'saving'} className="btn-ember mt-7 w-full disabled:opacity-70">
                  {status === 'saving' ? <><Loader2 size={16} className="animate-spin" /> Saving your pass…</> : <>Claim My Free Trial Pass</>}
                </button>
                <p className="mt-3 text-center font-body text-[10px] text-muted">
                  No spam. No payment. Just one great first session.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
