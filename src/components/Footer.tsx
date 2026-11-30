import { ArrowUpRight, Clock3, Dumbbell, MessageCircle, MapPin, Phone } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import { openWhatsApp } from '../lib/leadApi';

const links = [
  { label: 'Programs', href: '#programs' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Plans', href: '#plans' },
  { label: 'FAQs', href: '#faq' },
];

export default function Footer() {
  const { openTrial } = useTrialPass();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-obsidian pt-16 sm:pt-20">
      <div className="display pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[22vw] leading-none text-white/[0.025] sm:text-[16vw]">
        {gymConfig.gymName}
      </div>

      <div className="section-shell relative">
        <div className="grid gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-ember/50 bg-ember/10 text-ember">
                <Dumbbell size={19} />
              </span>
              <span className="display text-2xl text-chalk">{gymConfig.gymName}</span>
            </div>
            <p className="mt-5 max-w-xs font-body text-[13px] leading-relaxed text-muted">
              {gymConfig.tagline.toLowerCase()}. Coached with intent, built for people who want more.
            </p>
          </div>

          <div>
            <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.18em] text-ember">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-body text-[13px] text-muted transition-colors hover:text-chalk"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.18em] text-ember">Find us</p>
            <ul className="mt-5 space-y-3 font-body text-[13px] text-muted">
              <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0 text-ember" /> {gymConfig.address}</li>
              <li className="flex items-start gap-2"><Clock3 size={14} className="mt-0.5 shrink-0 text-ember" /> {gymConfig.timings}</li>
              <li className="flex items-start gap-2"><Phone size={14} className="mt-0.5 shrink-0 text-ember" /> {gymConfig.displayPhone}</li>
            </ul>
          </div>

          <div>
            <p className="font-body text-[10px] font-extrabold uppercase tracking-[0.18em] text-ember">Your move</p>
            <p className="mt-5 font-body text-[13px] leading-relaxed text-muted">
              One free day. No payment, no pressure. Just show up.
            </p>
            <button type="button" onClick={() => openTrial()} className="btn-ember mt-5 w-full">
              Claim Free Trial <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => openWhatsApp(`Hi ${gymConfig.gymName}, please share trial details.`)}
              className="btn-ghost mt-3 w-full"
            >
              <MessageCircle size={15} /> WhatsApp Us
            </button>
          </div>
        </div>

        <div className="relative flex flex-col gap-2 border-t border-white/[0.08] py-6 font-body text-[10px] uppercase tracking-[0.12em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {gymConfig.gymName}. All rights reserved.</span>
          <span>Engineered for strength · Built for discipline</span>
        </div>
      </div>
    </footer>
  );
}
