import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Dumbbell, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';

const links = [
  { label: 'Programs', href: '#programs' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Plans', href: '#plans' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openTrial } = useTrialPass();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/[0.08] bg-obsidian/85 backdrop-blur-xl'
            : 'border-transparent bg-gradient-to-b from-obsidian/80 to-transparent'
        }`}
      >
        <nav className="section-shell flex h-[72px] items-center justify-between gap-4" aria-label="Main navigation">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              jump('#home');
            }}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-ember/50 bg-ember/10 text-ember">
              <Dumbbell size={19} strokeWidth={2.4} />
            </span>
            <span className="display max-w-[180px] truncate text-2xl leading-none tracking-wide text-chalk sm:max-w-none sm:text-[28px]">
              {gymConfig.gymName}
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  jump(link.href);
                }}
                className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-chalk"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openTrial()}
              className="btn-ember hidden !py-3 md:inline-flex"
            >
              Claim Free Trial <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-chalk md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col bg-obsidian/97 pt-24 backdrop-blur-xl md:hidden"
          >
            <div className="section-shell flex h-full flex-col">
              <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {links.map((link, i) => (
                  <motion.button
                    key={link.href}
                    type="button"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => jump(link.href)}
                    className="display flex items-center justify-between py-4 text-left text-4xl text-chalk"
                  >
                    {link.label}
                    <span className="text-sm text-ember">↗</span>
                  </motion.button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openTrial();
                }}
                className="btn-ember mt-8 w-full"
              >
                Claim Free Trial <ArrowUpRight size={16} />
              </button>
              <p className="mt-auto pb-28 font-body text-[11px] uppercase tracking-[0.18em] text-muted">
                {gymConfig.address}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
