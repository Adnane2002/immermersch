import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Lock, Unlock, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/translations';
import { ScarredHeartLogo } from './ScarredHeartLogo';

interface VaultGateOverlayProps {
  lang: Language;
  isOpen: boolean;
  onUnlock: () => void;
  onClose: () => void;
}

const VALID_PASSWORDS = ['IMMER01', 'ALWAYS', 'HANOI'];
const INITIAL_SECONDS = 29 * 86400 + 14 * 3600 + 42 * 60 + 18;

export const VaultGateOverlay: React.FC<VaultGateOverlayProps> = ({
  lang,
  isOpen,
  onUnlock,
  onClose,
}) => {
  const [mode, setMode] = useState<'waitlist' | 'password'>('waitlist');
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [contactInput, setContactInput] = useState('');
  const [waitlistConfirmed, setWaitlistConfirmed] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const copy = UI_COPY[lang].vault;

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setWaitlistConfirmed(true);
    setContactInput('');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = passwordInput.trim().toUpperCase();
    if (VALID_PASSWORDS.includes(cleaned)) {
      setPasswordError('');
      setPasswordInput('');
      onUnlock();
    } else {
      setPasswordError(copy.passwordError);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#ECEAE3] text-[#141416] flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-gate-title"
    >
      <div className="px-6 md:px-10 h-16 flex items-center justify-between border-b border-[#D6D2C9]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#5A5854]">
          <Lock className="w-3.5 h-3.5 text-[#9E2427]" />
          <span>{copy.topLabel}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] px-3.5 inline-flex items-center gap-2 text-xs font-medium text-[#141416] hover:text-[#9E2427] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{copy.exitTeaser}</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        {/* Pumping Black Heart Motif */}
        <div className="relative mb-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 m-auto w-36 h-36 rounded-full bg-[#9E2427]/15 blur-2xl animate-heartbeat-halo pointer-events-none"
          />
          <ScarredHeartLogo
            variant="editorial"
            strokeColor="#111113"
            sutureColor="#B02226"
            beating
            filledBlack
            className="relative w-32 h-40 sm:w-40 sm:h-48"
          />
        </div>

        <p className="text-xs font-mono text-[#5A5854] tracking-wide mb-2">
          {copy.subKicker}
        </p>

        <h2
          id="vault-gate-title"
          className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#141416] max-w-xl"
        >
          {copy.headline}
        </h2>

        <div
          aria-label="Countdown to vault opening"
          className="mt-8 grid grid-cols-4 gap-3 sm:gap-6 border-y border-[#D6D2C9] py-5 px-4 sm:px-8"
        >
          {[
            { value: pad(days), label: copy.units.days },
            { value: pad(hours), label: copy.units.hours },
            { value: pad(minutes), label: copy.units.minutes },
            { value: pad(seconds), label: copy.units.seconds },
          ].map((unit) => (
            <div key={unit.label} className="min-w-[64px] sm:min-w-[84px]">
              <p className="font-mono text-2xl sm:text-4xl font-medium tabular-nums text-[#141416]">
                {unit.value}
              </p>
              <p className="mt-1 text-[11px] text-[#5A5854]">{unit.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 w-full max-w-md">
          <div className="grid grid-cols-2 border border-[#D6D2C9] bg-[#E3E0D8] p-1">
            <button
              type="button"
              onClick={() => setMode('waitlist')}
              className={`min-h-[40px] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'waitlist'
                  ? 'bg-[#141416] text-[#F2F0EC]'
                  : 'text-[#5A5854] hover:text-[#141416]'
              }`}
            >
              {copy.tabWaitlist}
            </button>
            <button
              type="button"
              onClick={() => setMode('password')}
              className={`min-h-[40px] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'password'
                  ? 'bg-[#141416] text-[#F2F0EC]'
                  : 'text-[#5A5854] hover:text-[#141416]'
              }`}
            >
              {copy.tabPassword}
            </button>
          </div>

          {mode === 'waitlist' ? (
            <div className="mt-4">
              {waitlistConfirmed ? (
                <div className="p-5 bg-[#FAF9F7] border border-[#D6D2C9] text-left space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#141416]">
                    <Check className="w-4 h-4 text-[#9E2427]" />
                    <span>{copy.waitlistConfirmedTitle}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#5A5854]">
                    {copy.waitlistConfirmedBody}
                  </p>
                  <button
                    type="button"
                    onClick={onUnlock}
                    className="min-h-[42px] w-full bg-[#141416] text-[#F2F0EC] text-xs font-medium hover:bg-[#9E2427] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                    <span>{copy.unlockNow}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                  <p className="text-xs text-[#5A5854] leading-relaxed">
                    {copy.waitlistPrompt}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="vault-contact" className="sr-only">
                      {copy.contactPlaceholder}
                    </label>
                    <input
                      id="vault-contact"
                      type="text"
                      required
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      placeholder={copy.contactPlaceholder}
                      className="flex-1 min-h-[46px] px-4 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] placeholder:text-[#7A7772] focus:border-[#141416] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-[46px] px-5 bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#9E2427] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <span>{copy.requestKey}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-3">
              <p className="text-xs text-[#5A5854]">
                {copy.passwordPrompt}{' '}
                <span className="font-mono text-[#141416]">{copy.passwordHint}</span>.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="vault-password" className="sr-only">
                  {copy.passwordPlaceholder}
                </label>
                <input
                  id="vault-password"
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError('');
                  }}
                  placeholder={copy.passwordPlaceholder}
                  className="flex-1 min-h-[46px] px-4 bg-[#FAF9F7] border border-[#D6D2C9] text-sm font-mono tracking-widest text-[#141416] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#7A7772] focus:border-[#141416] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-6 bg-[#9E2427] text-[#F7F6F3] text-sm font-medium hover:bg-[#821B1E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.unlockBtn}
                </button>
              </div>
              {passwordError && (
                <p role="alert" className="text-xs text-[#9E2427] text-left">
                  {passwordError}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      <div className="px-6 py-4 border-t border-[#D6D2C9] text-center text-xs text-[#5A5854]">
        {copy.bottomNote}
      </div>
    </div>
  );
};
