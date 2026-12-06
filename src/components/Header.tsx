import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/translations';
import { ScarredHeartLogo } from './ScarredHeartLogo';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenLogoDownload: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  bagCount,
  onOpenBag,
  onOpenLogoDownload,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const navLinks = [
    { label: copy.campaign, href: '#vault-film' },
    { label: copy.collections, href: '#drop-01' },
    { label: copy.identity, href: '#our-identity' },
    { label: copy.about, href: '#about-im' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F2F0EC]/95 backdrop-blur-sm border-b border-[#D9D5CC]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark with Non-Stop Beating Heart */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-[-0.03em] text-[#141416] hover:text-[#9E2427] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span
            role="button"
            tabIndex={0}
            title={copy.downloadHeartHint}
            aria-label={copy.downloadHeartHint}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onOpenLogoDownload();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onOpenLogoDownload();
              }
            }}
            className="inline-flex transition-transform duration-200 ease-out group-hover:scale-110"
          >
            <ScarredHeartLogo
              className="w-6 h-7 shrink-0"
              strokeColor="currentColor"
              sutureColor="#9E2427"
              variant="compact"
              beating
            />
          </span>
          <span>immermensch</span>
        </a>

        {/* Zone 2: 4 Clean Intuitive Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5A5854]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#141416] hover:-translate-y-px transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#9E2427] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher (EN / VI) + Shopping Bag Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[40px] px-3 py-2 text-xs font-mono font-medium border border-[#D6D2C9] bg-[#FAF9F7] text-[#141416] hover:border-[#141416] hover:bg-[#141416] hover:text-[#F2F0EC] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={
              lang === 'en' ? 'Switch language to Vietnamese' : 'Chuyển ngôn ngữ sang tiếng Anh'
            }
          >
            <span className={lang === 'en' ? 'font-semibold underline underline-offset-4' : 'opacity-60'}>
              EN
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            <span className={lang === 'vi' ? 'font-semibold underline underline-offset-4' : 'opacity-60'}>
              VI
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="group min-h-[40px] px-4 py-2 text-sm font-medium bg-[#141416] text-[#F2F0EC] hover:bg-[#9E2427] hover:-translate-y-0.5 hover:shadow-[0_6px_16px_-4px_rgba(158,36,39,0.45)] active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`${copy.bag} (${bagCount})`}
          >
            <span>{copy.bag}</span>
            <span className="ml-2 font-mono tabular-nums text-xs text-[#E3C9C9] group-hover:text-[#FAF9F7] transition-colors duration-150">
              ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141416] border border-[#D9D5CC] hover:bg-[#141416] hover:text-[#F2F0EC] hover:border-[#141416] transition-colors duration-150 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#D9D5CC] bg-[#F2F0EC] px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#141416] border-b border-[#E5E1D9] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
