import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { gymConfig } from '../config/gymConfig';
import { useTrialPass } from '../context/TrialPassContext';
import { openWhatsApp } from '../lib/leadApi';

export default function MobileActionBar() {
  const { openTrial } = useTrialPass();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.10] bg-obsidian/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => openTrial()} className="btn-ember !px-3 !py-3 text-[10px] sm:text-xs">
          Free Trial Pass <ArrowUpRight size={14} className="hidden xs:block" />
        </button>
        <button
          type="button"
          onClick={() => openWhatsApp(`Hi ${gymConfig.gymName}, I want to know about a free trial pass.`)}
          className="btn-ghost !px-3 !py-3 text-[10px] sm:text-xs"
        >
          <MessageCircle size={14} /> WhatsApp Now
        </button>
      </div>
    </div>
  );
}
