import { useState } from 'react';
import { Sun } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  onClick?: () => void;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  onClick,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={(e) => {
          if (onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-stone-100 via-stone-200/70 to-teal-900/10 p-6 text-center text-zinc-700 ${className}`}
      >
        <Sun className="h-8 w-8 text-teal-800/70" aria-hidden="true" />
        <p className="text-sm font-medium text-zinc-800">{title || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onClick={onClick}
      className={className}
    />
  );
}
