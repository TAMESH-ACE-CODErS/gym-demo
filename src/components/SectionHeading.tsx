import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-10 sm:mb-14 ${align === 'center' ? 'text-center' : ''}`}>
      <div className={align === 'center' ? 'justify-center' : ''}>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="display mt-5 text-[clamp(2.7rem,7vw,5.5rem)] text-chalk">
        {title}{' '}
        {accent && <span className="text-ember">{accent}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl font-body text-sm leading-relaxed text-muted sm:text-base ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
