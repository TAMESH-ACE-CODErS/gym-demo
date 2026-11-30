import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { gymConfig } from '../config/gymConfig';
import type { ProgramCategory } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';

type Filter = 'All' | ProgramCategory;

const filters: Filter[] = [
  'All',
  'Strength & Hypertrophy',
  'Functional & HIIT',
  'Personal Training',
  'Group Studio',
];

export default function Programs() {
  const [active, setActive] = useState<Filter>('All');
  const { openTrial } = useTrialPass();

  const visible = useMemo(
    () => (active === 'All' ? gymConfig.programs : gymConfig.programs.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="programs" className="scroll-mt-20 bg-obsidian py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="01 / TRAINING PROTOCOLS"
          title="FIND YOUR"
          accent="EDGE."
          description="Every program is coached, measured and adjusted as you progress. No generic templates. No wasted sessions."
        />

        <div className="no-scrollbar -mx-5 mb-9 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`shrink-0 border px-4 py-2.5 font-body text-[10px] font-extrabold uppercase tracking-[0.12em] transition-colors sm:text-[11px] ${
                active === filter
                  ? 'border-ember bg-ember text-white'
                  : 'border-white/12 bg-white/[0.03] text-muted hover:border-white/40 hover:text-chalk'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((program) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="surface-card h-full border-white/[0.08]">
                  <div className="relative">
                    <SmartImage src={program.image} alt={program.title} className="h-44 w-full sm:h-48" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />
                    <span className="absolute left-4 top-4 border border-ember/40 bg-obsidian/80 px-2.5 py-1 font-body text-[9px] font-extrabold uppercase tracking-[0.14em] text-ember backdrop-blur-sm">
                      {program.tag}
                    </span>
                  </div>

                  <div className="flex h-[calc(100%-11rem)] flex-col p-5 sm:h-[calc(100%-12rem)]">
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      {program.category}
                    </p>
                    <h3 className="display mt-2 text-[2rem] leading-none text-chalk">{program.title}</h3>
                    <p className="mt-3 flex-1 font-body text-[13px] leading-relaxed text-muted">
                      {program.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-4 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
                      <span className="flex items-center gap-1.5"><Clock size={12} className="text-ember" /> {program.duration}</span>
                      <span className="flex items-center gap-1.5"><Zap size={12} className="text-gold" /> {program.intensity}</span>
                    </div>
                    <p className="mt-2 font-body text-[11px] text-chalk/70">Coach: {program.coach}</p>

                    <button
                      type="button"
                      onClick={() => openTrial({ fitness_goal: program.title })}
                      className="group mt-5 flex w-full items-center justify-between border-t border-white/[0.08] pt-4 font-body text-[11px] font-extrabold uppercase tracking-[0.14em] text-chalk transition-colors hover:text-ember"
                    >
                      Try This Program
                      <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
