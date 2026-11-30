import { Check, Crown, Flame } from 'lucide-react';
import { useState } from 'react';
import { billingMonths, formatINR, gymConfig } from '../config/gymConfig';
import type { BillingCycle } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const cycles: Array<{ id: BillingCycle; label: string; sub: string }> = [
  { id: 'monthly', label: 'Monthly', sub: 'Pay as you go' },
  { id: 'quarterly', label: 'Quarterly', sub: 'Save more' },
  { id: 'annual', label: 'Annual', sub: 'Save 30%' },
];

export default function Plans() {
  const [cycle, setCycle] = useState<BillingCycle>('quarterly');
  const { openTrial } = useTrialPass();

  return (
    <section id="plans" className="scroll-mt-20 bg-obsidian py-20 sm:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="06 / MEMBERSHIP"
            title="PICK YOUR"
            accent="POISON."
            description="Transparent pricing. No hidden fees. Cancel or upgrade whenever you want."
          />
          <Reveal className="mb-8 lg:mb-12">
            <div className="inline-grid grid-cols-3 gap-1 border border-white/10 bg-white/[0.03] p-1">
              {cycles.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCycle(c.id)}
                  className={`px-3 py-2.5 text-center transition-colors sm:px-5 ${
                    cycle === c.id ? 'bg-ember text-white' : 'text-muted hover:text-chalk'
                  }`}
                >
                  <span className="block font-body text-[10px] font-extrabold uppercase tracking-[0.1em] sm:text-[11px]">
                    {c.label}
                  </span>
                  <span className={`mt-0.5 hidden font-body text-[9px] sm:block ${cycle === c.id ? 'text-white/75' : 'text-muted/60'}`}>
                    {c.sub}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {gymConfig.plans.map((plan, i) => {
            const months = billingMonths(cycle);
            const total = plan.prices[cycle];
            const perMonth = Math.round(total / months);
            const saving = plan.prices.monthly * months - total;
            return (
              <Reveal key={plan.id} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col border p-6 sm:p-7 ${
                    plan.popular
                      ? 'border-ember bg-gradient-to-b from-ember/[0.08] to-charcoal shadow-ember'
                      : 'border-white/[0.08] bg-charcoal'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-px right-5 flex items-center gap-1.5 bg-ember px-3 py-1.5 font-body text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
                      <Crown size={11} /> Most Popular
                    </span>
                  )}

                  <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.18em] text-ember">
                    {plan.bestFor}
                  </p>
                  <h3 className="display mt-3 text-[2.6rem] leading-none text-chalk">{plan.name}</h3>
                  <p className="mt-2 font-body text-xs text-muted">{plan.tagline}</p>

                  <div className="mt-7 border-y border-white/[0.08] py-5">
                    <div className="flex items-end gap-2">
                      <span className="display text-[clamp(3rem,7vw,4.4rem)] leading-none text-chalk">
                        {formatINR(perMonth)}
                      </span>
                      <span className="mb-1.5 font-body text-[11px] font-bold text-muted">/ month</span>
                    </div>
                    <p className="mt-2 font-body text-[11px] text-muted">
                      Billed {formatINR(total)} for {months} {months === 1 ? 'month' : 'months'}
                      {saving > 0 && <span className="ml-2 font-bold text-emerald-400">SAVE {formatINR(saving)}</span>}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 font-body text-[12px] text-chalk/80">
                        <Check size={14} className="mt-0.5 shrink-0 text-ember" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => openTrial({ interested_plan: plan.name })}
                    className={`mt-8 w-full ${plan.popular ? 'btn-ember' : 'btn-ghost'}`}
                  >
                    <Flame size={15} /> Lock This Offer
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center font-body text-[11px] text-muted">
          All plans include a free orientation session. Prices in ₹ · GST extra if applicable.
        </p>
      </div>
    </section>
  );
}
