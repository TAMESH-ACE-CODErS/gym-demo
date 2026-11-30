import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useRef } from 'react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import SmartImage from './SmartImage';

const lines = [
  { text: 'BUILD THE', accent: false },
  { text: 'UNBREAKABLE', outline: true },
  { text: 'YOU.', accent: true },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const { openTrial } = useTrialPass();

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian pt-20"
    >
      <motion.div
        style={{ y: backdropY }}
        className="absolute inset-x-0 -top-[12%] bottom-[-12%] will-change-transform"
      >
        <SmartImage src={heroImage} alt="Athlete training in a dark gym" className="h-full w-full" eager />
      </motion.div>

      {/* Cinematic vignette layers */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-ember/10 blur-[130px] ember-pulse" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.18]" />

      <motion.div
        style={{ y: contentY }}
        className="section-shell relative z-10 pb-28 pt-14 sm:pb-24 sm:pt-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-[10px] font-extrabold uppercase tracking-[0.26em] text-muted sm:text-[11px]"
        >
          <span className="text-ember">01 / THE STANDARD</span>
          <span className="h-px w-8 bg-white/25" />
          <span>{gymConfig.gymName}</span>
        </motion.div>

        <h1 className="display mt-7 text-[clamp(3.4rem,12.2vw,9.5rem)] text-chalk">
          {lines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.24 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
                style={
                  line.outline
                    ? { color: 'transparent', WebkitTextStroke: '1.5px #FF4D1C' }
                    : undefined
                }
              >
                <span className={line.accent ? 'text-ember' : ''}>{line.text}</span>
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="mt-8 max-w-xl"
        >
          <p className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-chalk sm:text-base">
            {gymConfig.tagline}
          </p>
          <p className="mt-3 font-body text-sm leading-relaxed text-muted">
            Premier strength and conditioning studio in {gymConfig.area}. Coached by specialists. Built for people who are done with shortcuts.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => openTrial()} className="btn-ember group">
              Book Free 1-Day Trial
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button type="button" onClick={() => scrollTo('#programs')} className="btn-ghost group">
              Explore Programs
              <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:text-[11px]"
        >
          <span className="flex items-center gap-2"><MapPin size={13} className="text-ember" /> {gymConfig.address}</span>
          <span className="flex items-center gap-2"><Star size={13} className="fill-gold text-gold" /> 4.9 / 5 GOOGLE RATING</span>
          <span className="hidden sm:inline">{gymConfig.timings}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

const heroImage =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80';
