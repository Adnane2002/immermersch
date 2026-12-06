import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/translations';
import { ScarredHeartLogo } from './ScarredHeartLogo';

interface LogoDownloadModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

type LogoStyleOption = 'compact' | 'editorial' | 'filledBlack';
type InkColorOption = 'dark' | 'light';

export const LogoDownloadModal: React.FC<LogoDownloadModalProps> = ({
  lang,
  isOpen,
  onClose,
}) => {
  const [styleOption, setStyleOption] = useState<LogoStyleOption>('compact');
  const [inkOption, setInkOption] = useState<InkColorOption>('dark');
  const [downloadedLabel, setDownloadedLabel] = useState<string | null>(null);
  const svgContainerRef = useRef<HTMLDivElement | null>(null);

  const copy = UI_COPY[lang].logoModal;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFilledBlack = styleOption === 'filledBlack';
  const variant = styleOption === 'compact' ? 'compact' : 'editorial';
  const strokeColor = isFilledBlack
    ? '#111113'
    : inkOption === 'dark'
      ? '#141416'
      : '#F2F0EC';
  const sutureColor = inkOption === 'dark' || isFilledBlack ? '#9E2427' : '#C23337';

  const getCleanSvgString = (): string | null => {
    const svgEl = svgContainerRef.current?.querySelector('svg');
    if (!svgEl) return null;
    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    cloned.removeAttribute('class');
    cloned.removeAttribute('aria-hidden');
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    cloned.setAttribute('width', '2000');
    cloned.setAttribute('height', '2400');
    return new XMLSerializer().serializeToString(cloned);
  };

  const triggerFileDownload = (url: string, filename: string, label: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadedLabel(label);
    window.setTimeout(() => {
      setDownloadedLabel((curr) => (curr === label ? null : curr));
    }, 2200);
  };

  const handleDownloadSvg = () => {
    const svgString = getCleanSvgString();
    if (!svgString) return;
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const suffix = isFilledBlack ? 'black-heart' : `${styleOption}-${inkOption}`;
    triggerFileDownload(url, `immermensch-heart-logo-${suffix}.svg`, 'SVG');
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadPng = () => {
    const svgString = getCleanSvgString();
    if (!svgString) return;
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 2000;
      canvas.height = 2400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((pngBlob) => {
          if (!pngBlob) return;
          const pngUrl = URL.createObjectURL(pngBlob);
          const suffix = isFilledBlack ? 'black-heart' : `${styleOption}-${inkOption}`;
          triggerFileDownload(
            pngUrl,
            `immermensch-heart-logo-${suffix}-2000px.png`,
            'PNG'
          );
          window.setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
        }, 'image/png');
      }
      URL.revokeObjectURL(svgUrl);
    };
    img.src = svgUrl;
  };

  const previewDarkBg = !isFilledBlack && inkOption === 'light';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121214]/70 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-download-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[540px] bg-[#F2F0EC] border border-[#D6D2C9]">
        <div className="px-6 py-4 border-b border-[#D6D2C9] flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] text-[#5A5854]">{copy.kicker}</p>
            <h2
              id="logo-download-title"
              className="font-display text-lg font-semibold text-[#141416]"
            >
              {copy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 inline-flex items-center justify-center text-[#141416] hover:bg-[#E5E1D9] transition-colors cursor-pointer"
            aria-label="Close logo export"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div
            ref={svgContainerRef}
            className={`w-full h-56 border border-[#D6D2C9] flex items-center justify-center transition-colors ${
              previewDarkBg ? 'bg-[#141416]' : 'bg-[#FAF9F7]'
            }`}
          >
            <ScarredHeartLogo
              variant={variant}
              strokeColor={strokeColor}
              sutureColor={sutureColor}
              filledBlack={isFilledBlack}
              className="w-36 h-44"
            />
          </div>

          <div>
            <p className="text-xs text-[#5A5854] mb-2">{copy.styleLabel}</p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'compact', label: copy.styles.compact },
                  { id: 'editorial', label: copy.styles.editorial },
                  { id: 'filledBlack', label: copy.styles.filledBlack },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStyleOption(opt.id)}
                  className={`min-h-[40px] px-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    styleOption === opt.id
                      ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                      : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9] hover:border-[#141416]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {!isFilledBlack && (
            <div>
              <p className="text-xs text-[#5A5854] mb-2">{copy.inkLabel}</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setInkOption('dark')}
                  className={`min-h-[40px] px-3 text-xs font-medium border transition-colors cursor-pointer ${
                    inkOption === 'dark'
                      ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                      : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9]'
                  }`}
                >
                  {copy.inkDark}
                </button>
                <button
                  type="button"
                  onClick={() => setInkOption('light')}
                  className={`min-h-[40px] px-3 text-xs font-medium border transition-colors cursor-pointer ${
                    inkOption === 'light'
                      ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                      : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9]'
                  }`}
                >
                  {copy.inkLight}
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="min-h-[46px] px-4 bg-[#141416] text-[#F2F0EC] text-xs font-medium hover:bg-[#9E2427] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{copy.downloadPng}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="min-h-[46px] px-4 border border-[#141416] text-[#141416] text-xs font-medium hover:bg-[#141416] hover:text-[#F2F0EC] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{copy.downloadSvg}</span>
            </button>
          </div>

          {downloadedLabel && (
            <p
              role="status"
              className="text-xs text-[#9E2427] flex items-center justify-center gap-1.5 font-medium"
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {downloadedLabel} — {copy.savedSuffix}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
