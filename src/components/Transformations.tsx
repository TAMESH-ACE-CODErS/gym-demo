import { BadgeCheck, Quote, Star } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import SmartImage from './SmartImage';

export default function Transformations() {
  return (
    <section id="transformations" className="scroll-mt-20 border-y border-white/[0.08] bg-charcoal py-20 sm:py-28">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="05 / PROOF OF WORK"
            title="REAL PEOPLE."
            accent="REAL CHANGE."
            description="Measured results from members who followed the plan and showed up."
          />
          <Reveal className="mb-10 sm:mb-14 sm:pb-2">
            <div className="inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="display text-4xl leading-none text-chalk">4.9</span>
              <div>
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-gold" />
                  ))}
                </div>
                <p className="mt-1 font-body text-[10px] uppercase tracking-[0.12em] text-muted">Google reviews</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gymConfig.transformations.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.07}>
              <article className="surface-card h-full">
                <div className="grid h-40 grid-cols-2">
                  <div className="relative">
                    <SmartImage src={item.beforeImage} alt={`${item.name} before`} className="h-full w-full" imageClassName="grayscale" />
                    <span className="absolute bottom-2 left-2 bg-obsidian/80 px-2 py-1 font-body text-[9px] font-extrabold uppercase tracking-[0.14em] text-muted">BEFORE</span>
                  </div>
                  <div className="relative border-l border-charcoal">
                    <SmartImage src={item.afterImage} alt={`${item.name} after`} className="h-full w-full" />
                    <span className="absolute bottom-2 left-2 bg-ember/90 px-2 py-1 font-body text-[9px] font-extrabold uppercase tracking-[0.14em] text-white">AFTER</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="display text-4xl leading-none text-ember">{item.metric}</p>
                  <p className="mt-2 font-body text-xs font-bold text-chalk">{item.detail}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-body text-[10px] uppercase tracking-[0.1em] text-muted">
                    <span>{item.name}</span>
                    <span>{item.weeks}</span>
                  </div>
                  <p className="mt-1 font-body text-[10px] text-muted/60">{item.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="flex items-center gap-3">
            <span className="eyebrow">VERIFIED MEMBER REVIEWS</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {gymConfig.reviews.map((review, i) => (
              <Reveal key={review.id} delay={i * 0.06}>
                <article className="surface-card relative h-full p-6 sm:p-7">
                  <Quote size={26} className="absolute right-5 top-5 text-white/5" />
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: review.rating }).map((_, s) => (
                      <Star key={s} size={13} className="fill-gold" />
                    ))}
                  </div>
                  <p className="mt-4 font-body text-[13px] leading-relaxed text-chalk/85 sm:text-sm">“{review.text}”</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
                    <span className="flex h-9 w-9 items-center justify-center border border-ember/30 bg-ember/10 font-body text-[11px] font-extrabold text-ember">
                      {review.initials}
                    </span>
                    <div>
                      <p className="flex items-center gap-1.5 font-body text-xs font-bold text-chalk">
                        {review.name}
                        <BadgeCheck size={13} className="text-emerald-400" />
                      </p>
                      <p className="font-body text-[10px] text-muted">{review.meta}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
