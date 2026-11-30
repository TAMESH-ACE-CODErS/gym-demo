import { Activity, ArrowRight, Flame, MessageCircle, Utensils } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import { openWhatsApp } from '../lib/leadApi';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

type Gender = 'male' | 'female';
type Goal = 'fat-loss' | 'muscle' | 'maintenance';

const goals: Array<{ id: Goal; label: string }> = [
  { id: 'fat-loss', label: 'Fat Loss' },
  { id: 'muscle', label: 'Muscle Gain' },
  { id: 'maintenance', label: 'Maintenance' },
];

function RangeField({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="font-body text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
          {label}
        </label>
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={min}
            max={max}
            value={value}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || min)))}
            aria-label={`${label} in ${unit}`}
            className="w-[70px] rounded-sm border border-white/10 bg-white/[0.04] px-2 py-1 text-right font-body text-sm font-bold text-chalk outline-none focus:border-ember"
          />
          <span className="font-body text-[10px] text-muted">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="mt-3 w-full cursor-pointer accent-ember"
      />
    </div>
  );
}

export default function Calculator() {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(75);
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState<Gender>('male');
  const [goal, setGoal] = useState<Goal>('fat-loss');
  const { openTrial, rememberBmi } = useTrialPass();

  const result = useMemo(() => {
    const bmi = weight / Math.pow(height / 100, 2);
    const bmr = 10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161);
    const maintenance = Math.round(bmr * 1.55);
    const target =
      goal === 'fat-loss'
        ? Math.round(Math.max(maintenance - 500, bmr * 1.15))
        : goal === 'muscle'
          ? Math.round(maintenance + 300)
          : maintenance;
    const protein = Math.round(weight * (goal === 'fat-loss' ? 2 : goal === 'muscle' ? 1.8 : 1.6));
    const category =
      bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy Range' : bmi < 30 ? 'Overweight' : 'High Risk';
    const delta = target - maintenance;
    return { bmi, category, maintenance, target, protein, delta };
  }, [height, weight, age, gender, goal]);

  const summary = `BMI ${result.bmi.toFixed(1)} (${result.category}) · Target ${result.target.toLocaleString('en-IN')} kcal/day · Protein ${result.protein} g/day`;

  const sendPlan = () => {
    rememberBmi(summary);
    openWhatsApp(
      [
        `Hi ${gymConfig.gymName}, I used your fitness calculator and want a custom diet + trial plan.`,
        '',
        `Height: ${height} cm | Weight: ${weight} kg | Age: ${age} | Gender: ${gender}`,
        `Goal: ${goals.find((g) => g.id === goal)?.label}`,
        summary,
        '',
        'Please share a suitable plan and trial slot.',
      ].join('\n'),
    );
  };

  return (
    <section id="calculator" className="scroll-mt-20 border-y border-white/[0.08] bg-charcoal py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="03 / KNOW YOUR NUMBERS"
          title="NO GUESSWORK."
          accent="JUST DATA."
          description="See your calorie and protein targets in real time, then get a plan built around them."
        />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <div className="surface-card h-full p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <h3 className="display text-3xl text-chalk">YOUR INPUTS</h3>
                <Activity size={20} className="text-ember" />
              </div>

              <div className="mt-7 space-y-7">
                <RangeField label="Height" value={height} min={140} max={210} unit="cm" onChange={setHeight} />
                <RangeField label="Weight" value={weight} min={35} max={150} unit="kg" onChange={setWeight} />
                <RangeField label="Age" value={age} min={14} max={80} unit="yrs" onChange={setAge} />
              </div>

              <div className="mt-8">
                <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Gender</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(['male', 'female'] as Gender[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`border py-3 font-body text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                        gender === g ? 'border-ember bg-ember/15 text-chalk' : 'border-white/10 text-muted hover:border-white/30'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Primary goal</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {goals.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className={`border px-2 py-3 font-body text-[10px] font-bold uppercase tracking-[0.08em] transition-colors sm:text-[11px] ${
                        goal === g.id ? 'border-ember bg-ember text-white' : 'border-white/10 text-muted hover:border-white/30'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card relative h-full overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-ember/10 blur-3xl" />
              <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-5">
                <h3 className="display text-3xl text-chalk">YOUR NUMBERS</h3>
                <span className="font-body text-[9px] font-extrabold uppercase tracking-[0.16em] text-ember">LIVE RESULT</span>
              </div>

              <div className="relative mt-7 flex flex-wrap items-end gap-6">
                <div>
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Body Mass Index</p>
                  <p className="display text-[clamp(4rem,11vw,6.5rem)] leading-none text-chalk">
                    {result.bmi.toFixed(1)}
                  </p>
                </div>
                <span className="mb-2 border border-ember/40 bg-ember/10 px-3 py-1.5 font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-ember">
                  {result.category}
                </span>
              </div>

              <div className="relative mt-5 h-1.5 w-full bg-white/10">
                <div className="h-full bg-gradient-to-r from-gold via-emerald-400 to-ember" />
                <div
                  className="-mt-1 h-3.5 w-[3px] bg-chalk shadow-[0_0_12px_rgba(255,255,255,0.8)] transition-all duration-300"
                  style={{ marginLeft: `${Math.min(100, Math.max(0, ((result.bmi - 15) / 20) * 100))}%` }}
                />
              </div>

              <div className="relative mt-8 grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08]">
                <Metric icon={<Flame size={15} />} label="Maintenance" value={result.maintenance.toLocaleString('en-IN')} unit="kcal / day" />
                <Metric
                  icon={<ArrowRight size={15} />}
                  label="Target Intake"
                  value={result.target.toLocaleString('en-IN')}
                  unit={`${result.delta >= 0 ? '+' : ''}${result.delta} kcal vs maintenance`}
                  accent
                />
                <Metric icon={<Utensils size={15} />} label="Protein Target" value={String(result.protein)} unit="grams / day" />
                <Metric icon={<Activity size={15} />} label="Activity Factor" value="1.55" unit="moderately active" />
              </div>

              <button type="button" onClick={sendPlan} className="btn-ember relative mt-7 w-full">
                <MessageCircle size={16} /> Get Custom Diet &amp; Trial Plan on WhatsApp
              </button>
              <button
                type="button"
                onClick={() => {
                  rememberBmi(summary);
                  openTrial({ bmi_summary: summary });
                }}
                className="mt-3 w-full py-2 font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted transition-colors hover:text-chalk"
              >
                Or save this in my free trial pass →
              </button>
              <p className="mt-4 font-body text-[10px] leading-relaxed text-muted/70">
                Estimates only, based on the Mifflin–St Jeor equation. Not medical advice.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Metric({
  icon,
  label,
  value,
  unit,
  accent = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  unit: string;
  accent?: boolean;
}) {
  return (
    <div className="bg-charcoal p-4 sm:p-5">
      <p className="flex items-center gap-2 font-body text-[9px] font-extrabold uppercase tracking-[0.14em] text-muted">
        <span className={accent ? 'text-ember' : 'text-muted'}>{icon}</span> {label}
      </p>
      <p className={`display mt-2 text-3xl leading-none sm:text-4xl ${accent ? 'text-ember' : 'text-chalk'}`}>
        {value}
      </p>
      <p className="mt-1 font-body text-[10px] text-muted">{unit}</p>
    </div>
  );
}
