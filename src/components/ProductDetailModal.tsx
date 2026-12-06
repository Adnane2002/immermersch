import React, { useEffect, useState } from 'react';
import { Check, Minus, Pause, Play, Plus, Search, X } from 'lucide-react';
import {
  DROP_PIECES,
  DropPiece,
  formatVnd,
  GarmentSize,
  PACKAGING_ARTIFACTS,
  PACKAGING_IMAGE,
  tText,
} from '../data/catalog';
import { Language, UI_COPY } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  lang: Language;
  piece: DropPiece | null;
  initialView?: 'garment' | 'macro' | 'fit';
  onClose: () => void;
  onSelectPiece: (piece: DropPiece) => void;
  onAddToBag: (piece: DropPiece, size: GarmentSize, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  lang,
  piece,
  initialView = 'garment',
  onClose,
  onSelectPiece,
  onAddToBag,
}) => {
  const [activeView, setActiveView] = useState<'garment' | 'macro' | 'fit'>(initialView);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [selectedProfileId, setSelectedProfileId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [fitReelPlaying, setFitReelPlaying] = useState(true);

  const [loupeActive, setLoupeActive] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 });

  const copy = UI_COPY[lang].pdp;

  useEffect(() => {
    if (piece) {
      setActiveView(initialView);
      setSelectedSize('M');
      setSelectedProfileId(piece.fitProfiles[1]?.id || piece.fitProfiles[0]?.id || '');
      setQuantity(1);
      setJustAdded(false);
      setFitReelPlaying(true);
      setLoupeActive(false);
    }
  }, [piece, initialView]);

  useEffect(() => {
    if (!piece) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [piece, onClose]);

  if (!piece) return null;

  const activeProfile =
    piece.fitProfiles.find((p) => p.id === selectedProfileId) || piece.fitProfiles[0];
  const pairedPiece = DROP_PIECES.find((p) => p.id === piece.pairedPieceId) || null;

  const handleAdd = () => {
    onAddToBag(piece, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1400);
  };

  const handleMacroPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLoupePos({ x, y });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121214]/70 backdrop-blur-[2px] p-0 md:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-artifact-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[1260px] bg-[#F2F0EC] border border-[#D6D2C9] max-h-[100dvh] md:max-h-[92vh] overflow-y-auto">
        {/* Sticky Dossier Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-8 h-14 bg-[#F2F0EC]/95 backdrop-blur-sm border-b border-[#D6D2C9]">
          <div className="flex items-center gap-2 text-xs text-[#5A5854] truncate">
            <span className="font-mono text-[#141416] tabular-nums">
              {copy.editionPrefix} {piece.editionNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{piece.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{tText(piece.fabricBadge, lang)}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 text-[#141416] hover:bg-[#E5E1D9] transition-colors cursor-pointer shrink-0"
            aria-label="Close garment dossier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 50 / 50 Split: Left Half = Tactile Proof & VN Fit Visualizer | Right Half = Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT HALF */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#D6D2C9] bg-[#EAE7DF]">
            <div className="px-5 md:px-7 py-3 bg-[#EFECE6] border-b border-[#D6D2C9] flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-1"
                role="tablist"
                aria-label="Garment visual modes"
              >
                {(
                  [
                    { id: 'garment', label: copy.tabs.garment },
                    { id: 'macro', label: copy.tabs.macro },
                    { id: 'fit', label: copy.tabs.fit },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeView === tab.id}
                    onClick={() => setActiveView(tab.id)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      activeView === tab.id
                        ? 'bg-[#141416] text-[#F2F0EC]'
                        : 'text-[#5A5854] hover:text-[#141416]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Visual Viewport */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161619]">
              {activeView === 'garment' && (
                <ResilientImage
                  src={piece.image}
                  alt={piece.imageAlt}
                  fallbackTitle={piece.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              )}

              {activeView === 'macro' && (
                <div
                  className="relative w-full h-full overflow-hidden cursor-crosshair select-none"
                  onMouseEnter={() => setLoupeActive(true)}
                  onMouseLeave={() => setLoupeActive(false)}
                  onMouseMove={handleMacroPointerMove}
                  onClick={() => setLoupeActive((prev) => !prev)}
                >
                  <ResilientImage
                    src={piece.macroImage}
                    alt={tText(piece.macroCaption, lang)}
                    fallbackTitle={`${piece.name} macro weave`}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-150 ease-out"
                  />
                  {loupeActive && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        backgroundImage: `url(${piece.macroImage})`,
                        backgroundSize: '220%',
                        backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                      }}
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#121214]/85 via-[#121214]/45 to-transparent flex items-end justify-between gap-3">
                    <p className="text-xs text-[#F2F0EC] leading-relaxed max-w-md">
                      {tText(piece.macroCaption, lang)}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#E8C5C5] whitespace-nowrap shrink-0">
                      <Search className="w-3.5 h-3.5" />
                      <span>{loupeActive ? copy.loupeActive : copy.loupePrompt}</span>
                    </span>
                  </div>
                </div>
              )}

              {activeView === 'fit' && (
                <div className="relative w-full h-full overflow-hidden bg-[#121214]">
                  <ResilientImage
                    src={piece.fitReelImage}
                    alt={tText(piece.fitReelLocation, lang)}
                    fallbackTitle={tText(piece.fitReelLocation, lang)}
                    loading="eager"
                    className={`w-full h-full object-cover animate-film-drift ${
                      fitReelPlaying ? '' : 'animate-film-paused'
                    }`}
                  />
                  <div className="absolute inset-0 film-grain-overlay pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#121214]/85 via-[#121214]/35 to-transparent flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] text-[#E8C5C5]">
                        {copy.fitStudyTag}
                      </p>
                      <p className="text-xs text-[#F2F0EC] mt-0.5">
                        {tText(piece.fitReelLocation, lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFitReelPlaying((p) => !p)}
                      className="min-h-[36px] px-3 bg-[#141416]/85 border border-[#F2F0EC]/30 text-[#F2F0EC] text-xs inline-flex items-center gap-1.5 hover:bg-[#9E2427] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {fitReelPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>{copy.pause}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>{copy.playLoop}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Technical Tactile Proof Specs Table */}
            <div className="p-5 md:p-7 bg-[#EFECE6] border-t border-[#D6D2C9]">
              <div className="flex items-baseline justify-between mb-4 gap-3">
                <h3 className="font-display text-base font-semibold text-[#141416]">
                  {copy.tactileHeading}
                </h3>
                <span className="font-mono text-xs text-[#9E2427] shrink-0">
                  {copy.verifiedSheet}
                </span>
              </div>

              <dl className="divide-y divide-[#DDD9D0] text-xs">
                {[
                  {
                    label: copy.specLabels.fabricWeight,
                    value: tText(piece.tactileSpecs.fabricWeight, lang),
                  },
                  {
                    label: copy.specLabels.yarnAndMill,
                    value: tText(piece.tactileSpecs.yarnAndMill, lang),
                  },
                  {
                    label: copy.specLabels.wovenLabel,
                    value: tText(piece.tactileSpecs.wovenLabel, lang),
                  },
                  {
                    label: copy.specLabels.redStitchDetail,
                    value: tText(piece.tactileSpecs.redStitchDetail, lang),
                  },
                  {
                    label: copy.specLabels.hardwareSpec,
                    value: tText(piece.tactileSpecs.hardwareSpec, lang),
                  },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-[#5A5854] font-medium">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8 text-[#141416] leading-relaxed">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Vietnamese Standard Fit & Silhouette Visualizer */}
            <div className="p-5 md:p-7 bg-[#E7E4DC] border-t border-[#D6D2C9]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-display text-base font-semibold text-[#141416]">
                  {copy.fitHeading}
                </h3>
                <span className="text-xs text-[#5A5854]">{copy.selectFrame}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {piece.fitProfiles.map((profile) => {
                  const isActive = activeProfile.id === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => {
                        setSelectedProfileId(profile.id);
                        setSelectedSize(profile.recommendedSize);
                      }}
                      className={`min-h-[42px] px-2.5 py-2 text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                          : 'bg-[#F5F3EE] text-[#141416] border-[#D6D2C9] hover:border-[#141416]'
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 p-3.5 bg-[#F5F3EE] border border-[#D6D2C9] text-xs">
                <p className="font-medium text-[#141416]">
                  {copy.recommendedSize}{' '}
                  <span className="font-mono text-[#9E2427]">
                    {activeProfile.recommendedSize}
                  </span>{' '}
                  <span className="text-[#5A5854] font-normal">
                    ({activeProfile.heightDisplay} / {activeProfile.weightKg} kg)
                  </span>
                </p>
                <p className="mt-1 text-[#3E3C39] leading-relaxed">
                  {tText(activeProfile.drapeNote, lang)}
                </p>
              </div>

              {/* Vietnamese Standard Measurement Table (Height/Weight + cm) */}
              <div className="mt-4 overflow-x-auto border border-[#D6D2C9] bg-[#FAF9F7]">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D6D2C9] text-[#5A5854] bg-[#F2F0EC]">
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.size}
                      </th>
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.vnFit}
                      </th>
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.chest}
                      </th>
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.length}
                      </th>
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.shoulder}
                      </th>
                      <th className="px-2.5 py-2 font-medium whitespace-nowrap">
                        {copy.tableHeaders.sleeve}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-mono tabular-nums text-[#141416]">
                    {piece.sizeGuide.map((row) => {
                      const isRecommended = row.size === activeProfile.recommendedSize;
                      return (
                        <tr
                          key={row.size}
                          className={`border-b border-[#ECE9E2] last:border-b-0 ${
                            isRecommended ? 'bg-[#F7ECEC] font-medium' : ''
                          }`}
                        >
                          <td className="px-2.5 py-2 whitespace-nowrap">
                            {row.size}
                            {isRecommended && (
                              <span className="ml-1 font-sans text-[10px] text-[#9E2427]">
                                {copy.fitTag}
                              </span>
                            )}
                          </td>
                          <td className="px-2.5 py-2 whitespace-nowrap text-[#5A5854]">
                            {row.vnHeightWeight}
                          </td>
                          <td className="px-2.5 py-2 whitespace-nowrap">{row.chestCm} cm</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">{row.lengthCm} cm</td>
                          <td className="px-2.5 py-2 whitespace-nowrap">
                            {row.shoulderCm} cm
                          </td>
                          <td className="px-2.5 py-2 whitespace-nowrap">{row.sleeveCm} cm</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT HALF: CONTIGUOUS PURCHASE MODULE + PACKAGING ARTIFACTS */}
          <div className="lg:col-span-6 p-5 md:p-8 flex flex-col justify-between bg-[#F2F0EC]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5A5854]">
                <span className="font-mono text-[#9E2427] tabular-nums">
                  {copy.remainingOf(piece.remainingCount, piece.editionTotal)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{tText(piece.colorway, lang)}</span>
              </div>

              <h2
                id="pdp-artifact-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#141416]"
              >
                {piece.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-2xl font-medium tabular-nums text-[#141416]">
                  {formatVnd(piece.priceVnd)}
                </span>
                <span className="text-xs text-[#5A5854]">{copy.shippingNote}</span>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[#3A3835]">
                {tText(piece.storyNote, lang)}
              </p>

              {/* Size Picker */}
              <div className="mt-6 pt-6 border-t border-[#D6D2C9]">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <span className="text-sm font-medium text-[#141416]">
                    {copy.selectSize} <span className="font-mono">{selectedSize}</span>
                  </span>
                  <span className="text-xs text-[#5A5854]">{copy.cutNote}</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {piece.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] text-sm font-mono border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                            : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9] hover:border-[#141416]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity + Primary Add to Bag CTA */}
              <div className="mt-5 flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[#D6D2C9] bg-[#FAF9F7]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-12 inline-flex items-center justify-center text-[#141416] hover:bg-[#E9E6DF] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-mono text-sm tabular-nums text-[#141416]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    className="w-11 h-12 inline-flex items-center justify-center text-[#141416] hover:bg-[#E9E6DF] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 min-h-[48px] px-5 text-sm font-medium transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                    justAdded
                      ? 'bg-[#9E2427] text-[#FAF9F7]'
                      : 'bg-[#141416] text-[#F2F0EC] hover:bg-[#9E2427]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{copy.reservedInBag}</span>
                    </>
                  ) : (
                    <span>
                      {copy.addToBag} ·{' '}
                      <span className="font-mono tabular-nums">
                        {formatVnd(piece.priceVnd * quantity)}
                      </span>
                    </span>
                  )}
                </button>
              </div>

              {/* What Arrives in the Box */}
              <div className="mt-7 pt-6 border-t border-[#D6D2C9]">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-display text-sm font-semibold text-[#141416]">
                    {copy.inBoxHeading}
                  </h3>
                  <span className="text-xs text-[#5A5854]">{copy.inBoxSub}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#EAE7DF] border border-[#D6D2C9] p-3.5">
                  <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-[#18181B]">
                    <ResilientImage
                      src={PACKAGING_IMAGE}
                      alt={copy.inBoxHeading}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <ul className="sm:col-span-7 space-y-2.5 text-xs">
                    {PACKAGING_ARTIFACTS.map((artifact) => (
                      <li key={artifact.index} className="leading-snug">
                        <p className="font-medium text-[#141416]">
                          <span className="font-mono text-[#9E2427] mr-1.5">
                            {artifact.index}.
                          </span>
                          {tText(artifact.title, lang)}
                        </p>
                        <p className="text-[#5A5854] mt-0.5">
                          {tText(artifact.detail, lang)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Paired Outfit Piece */}
              {pairedPiece && (
                <div className="mt-6 pt-5 border-t border-[#D6D2C9]">
                  <p className="text-xs text-[#5A5854] mb-3">
                    {copy.pairedHeading} · {tText(piece.pairedRole, lang)}
                  </p>
                  <div className="flex items-center gap-4 p-3 bg-[#FAF9F7] border border-[#D6D2C9]">
                    <div className="w-20 h-16 shrink-0 overflow-hidden bg-[#E5E1D9]">
                      <ResilientImage
                        src={pairedPiece.image}
                        alt={pairedPiece.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-[#5A5854]">
                        {copy.editionPrefix} {pairedPiece.editionNumber}
                      </p>
                      <p className="text-sm font-semibold text-[#141416] truncate">
                        {pairedPiece.name}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-[#5A5854]">
                        {formatVnd(pairedPiece.priceVnd)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPiece(pairedPiece)}
                      className="min-h-[38px] px-3.5 text-xs font-medium border border-[#141416] text-[#141416] hover:bg-[#141416] hover:text-[#F2F0EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copy.inspectPair}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
