import { Plus } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/[0.08] bg-charcoal py-20 sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow="07 / GOOD QUESTIONS"
          title="BEFORE YOU"
          accent="SIGN UP."
          description="Everything you need to know before your first session."
        />
        <Reveal>
          <div className="border-t border-white/[0.08]">
            {gymConfig.faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-white/[0.08]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-body text-sm font-bold text-chalk transition-colors hover:text-ember sm:text-base">
                  {faq.question}
                  <Plus size={18} className="shrink-0 text-ember transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-5 font-body text-[13px] leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
