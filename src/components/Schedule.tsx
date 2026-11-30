import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Clock, UserRound, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { gymConfig } from '../config/gymConfig';
import type { Batch, Day } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const days: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const batches: Array<'All' | Batch> = ['All', 'Morning', 'Evening', 'Ladies Special'];

export default function Schedule() {
  const [day, setDay] = useState<Day>('Mon');
  const [batch, setBatch] = useState<'All' | Batch>('All');
  const { openTrial } = useTrialPass();

  const sessions = useMemo(
    () => gymConfig.schedule.filter((s) => s.day === day && (batch === 'All' || s.batch === batch)),
    [day, batch],
  );

  return (
    <section id="schedule" className="scroll-mt-20 bg-obsidian py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 / FIND YOUR SLOT"
          title="SHOW UP."
          accent="WE HANDLE THE REST."
          description="Pick a day and a batch. See live availability before you even walk in."
        />

        <Reveal>
          <div className="surface-card p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.08] pb-5">
              <span className="flex items-center gap-2 font-body text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                <CalendarDays size={14} className="text-ember" /> Select day
              </span>
              <div className="no-scrollbar -mx-1 flex flex-1 gap-1.5 overflow-x-auto px-1">
                {days.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDay(d)}
                    className={`min-w-[52px] shrink-0 border px-3 py-2 font-body text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors ${
                      day === d ? 'border-ember bg-ember text-white' : 'border-white/10 text-muted hover:border-white/40 hover:text-chalk'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-body text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">Batch</span>
              {batches.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBatch(b)}
                  className={`border px-3 py-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] transition-colors sm:text-[11px] ${
                    batch === b ? 'border-gold bg-gold/10 text-gold' : 'border-white/10 text-muted hover:border-white/40 hover:text-chalk'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {sessions.map((session) => (
                  <motion.div
                    key={session.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-ember/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-2 font-body text-xs font-bold text-chalk">
                          <Clock size={13} className="text-ember" /> {session.time}
                        </p>
                        <h3 className="display mt-2 text-2xl leading-none text-chalk">{session.className}</h3>
                      </div>
                      <span
                        className={`shrink-0 border px-2 py-1 font-body text-[9px] font-extrabold uppercase tracking-[0.1em] ${
                          session.spots <= 3
                            ? 'border-ember/40 bg-ember/10 text-ember'
                            : 'border-white/10 text-muted'
                        }`}
                      >
                        {session.spots} left
                      </span>
                    </div>

                    <p className="mt-3 flex items-center gap-2 font-body text-[11px] text-muted">
                      <UserRound size={12} /> {session.coach} <span className="text-white/20">|</span> {session.batch}
                    </p>

                    <div className="mt-4 h-1 w-full bg-white/10">
                      <div
                        className="h-full bg-ember transition-all duration-500"
                        style={{ width: `${((session.capacity - session.spots) / session.capacity) * 100}%` }}
                      />
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 font-body text-[10px] text-muted">
                      <Users size={11} /> {session.capacity - session.spots}/{session.capacity} spots booked
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        openTrial({
                          preferred_batch: `${day} · ${session.batch} · ${session.time}`,
                          fitness_goal: session.className,
                        })
                      }
                      className="group mt-4 flex w-full items-center justify-between border-t border-white/[0.08] pt-3 font-body text-[10px] font-extrabold uppercase tracking-[0.12em] text-chalk transition-colors hover:text-ember"
                    >
                      Reserve This Batch <ArrowUpRight size={14} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {sessions.length === 0 && (
              <p className="py-10 text-center font-body text-sm text-muted">No sessions in this batch today. Try another filter.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
