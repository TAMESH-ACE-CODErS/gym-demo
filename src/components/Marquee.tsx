import { gymConfig } from '../config/gymConfig';

function MarqueeRow({ reverse = false, separator = '✳' }: { reverse?: boolean; separator?: string }) {
  const items = [...gymConfig.marquee, ...gymConfig.marquee];
  const group = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="display px-6 text-[clamp(1.6rem,4vw,2.6rem)] leading-none tracking-wide text-chalk/85 sm:px-9">
            {item}
          </span>
          <span className={`text-base ${reverse ? 'text-gold' : 'text-ember'}`}>{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-viewport py-1">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {group}
        <div aria-hidden="true">{group}</div>
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative border-y border-white/[0.08] bg-charcoal py-3 sm:py-4">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ember/[0.04] to-transparent" />
      <MarqueeRow />
      <div className="mt-1 sm:mt-2">
        <MarqueeRow reverse separator="◆" />
      </div>
    </div>
  );
}
