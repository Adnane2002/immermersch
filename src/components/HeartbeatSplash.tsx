import React, { useEffect, useState } from 'react';
import { Language, UI_COPY } from '../data/translations';
import { ScarredHeartLogo } from './ScarredHeartLogo';

interface HeartbeatSplashProps {
  lang?: Language;
  durationMs?: number;
  onComplete: () => void;
}

export const HeartbeatSplash: React.FC<HeartbeatSplashProps> = ({
  lang = 'en',
  durationMs = 3000,
  onComplete,
}) => {
  const [fadingOut, setFadingOut] = useState(false);
  const copy = UI_COPY[lang].splash;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, durationMs);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      onComplete();
    }, durationMs + 500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [durationMs, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={copy.loadingLabel}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121214] text-[#F2F0EC] transition-opacity duration-500 ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Subtle arterial crimson glow pulsing in sync with the heartbeat */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-48 h-48 rounded-full bg-[#9E2427]/35 blur-3xl animate-heartbeat-halo pointer-events-none"
        />

        {/* Beating anatomical scarred-heart emblem */}
        <div className="relative">
          <ScarredHeartLogo
            variant="editorial"
            strokeColor="#F2F0EC"
            sutureColor="#C23337"
            beating
            className="w-32 h-40 sm:w-40 sm:h-48"
          />
        </div>

        {/* Quiet wordmark & translation */}
        <div className="mt-7 text-center">
          <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F2F0EC]">
            immermensch
          </p>
          <p className="mt-1.5 text-xs tracking-[0.18em] text-[#A6A39D]">
            {copy.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
