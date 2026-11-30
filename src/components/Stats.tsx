import { useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { gymConfig } from '../config/gymConfig';
import type { Stat } from '../config/gymConfig';

function CountUp({ value, decimals = 0, prefix = '', suffix = '' }: Pick<Stat, 'value' | 'decimals' | 'prefix' | 'suffix'>) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const started = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {current.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-b border-white/[0.08] bg-obsidian" aria-label="Club by numbers">
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="section-shell relative grid grid-cols-2 divide-x divide-y divide-white/[0.08] sm:grid-cols-4 sm:divide-y-0">
        {gymConfig.stats.map((stat, i) => (
          <div key={stat.label} className="relative px-3 py-8 sm:px-6 sm:py-10 lg:px-8">
            <span className="absolute left-3 top-3 font-body text-[9px] font-bold tracking-[0.2em] text-ember/70 sm:left-6 lg:left-8">
              0{i + 1}
            </span>
            <div className="display text-[clamp(2rem,6.2vw,3.8rem)] leading-none text-chalk">
              <CountUp value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
            <p className="mt-2 font-body text-[10px] font-extrabold uppercase tracking-[0.14em] text-chalk/80 sm:text-[11px]">
              {stat.label}
            </p>
            <p className="mt-1 hidden font-body text-[11px] text-muted sm:block">{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
