import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Lock,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { HeartbeatSplash } from './components/HeartbeatSplash';
import { LogoDownloadModal } from './components/LogoDownloadModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ResilientImage } from './components/ResilientImage';
import { ScarredHeartLogo } from './components/ScarredHeartLogo';
import { VaultGateOverlay } from './components/VaultGateOverlay';
import {
  DROP_PIECES,
  DropPiece,
  FILM_REELS,
  formatVnd,
  GarmentSize,
  tText,
} from './data/catalog';
import { Language, UI_COPY } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [showSplash, setShowSplash] = useState(true);
  const [vaultGateOpen, setVaultGateOpen] = useState(false);
  const [logoDownloadOpen, setLogoDownloadOpen] = useState(false);

  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isFilmPlaying, setIsFilmPlaying] = useState(true);

  const [activePiece, setActivePiece] = useState<DropPiece | null>(null);
  const [activePieceInitialView, setActivePieceInitialView] = useState<
    'garment' | 'macro' | 'fit'
  >('garment');

  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [dispatchContact, setDispatchContact] = useState('');
  const [dispatchSubscribed, setDispatchSubscribed] = useState(false);

  const copy = UI_COPY[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'vi' : 'en'));
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  useEffect(() => {
    if (!isFilmPlaying || vaultGateOpen || showSplash) return;
    const interval = window.setInterval(() => {
      setActiveReelIndex((prev) => (prev + 1) % FILM_REELS.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isFilmPlaying, vaultGateOpen, showSplash]);

  const activeReel = FILM_REELS[activeReelIndex];

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  };

  const openPieceDossier = (
    piece: DropPiece,
    view: 'garment' | 'macro' | 'fit' = 'garment'
  ) => {
    setActivePieceInitialView(view);
    setActivePiece(piece);
  };

  const handleAddToBag = (piece: DropPiece, size: GarmentSize, quantity = 1) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.piece.id === piece.id && item.size === size
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { piece, size, quantity }];
    });
    showToast(copy.toast.reserved(piece.name, size));
  };

  const handleUpdateQuantity = (pieceId: string, size: GarmentSize, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.piece.id === pieceId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (pieceId: string, size: GarmentSize) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.piece.id === pieceId && item.size === size))
    );
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dispatchContact.trim()) return;
    setDispatchSubscribed(true);
    setDispatchContact('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F2F0EC] text-[#141416]">
      {showSplash && (
        <HeartbeatSplash
          lang={lang}
          durationMs={3000}
          onComplete={handleSplashComplete}
        />
      )}

      {/* 30-Day Password & SMS/Email Teaser Vault Gate */}
      <VaultGateOverlay
        lang={lang}
        isOpen={vaultGateOpen}
        onUnlock={() => {
          setVaultGateOpen(false);
          showToast(copy.toast.vaultUnlocked);
        }}
        onClose={() => setVaultGateOpen(false)}
      />

      {/* Top Bar with Non-Stop Beating Heart & EN / VI Language Toggle */}
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenLogoDownload={() => setLogoDownloadOpen(true)}
      />

      <main className="flex-1">
        {/* SECTION 1: FULL-BLEED RAW 16MM HANOI FILM LOOP */}
        <section
          id="vault-film"
          aria-label="Hanoi 16mm Raw Film Loop"
          className="relative w-full min-h-[82vh] bg-[#101012] text-[#F2F0EC] overflow-hidden flex flex-col justify-between border-b border-[#26262A]"
        >
          <div className="absolute inset-0 overflow-hidden">
            {FILM_REELS.map((reel, idx) => (
              <div
                key={reel.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  idx === activeReelIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={reel.image}
                  alt={reel.imageAlt}
                  fallbackTitle={tText(reel.title, lang)}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover object-center animate-film-drift ${
                    isFilmPlaying ? '' : 'animate-film-paused'
                  }`}
                />
              </div>
            ))}

            <div className="absolute inset-0 film-grain-overlay pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/92 via-[#0D0D0F]/40 to-[#0D0D0F]/55 pointer-events-none"
            />
          </div>

          {/* Top Film Metadata Strip */}
          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 md:px-10 pt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#D6D2C9]">
              <span>{tText(activeReel.index, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{tText(activeReel.location, lang)}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline text-[#A6A39D]">
                {tText(activeReel.stockNote, lang)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFilmPlaying((p) => !p)}
                className="min-h-[38px] px-3.5 bg-[#141416]/75 border border-[#F2F0EC]/25 text-xs font-medium text-[#F2F0EC] hover:bg-[#141416] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                {isFilmPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{copy.hero.pauseLoop}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{copy.hero.playLoop}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setVaultGateOpen(true)}
                className="min-h-[38px] px-3.5 bg-[#141416]/75 border border-[#C23337]/60 text-xs font-medium text-[#F2F0EC] hover:bg-[#9E2427] hover:border-[#9E2427] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{copy.hero.teaserGate}</span>
              </button>
            </div>
          </div>

          {/* Bottom Editorial Hero Content & Reel Selector */}
          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 md:px-10 pb-10 md:pb-14 pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#E8B8B9] tracking-wide mb-4">
                  {copy.hero.kicker}
                </p>

                <h1 className="font-display font-semibold tracking-[-0.03em] text-[#F2F0EC] leading-[1.06] text-[clamp(2.3rem,4.2vw,3.8rem)] max-w-2xl">
                  {copy.hero.headline}
                </h1>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#DCD8D0] max-w-[54ch]">
                  {tText(activeReel.caption, lang)} {copy.hero.bodySuffix}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#drop-01"
                    className="min-h-[48px] px-6 py-3 bg-[#F2F0EC] text-[#141416] text-sm font-medium hover:bg-[#9E2427] hover:text-[#FAF9F7] transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>{copy.hero.scrollCta}</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      const target =
                        DROP_PIECES.find((p) => p.id === activeReel.linkedPieceId) ||
                        DROP_PIECES[0];
                      openPieceDossier(target, 'macro');
                    }}
                    className="min-h-[48px] px-5 py-3 border border-[#F2F0EC]/40 text-[#F2F0EC] text-sm font-medium hover:border-[#F2F0EC] hover:bg-[#141416]/60 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    <span>{copy.hero.inspectFeatured}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-2">
                <p className="text-[11px] font-mono text-[#A6A39D] mb-1">
                  {copy.hero.switchReel}
                </p>
                {FILM_REELS.map((reel, idx) => {
                  const isActive = idx === activeReelIndex;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReelIndex(idx)}
                      className={`w-full text-left px-4 py-3 border transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                        isActive
                          ? 'bg-[#F2F0EC]/14 border-[#F2F0EC] text-[#F2F0EC]'
                          : 'bg-[#121214]/65 border-[#F2F0EC]/18 text-[#C5C1B9] hover:border-[#F2F0EC]/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] text-[#E8B8B9] block">
                          {tText(reel.index, lang)} · {tText(reel.location, lang)}
                        </span>
                        <span className="text-xs sm:text-sm font-medium truncate block mt-0.5">
                          {tText(reel.title, lang)}
                        </span>
                      </div>
                      <span className="font-mono text-xs shrink-0">
                        {isActive ? copy.hero.playing : '0' + (idx + 1)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: DROP 01 SINGLE VERTICAL EDITORIAL OUTFIT SCROLL */}
        <section
          id="drop-01"
          aria-labelledby="drop-01-heading"
          className="py-16 md:py-24 border-b border-[#D6D2C9]"
        >
          <div className="max-w-[1360px] mx-auto px-5 md:px-10">
            <div className="pb-10 border-b border-[#D6D2C9] flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-mono text-[#5A5854] mb-2">
                  {copy.drop.kicker}
                </p>
                <h2
                  id="drop-01-heading"
                  className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#141416]"
                >
                  {copy.drop.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#5A5854] max-w-md">
                {copy.drop.intro}
              </p>
            </div>

            <div className="divide-y divide-[#D6D2C9]">
              {DROP_PIECES.map((piece, idx) => {
                const pairedPiece = DROP_PIECES.find((p) => p.id === piece.pairedPieceId);
                const isReversed = idx % 2 === 1;

                return (
                  <article
                    key={piece.id}
                    className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
                  >
                    <div
                      className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="sm:col-span-8 relative overflow-hidden bg-[#E6E2DA] border border-[#D6D2C9] group">
                        <button
                          type="button"
                          onClick={() => openPieceDossier(piece, 'garment')}
                          className="block w-full h-full aspect-[4/3] sm:aspect-auto sm:min-h-[420px] cursor-pointer text-left"
                          aria-label={piece.name}
                        >
                          <ResilientImage
                            src={piece.image}
                            alt={piece.imageAlt}
                            fallbackTitle={piece.name}
                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>

                      <div className="sm:col-span-4 flex flex-row sm:flex-col gap-4">
                        <button
                          type="button"
                          onClick={() => openPieceDossier(piece, 'macro')}
                          className="flex-1 relative overflow-hidden bg-[#18181B] border border-[#D6D2C9] group cursor-pointer text-left"
                          aria-label={`${copy.drop.macroCta} — ${piece.name}`}
                        >
                          <ResilientImage
                            src={piece.macroImage}
                            alt={tText(piece.macroCaption, lang)}
                            className="w-full h-full min-h-[160px] object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#121214]/90 to-transparent">
                            <span className="font-mono text-[10px] text-[#E8C5C5] block">
                              {copy.drop.macroBadge}
                            </span>
                            <span className="text-xs font-medium text-[#F2F0EC]">
                              {copy.drop.macroCta}
                            </span>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => openPieceDossier(piece, 'fit')}
                          className="flex-1 relative overflow-hidden bg-[#18181B] border border-[#D6D2C9] group cursor-pointer text-left"
                          aria-label={`${copy.drop.fitCta} — ${piece.name}`}
                        >
                          <ResilientImage
                            src={piece.fitReelImage}
                            alt={tText(piece.fitReelLocation, lang)}
                            className="w-full h-full min-h-[160px] object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#121214]/90 to-transparent">
                            <span className="font-mono text-[10px] text-[#E8C5C5] block">
                              {copy.drop.fitBadge}
                            </span>
                            <span className="text-xs font-medium text-[#F2F0EC]">
                              {copy.drop.fitCta}
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 flex flex-col justify-between ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D6D2C9]">
                          <span className="font-mono text-sm font-medium tabular-nums text-[#9E2427]">
                            {piece.editionNumber}
                          </span>
                          <span className="text-xs text-[#5A5854]">
                            {tText(piece.lookTitle, lang)} ·{' '}
                            {copy.drop.leftCount(piece.remainingCount)}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#141416]">
                          <button
                            type="button"
                            onClick={() => openPieceDossier(piece, 'garment')}
                            className="text-left hover:text-[#9E2427] transition-colors cursor-pointer"
                          >
                            {piece.name}
                          </button>
                        </h3>

                        <div className="mt-2 flex items-baseline gap-3">
                          <span className="font-mono text-xl font-medium tabular-nums text-[#141416]">
                            {formatVnd(piece.priceVnd)}
                          </span>
                          <span className="text-xs text-[#5A5854]">
                            {copy.drop.domesticNote}
                          </span>
                        </div>

                        <p className="mt-4 text-[15px] leading-relaxed text-[#3E3C39]">
                          {tText(piece.storyNote, lang)}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#DCD8CF] space-y-1.5 text-xs">
                          <p className="text-[#141416]">
                            <span className="text-[#5A5854] mr-2">
                              {copy.drop.weightLabel}
                            </span>
                            <span className="font-medium">
                              {tText(piece.tactileSpecs.fabricWeight, lang)}
                            </span>
                          </p>
                          <p className="text-[#141416]">
                            <span className="text-[#5A5854] mr-2">
                              {copy.drop.hardwareLabel}
                            </span>
                            <span>{tText(piece.tactileSpecs.redStitchDetail, lang)}</span>
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openPieceDossier(piece, 'garment')}
                            className="min-h-[46px] px-5 bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#9E2427] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                          >
                            {copy.drop.inspectCta}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToBag(piece, 'M', 1)}
                            className="min-h-[46px] px-4 border border-[#141416] text-[#141416] text-sm font-medium hover:bg-[#141416] hover:text-[#F2F0EC] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                          >
                            {copy.drop.quickAdd}
                          </button>
                        </div>
                      </div>

                      {pairedPiece && (
                        <div className="mt-8 pt-4 border-t border-[#D6D2C9] flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-14 h-12 shrink-0 overflow-hidden bg-[#E5E1D9] border border-[#D6D2C9]">
                              <ResilientImage
                                src={pairedPiece.image}
                                alt={pairedPiece.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] text-[#5A5854]">
                                {tText(piece.pairedRole, lang)} · {pairedPiece.editionNumber}
                              </p>
                              <p className="text-xs font-semibold text-[#141416] truncate">
                                {pairedPiece.name} ·{' '}
                                <span className="font-mono font-normal tabular-nums">
                                  {formatVnd(pairedPiece.priceVnd)}
                                </span>
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => openPieceDossier(pairedPiece, 'garment')}
                            className="text-xs font-medium text-[#141416] underline underline-offset-4 hover:text-[#9E2427] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copy.drop.viewPair}
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: OUR IDENTITY — PHILOSOPHY & BRAND STORY */}
        <section
          id="our-identity"
          aria-labelledby="philosophy-heading"
          className="bg-[#121214] text-[#F2F0EC] py-20 md:py-28"
        >
          <div className="max-w-[1360px] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <div className="border border-[#2A2A2E] bg-[#18181B] p-8 sm:p-10 flex flex-col justify-between min-h-[440px]">
                  <div className="flex items-center justify-between text-xs font-mono text-[#A6A39D]">
                    <span>{copy.identity.immer}</span>
                    <span>{copy.identity.mensch}</span>
                  </div>

                  <div className="flex-1 flex items-center justify-center py-8">
                    <ScarredHeartLogo
                      variant="editorial"
                      strokeColor="#F2F0EC"
                      sutureColor="#C23337"
                      className="w-48 h-56 sm:w-56 sm:h-68"
                    />
                  </div>

                  <div className="pt-5 border-t border-[#2A2A2E] space-y-1.5">
                    <p className="font-display text-sm font-semibold text-[#F2F0EC]">
                      {copy.identity.emblemTitle}
                    </p>
                    <p className="text-xs leading-relaxed text-[#A6A39D]">
                      {copy.identity.emblemCaption}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#E8B8B9] tracking-wide mb-4">
                  {copy.identity.kicker}
                </p>

                <h2
                  id="philosophy-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.02em] leading-[1.12] text-[#F2F0EC] max-w-2xl"
                >
                  {copy.identity.headline}
                </h2>

                <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#CFCBC4] max-w-[60ch] tracking-[0.01em]">
                  <p>
                    <span className="text-[#F2F0EC] font-medium">
                      {copy.identity.p1Prefix}
                    </span>{' '}
                    {copy.identity.p1Middle}{' '}
                    <span className="italic text-[#F2F0EC]">{copy.identity.p1Italic}</span>{' '}
                    {copy.identity.p1Body}
                  </p>
                  <p>{copy.identity.p2}</p>
                </div>

                <div className="mt-10 pt-8 border-t border-[#2A2A2E] grid grid-cols-1 sm:grid-cols-3 gap-7">
                  {copy.identity.chapters.map((chapter) => (
                    <div key={chapter.index}>
                      <p className="font-mono text-xs text-[#D65A5E] mb-2">
                        {chapter.index}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-[#F2F0EC] mb-1.5">
                        {chapter.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#A6A39D]">
                        {chapter.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-9 pt-6 border-t border-[#2A2A2E] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setVaultGateOpen(true)}
                    className="min-h-[46px] px-5 bg-[#F2F0EC] text-[#141416] text-sm font-medium hover:bg-[#9E2427] hover:text-[#FAF9F7] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{copy.identity.openVaultBtn}</span>
                  </button>
                  <a
                    href="#drop-01"
                    className="text-sm text-[#CFCBC4] underline underline-offset-4 hover:text-[#F2F0EC] transition-colors whitespace-nowrap"
                  >
                    {copy.identity.exploreDropLink}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 4: ABOUT IM — HANOI STUDIO & PRIVATE SMS/EMAIL DISPATCH */}
      <footer id="about-im" className="bg-[#ECE9E2] border-t border-[#D6D2C9]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#D6D2C9]">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-[-0.03em] text-[#141416]">
                <ScarredHeartLogo
                  className="w-6 h-7"
                  strokeColor="#141416"
                  sutureColor="#9E2427"
                  variant="compact"
                />
                <span>immermensch</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5854] max-w-sm">
                {copy.footer.tagline}
              </p>
              <p className="mt-4 text-xs text-[#5A5854]">{copy.footer.studioLine}</p>
            </div>

            <div className="lg:col-span-3 text-sm space-y-2.5">
              <p className="text-xs font-medium text-[#5A5854] mb-3">
                {copy.footer.exploreHeading}
              </p>
              <div>
                <a href="#vault-film" className="hover:text-[#9E2427] transition-colors">
                  {copy.footer.campaignLink}
                </a>
              </div>
              <div>
                <a href="#drop-01" className="hover:text-[#9E2427] transition-colors">
                  {copy.footer.collectionsLink}
                </a>
              </div>
              <div>
                <a href="#our-identity" className="hover:text-[#9E2427] transition-colors">
                  {copy.footer.identityLink}
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setVaultGateOpen(true)}
                  className="hover:text-[#9E2427] transition-colors cursor-pointer"
                >
                  {copy.footer.vaultLink}
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setLogoDownloadOpen(true)}
                  className="hover:text-[#9E2427] transition-colors cursor-pointer"
                >
                  {copy.footer.logoLink}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#5A5854] mb-2">
                {copy.footer.dispatchHeading}
              </p>
              <p className="text-sm text-[#3E3C39] leading-relaxed mb-4">
                {copy.footer.dispatchBody}
              </p>

              {dispatchSubscribed ? (
                <div className="p-3.5 bg-[#FAF9F7] border border-[#D6D2C9] flex items-center gap-2.5 text-sm text-[#141416]">
                  <Check className="w-4 h-4 text-[#9E2427] shrink-0" />
                  <span>{copy.footer.dispatchConfirmed}</span>
                </div>
              ) : (
                <form onSubmit={handleDispatchSubmit} className="flex items-stretch gap-2">
                  <label htmlFor="dispatch-contact" className="sr-only">
                    {copy.footer.dispatchPlaceholder}
                  </label>
                  <input
                    id="dispatch-contact"
                    type="text"
                    required
                    value={dispatchContact}
                    onChange={(e) => setDispatchContact(e.target.value)}
                    placeholder={copy.footer.dispatchPlaceholder}
                    className="flex-1 min-w-0 min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] placeholder:text-[#7A7772] focus:border-[#141416] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#9E2427] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.footer.dispatchBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A5854]">
            <p>
              © {new Date().getFullYear()} {copy.footer.copyrightSuffix}
            </p>
            <p>{copy.footer.regionNote}</p>
          </div>
        </div>
      </footer>

      {/* 50/50 Tactile Proof & Vietnamese Fit Visualizer Product Dossier */}
      <ProductDetailModal
        lang={lang}
        piece={activePiece}
        initialView={activePieceInitialView}
        onClose={() => setActivePiece(null)}
        onSelectPiece={(next) => {
          setActivePieceInitialView('garment');
          setActivePiece(next);
        }}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-Over Vault Bag & Vietnam Domestic Checkout Drawer */}
      <CartDrawer
        lang={lang}
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      {/* Brand Emblem PNG / SVG Download Modal */}
      <LogoDownloadModal
        lang={lang}
        isOpen={logoDownloadOpen}
        onClose={() => setLogoDownloadOpen(false)}
      />

      {/* Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#141416] text-[#F2F0EC] px-4 py-3 border border-[#2E2E33] shadow-lg flex items-center gap-3 text-xs"
        >
          <Check className="w-3.5 h-3.5 text-[#D65A5E] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="ml-2 font-medium underline underline-offset-4 hover:text-[#E8C5C5] whitespace-nowrap cursor-pointer"
          >
            {copy.toast.viewBag}
          </button>
        </div>
      )}
    </div>
  );
}
