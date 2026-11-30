import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
}

/** Image with an architectural gradient fallback if the remote asset fails. */
export default function SmartImage({
  src,
  alt,
  className = '',
  imageClassName = '',
  eager = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#1c1513] via-charcoal to-obsidian ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      ) : (
        <div className="hairline-grid absolute inset-0" aria-label={alt} role="img" />
      )}
    </div>
  );
}
