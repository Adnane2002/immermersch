import React, { useState } from 'react';
import { ScarredHeartLogo } from './ScarredHeartLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E6E3DC] text-[#5A5854] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ScarredHeartLogo className="w-12 h-14 mb-3 opacity-80" variant="editorial" />
        <span className="text-xs font-mono tracking-wide text-[#5A5854]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
