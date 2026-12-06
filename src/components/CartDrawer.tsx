import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { DropPiece, formatVnd, GarmentSize } from '../data/catalog';
import { Language, UI_COPY } from '../data/translations';
import { ResilientImage } from './ResilientImage';
import { ScarredHeartLogo } from './ScarredHeartLogo';

export interface CartItem {
  piece: DropPiece;
  size: GarmentSize;
  quantity: number;
}

interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  paymentMethod: 'cod' | 'bank';
  items: CartItem[];
  subtotalVnd: number;
  shippingVnd: number;
  totalVnd: number;
}

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (pieceId: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (pieceId: string, size: GarmentSize) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD_VND = 3500000;
const EXPRESS_SHIPPING_VND = 45000;

const VIETNAM_PROVINCES: Record<Language, string[]> = {
  en: [
    'Hanoi (Same-Day Courier)',
    'Ho Chi Minh City',
    'Da Nang',
    'Hai Phong',
    'Can Tho',
    'Thua Thien Hue',
    'Khanh Hoa (Nha Trang)',
    'Lam Dong (Da Lat)',
    'Quang Ninh',
    'Binh Duong',
    'Dong Nai',
    'Other Vietnam Province',
  ],
  vi: [
    'Hà Nội (Giao trong ngày)',
    'TP. Hồ Chí Minh',
    'Đà Nẵng',
    'Hải Phòng',
    'Cần Thơ',
    'Thừa Thiên Huế',
    'Khánh Hòa (Nha Trang)',
    'Lâm Đồng (Đà Lạt)',
    'Quảng Ninh',
    'Bình Dương',
    'Đồng Nai',
    'Tỉnh / Thành phố khác tại Việt Nam',
  ],
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [provinceIndex, setProvinceIndex] = useState(0);
  const [formError, setFormError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const copy = UI_COPY[lang].cart;
  const provinces = VIETNAM_PROVINCES[lang];
  const selectedProvince = provinces[provinceIndex] || provinces[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('bag');
      setCompletedOrder(null);
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  const subtotalVnd = items.reduce(
    (sum, item) => sum + item.piece.priceVnd * item.quantity,
    0
  );
  const shippingVnd =
    items.length === 0 || subtotalVnd >= FREE_SHIPPING_THRESHOLD_VND
      ? 0
      : EXPRESS_SHIPPING_VND;
  const totalVnd = subtotalVnd + shippingVnd;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_VND - subtotalVnd
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setFormError(copy.formError);
      return;
    }

    const orderNum = `IM-D01-${Math.floor(1040 + Math.random() * 8900)}`;
    setCompletedOrder({
      orderNumber: orderNum,
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'SMS',
      address: `${address.trim()}, ${selectedProvince}, ${lang === 'vi' ? 'Việt Nam' : 'Vietnam'}`,
      paymentMethod,
      items: [...items],
      subtotalVnd,
      shippingVnd,
      totalVnd,
    });
    setFormError('');
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#121214]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={copy.bagTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[460px] h-full bg-[#F2F0EC] border-l border-[#D6D2C9] flex flex-col">
        <div className="px-6 py-4 border-b border-[#D6D2C9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setFormError('');
                }}
                className="inline-flex items-center justify-center w-9 h-9 text-[#141416] hover:bg-[#E5E1D9] transition-colors cursor-pointer"
                aria-label="Return to bag"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-[#141416]">
              {step === 'bag' && copy.bagTitle}
              {step === 'checkout' && copy.checkoutTitle}
              {step === 'confirmed' && copy.confirmedTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 text-[#141416] hover:bg-[#E5E1D9] transition-colors cursor-pointer"
            aria-label="Close bag drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: BAG */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#E9E6DF] border-b border-[#D6D2C9] text-xs text-[#2C2B29]">
                {remainingForFreeShipping > 0 ? (
                  <p>{copy.freeShipPrompt(formatVnd(remainingForFreeShipping))}</p>
                ) : (
                  <p className="font-medium text-[#141416]">{copy.freeShipUnlocked}</p>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ScarredHeartLogo
                    className="w-12 h-14 mb-4 opacity-70"
                    strokeColor="#141416"
                    sutureColor="#9E2427"
                    variant="editorial"
                  />
                  <p className="font-display text-lg font-semibold text-[#141416]">
                    {copy.emptyTitle}
                  </p>
                  <p className="mt-2 text-sm text-[#5A5854] max-w-xs">{copy.emptyBody}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[44px] px-6 py-2.5 bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#9E2427] transition-colors cursor-pointer"
                  >
                    {copy.emptyCta}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#D6D2C9]">
                  {items.map((item) => (
                    <li
                      key={`${item.piece.id}-${item.size}`}
                      className="py-5 first:pt-0 flex gap-4"
                    >
                      <div className="w-24 h-20 shrink-0 overflow-hidden bg-[#E6E2DA] border border-[#D6D2C9]">
                        <ResilientImage
                          src={item.piece.image}
                          alt={item.piece.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#141416] truncate">
                            {item.piece.name}
                          </h3>
                          <span className="font-mono text-sm tabular-nums text-[#141416] shrink-0">
                            {formatVnd(item.piece.priceVnd * item.quantity)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#5A5854]">
                          {item.piece.editionNumber} · {copy.sizePrefix} {item.size}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#D6D2C9] bg-[#FAF9F7]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.piece.id, item.size, -1)
                              }
                              className="w-8 h-8 inline-flex items-center justify-center text-[#141416] hover:bg-[#E9E6DF] cursor-pointer"
                              aria-label={`Decrease quantity of ${item.piece.name}`}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.piece.id, item.size, 1)
                              }
                              className="w-8 h-8 inline-flex items-center justify-center text-[#141416] hover:bg-[#E9E6DF] cursor-pointer"
                              aria-label={`Increase quantity of ${item.piece.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.piece.id, item.size)}
                            className="inline-flex items-center gap-1 text-xs text-[#5A5854] hover:text-[#9E2427] transition-colors cursor-pointer"
                            aria-label={`${copy.remove} ${item.piece.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{copy.remove}</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[#D6D2C9] bg-[#EFECE6]">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#5A5854]">
                    <span>{copy.subtotal}</span>
                    <span className="font-mono tabular-nums text-[#141416]">
                      {formatVnd(subtotalVnd)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5A5854]">
                    <span>{copy.shippingLabel}</span>
                    <span className="font-mono tabular-nums text-[#141416]">
                      {shippingVnd === 0 ? copy.free : formatVnd(shippingVnd)}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#D6D2C9] flex justify-between items-baseline font-semibold text-[#141416]">
                    <span>{copy.total}</span>
                    <span className="font-mono tabular-nums text-base">
                      {formatVnd(totalVnd)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-5 w-full min-h-[48px] bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#9E2427] transition-colors duration-150 cursor-pointer"
                >
                  {copy.proceedCheckout}
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div className="p-3 bg-[#EAE7DF] border border-[#D6D2C9] text-xs text-[#2C2B29]">
                <p className="font-medium text-[#141416]">{copy.domesticBannerTitle}</p>
                <p className="mt-0.5 text-[#5A5854]">{copy.domesticBannerBody}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5A5854] mb-2.5">
                  {copy.paymentMethod}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`min-h-[44px] px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      paymentMethod === 'cod'
                        ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                        : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9]'
                    }`}
                  >
                    {copy.codLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`min-h-[44px] px-3 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      paymentMethod === 'bank'
                        ? 'bg-[#141416] text-[#F2F0EC] border-[#141416]'
                        : 'bg-[#FAF9F7] text-[#141416] border-[#D6D2C9]'
                    }`}
                  >
                    {copy.bankLabel}
                  </button>
                </div>
                <p className="mt-2 text-xs text-[#5A5854]">
                  {paymentMethod === 'cod'
                    ? copy.codDesc(formatVnd(totalVnd))
                    : copy.bankDesc}
                </p>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label htmlFor="checkout-name" className="block text-xs text-[#5A5854] mb-1">
                    {copy.fullName}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Quân"
                    className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] focus:border-[#141416] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs text-[#5A5854] mb-1">
                      {copy.phone}
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+84 912 345 678"
                      className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] focus:border-[#141416] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="block text-xs text-[#5A5854] mb-1">
                      {copy.email}
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] focus:border-[#141416] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs text-[#5A5854] mb-1">
                    {copy.address}
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="42 Hàng Buồm, Hoàn Kiếm"
                    className="w-full min-h-[44px] px-3.5 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] focus:border-[#141416] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-province" className="block text-xs text-[#5A5854] mb-1">
                      {copy.province}
                    </label>
                    <select
                      id="checkout-province"
                      value={provinceIndex}
                      onChange={(e) => setProvinceIndex(Number(e.target.value))}
                      className="w-full min-h-[44px] px-3 bg-[#FAF9F7] border border-[#D6D2C9] text-sm text-[#141416] focus:border-[#141416] focus:outline-none cursor-pointer"
                    >
                      {provinces.map((p, i) => (
                        <option key={p} value={i}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="checkout-country" className="block text-xs text-[#5A5854] mb-1">
                      {copy.country}
                    </label>
                    <input
                      id="checkout-country"
                      type="text"
                      readOnly
                      value={copy.countryValue}
                      className="w-full min-h-[44px] px-3.5 bg-[#EAE7DF] border border-[#D6D2C9] text-sm text-[#5A5854] cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="p-3 text-xs text-[#9E2427] bg-[#F7EBEB] border border-[#DFC0C0]"
                >
                  {formError}
                </p>
              )}

              <div className="pt-4 border-t border-[#D6D2C9] text-xs space-y-1.5">
                <div className="flex justify-between text-[#5A5854]">
                  <span>
                    {copy.artifacts} ({items.reduce((acc, i) => acc + i.quantity, 0)})
                  </span>
                  <span className="font-mono tabular-nums text-[#141416]">
                    {formatVnd(subtotalVnd)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5A5854]">
                  <span>{copy.boxIncluded}</span>
                  <span className="text-[#141416]">{copy.included}</span>
                </div>
                <div className="flex justify-between text-[#5A5854]">
                  <span>{copy.delivery}</span>
                  <span className="font-mono tabular-nums text-[#141416]">
                    {shippingVnd === 0 ? copy.free : formatVnd(shippingVnd)}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-sm text-[#141416] pt-2 border-t border-[#D6D2C9]">
                  <span>{copy.totalDue}</span>
                  <span className="font-mono tabular-nums">{formatVnd(totalVnd)}</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#D6D2C9] bg-[#EFECE6]">
              <button
                type="submit"
                className="w-full min-h-[48px] bg-[#9E2427] text-[#FAF9F7] text-sm font-medium hover:bg-[#821B1E] transition-colors cursor-pointer"
              >
                {copy.confirmOrder} ·{' '}
                <span className="font-mono tabular-nums">{formatVnd(totalVnd)}</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMED */}
        {step === 'confirmed' && completedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center justify-center w-11 h-11 bg-[#141416] text-[#F2F0EC] mb-5">
                <Check className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs text-[#9E2427] tabular-nums mb-1">
                {copy.confirmedTag(completedOrder.orderNumber)}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#141416]">
                {copy.allocatedFor(completedOrder.customerName)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5854]">
                {copy.confirmedBodyPrefix}{' '}
                <span className="font-mono text-[#141416]">{completedOrder.phone}</span>.
              </p>

              <div className="mt-6 p-4 bg-[#FAF9F7] border border-[#D6D2C9] space-y-3 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5A5854]">{copy.destination}</span>
                  <span className="text-[#141416] text-right">
                    {completedOrder.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5854]">{copy.payment}</span>
                  <span className="text-[#141416]">
                    {completedOrder.paymentMethod === 'cod'
                      ? copy.codLabel
                      : copy.bankLabel}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#E6E2DA] space-y-2">
                  {completedOrder.items.map((item) => (
                    <div
                      key={`${item.piece.id}-${item.size}`}
                      className="flex justify-between text-[#141416]"
                    >
                      <span>
                        {item.quantity} × {item.piece.name} ({item.size})
                      </span>
                      <span className="font-mono tabular-nums">
                        {formatVnd(item.piece.priceVnd * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#D6D2C9] flex justify-between font-semibold text-sm text-[#141416]">
                  <span>{copy.total}</span>
                  <span className="font-mono tabular-nums">
                    {formatVnd(completedOrder.totalVnd)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('bag');
                onClose();
              }}
              className="mt-8 w-full min-h-[48px] bg-[#141416] text-[#F2F0EC] text-sm font-medium hover:bg-[#2A2A2E] transition-colors cursor-pointer"
            >
              {copy.returnVault}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
