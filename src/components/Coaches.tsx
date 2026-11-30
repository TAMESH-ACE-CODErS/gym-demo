import { ArrowUpRight } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';

export default function Coaches() {
  const { openTrial } = useTrialPass();

  return (
    <section id="coaches" className="scroll-mt-20 border-y border-white/[0.08] bg-charcoal py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="02 / THE HUMAN EDGE"
          title="COACHED BY"
          accent="SPECIALISTS."
          description="Real people who track your numbers, correct your form and care whether you show up."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gymConfig.trainers.map((trainer, i) => (
            <Reveal key={trainer.id} delay={i * 0.08}>
              <TiltCard className="surface-card h-full" intensity={5}>
                <SmartImage
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-64 w-full"
                  imageClassName="grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 top-40 h-24 bg-gradient-to-t from-charcoal to-transparent" />
                <div className="p-5">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-ember">
                    {trainer.experience}
                  </p>
                  <h3 className="display mt-2 text-[2rem] leading-none text-chalk">{trainer.name}</h3>
                  <p className="mt-2 font-body text-xs font-bold text-chalk/80">{trainer.role}</p>
                  <p className="mt-1 font-body text-[11px] text-muted">{trainer.specialty}</p>
                  <p className="mt-4 border-t border-white/[0.08] pt-4 font-body text-[12px] italic leading-relaxed text-muted">
                    “{trainer.quote}”
                  </p>
                  <button
                    type="button"
                    onClick={() => openTrial({ fitness_goal: `Train with ${trainer.name}` })}
                    className="mt-5 flex items-center gap-2 font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-chalk transition-colors hover:text-ember"
                  >
                    Train with {trainer.name.split(' ')[0]} <ArrowUpRight size={14} />
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
