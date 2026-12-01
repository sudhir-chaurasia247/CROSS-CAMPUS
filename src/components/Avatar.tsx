import { useState } from 'react';

interface AvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function Avatar({ src, alt, className = 'w-10 h-10 rounded-full object-cover border border-outline-variant' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = alt
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  if (failed || !src) {
    return (
      <div
        aria-label={alt}
        className={`${className} bg-primary-container text-on-primary-container flex items-center justify-center font-semibold text-xs shrink-0`}
      >
        {initials || 'CC'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} shrink-0`}
    />
  );
}
