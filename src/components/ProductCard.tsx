import React, { useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  buildWhatsAppLink,
  calculateHairPrice,
  formatNaira,
  getTierById,
  HAIR_TIERS,
  HairTierId,
  PRODUCT_OPTIONS,
  ProductItem,
  ProductType,
} from '../data/catalog';
import { BrandLogoMark } from './BrandLogo';

export interface AddToCartPayload {
  product: ProductItem;
  productType: ProductType;
  tierId: HairTierId;
  length: number;
  color: string;
  quantity: number;
  unitPrice: number;
}

interface ProductCardProps {
  product: ProductItem;
  onAddToCart: (payload: AddToCartPayload) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const featuredTierInfo = getTierById(product.featuredTier);

  const [productType, setProductType] = useState<ProductType | ''>(
    product.supportedTypes.length === 1 ? product.supportedTypes[0] : ''
  );
  const [tierId, setTierId] = useState<HairTierId | ''>('');
  const [length, setLength] = useState<number | ''>('');
  const [color, setColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const hasExactPrice = Boolean(tierId && length);
  const unitPrice =
    tierId && length ? calculateHairPrice(tierId, length) : null;
  const lineTotal = unitPrice !== null ? unitPrice * quantity : null;

  const handleAdd = () => {
    const missing: string[] = [];
    if (!productType) missing.push('product type');
    if (!tierId) missing.push('hair tier');
    if (!length) missing.push('length');
    if (!color) missing.push('color');

    if (missing.length > 0) {
      setValidationError(`Please select ${missing.join(', ')} first.`);
      return;
    }

    if (unitPrice === null || !tierId || !length || !productType) return;

    setValidationError('');
    onAddToCart({
      product,
      productType,
      tierId,
      length,
      color,
      quantity,
      unitPrice,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const askHref = buildWhatsAppLink(
    `Hello Adejorke Beauty Lounge, I'd like to ask about the ${product.styleName} (${product.title}).`
  );

  const showPlaceholder = !product.image || imgFailed;

  return (
    <article className="group bg-white rounded-3xl border border-[#E5A0C4]/80 shadow-[0_8px_28px_-10px_rgba(157,23,77,0.12)] hover:shadow-[0_14px_34px_-10px_rgba(157,23,77,0.2)] transition-all duration-200 hover:-translate-y-0.5 flex flex-col overflow-hidden">
      {/* Media / Placeholder Slot */}
      <div className="relative aspect-[4/5] w-full bg-[#F3C4DC] overflow-hidden">
        {!showPlaceholder ? (
          <img
            src={product.image!}
            alt={product.imageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3C4DC] via-white to-[#E5A0C4]/50">
            <BrandLogoMark className="w-16 h-16 mb-4 drop-shadow-sm" />
            <p className="font-display text-2xl font-semibold text-[#9D174D] leading-snug">
              {product.styleName}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#2B1B24]/75 max-w-[180px]">
              Adejorke Signature Collection
            </p>
          </div>
        )}

        {/* Single Pink Tier Badge */}
        <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-[#9D174D] text-white text-xs font-medium shadow-sm">
          {featuredTierInfo.badgeText}
        </span>
      </div>

      {/* Details & Configurator */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[#9D174D] mb-0.5">
                {product.styleName}
              </p>
              <h4 className="font-display text-lg font-semibold text-[#2B1B24] leading-snug">
                {product.title}
              </h4>
            </div>
          </div>
          <p className="mt-1.5 text-sm text-[#2B1B24]/80 leading-relaxed">
            {product.subtitle}
          </p>

          {/* Live Price */}
          <div className="mt-3 pt-3 border-t border-[#E5A0C4]/60 flex items-baseline justify-between gap-2">
            <div>
              <span className="text-lg font-semibold text-[#9D174D] tabular-nums">
                {hasExactPrice && unitPrice !== null
                  ? formatNaira(unitPrice)
                  : `From ${formatNaira(PRODUCT_OPTIONS.minStartingPrice)}`}
              </span>
              {hasExactPrice && quantity > 1 && lineTotal !== null && (
                <span className="ml-2 text-xs text-[#2B1B24]/75 tabular-nums">
                  ({formatNaira(lineTotal)} total)
                </span>
              )}
            </div>
            <span className="text-xs text-[#2B1B24]/65">
              {hasExactPrice ? 'Exact price' : 'Select options'}
            </span>
          </div>
        </div>

        {/* Selectors */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {/* Product Type */}
            <div>
              <label
                htmlFor={`${product.id}-type`}
                className="block text-xs font-medium text-[#2B1B24] mb-1"
              >
                Type
              </label>
              <select
                id={`${product.id}-type`}
                value={productType}
                onChange={(e) => {
                  setProductType(e.target.value as ProductType | '');
                  setValidationError('');
                }}
                className="w-full min-h-[44px] px-2 py-2 rounded-xl border border-[#E5A0C4] bg-[#F3C4DC]/50 text-xs sm:text-sm text-[#2B1B24] focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
              >
                <option value="">Choose type</option>
                {product.supportedTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Hair Tier */}
            <div>
              <label
                htmlFor={`${product.id}-tier`}
                className="block text-xs font-medium text-[#2B1B24] mb-1"
              >
                Hair Tier
              </label>
              <select
                id={`${product.id}-tier`}
                value={tierId}
                onChange={(e) => {
                  setTierId(e.target.value as HairTierId | '');
                  setValidationError('');
                }}
                className="w-full min-h-[44px] px-2 py-2 rounded-xl border border-[#E5A0C4] bg-[#F3C4DC]/50 text-xs sm:text-sm text-[#2B1B24] focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
              >
                <option value="">Choose tier</option>
                {HAIR_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Length */}
            <div>
              <label
                htmlFor={`${product.id}-length`}
                className="block text-xs font-medium text-[#2B1B24] mb-1"
              >
                Length
              </label>
              <select
                id={`${product.id}-length`}
                value={length}
                onChange={(e) => {
                  const val = e.target.value;
                  setLength(val ? Number(val) : '');
                  setValidationError('');
                }}
                className="w-full min-h-[44px] px-2 py-2 rounded-xl border border-[#E5A0C4] bg-[#F3C4DC]/50 text-xs sm:text-sm text-[#2B1B24] focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
              >
                <option value="">Choose inches</option>
                {PRODUCT_OPTIONS.lengths.map((len) => (
                  <option key={len} value={len}>
                    {len} inches
                  </option>
                ))}
              </select>
            </div>

            {/* Color */}
            <div>
              <label
                htmlFor={`${product.id}-color`}
                className="block text-xs font-medium text-[#2B1B24] mb-1"
              >
                Color
              </label>
              <select
                id={`${product.id}-color`}
                value={color}
                onChange={(e) => {
                  setColor(e.target.value);
                  setValidationError('');
                }}
                className="w-full min-h-[44px] px-2 py-2 rounded-xl border border-[#E5A0C4] bg-[#F3C4DC]/50 text-xs sm:text-sm text-[#2B1B24] focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
              >
                <option value="">Choose color</option>
                {PRODUCT_OPTIONS.colors.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-medium text-[#9D174D]">
              {validationError}
            </p>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-2 pt-1">
            <div
              className="inline-flex items-center rounded-full border border-[#E5A0C4] bg-[#F3C4DC]/60 h-11 px-1 shrink-0"
              role="group"
              aria-label={`Quantity for ${product.title}`}
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-9 inline-flex items-center justify-center rounded-full text-[#2B1B24] hover:bg-white hover:text-[#9D174D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-semibold text-[#2B1B24] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-9 inline-flex items-center justify-center rounded-full text-[#2B1B24] hover:bg-white hover:text-[#9D174D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 min-w-0 min-h-[44px] px-3 py-2.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm shadow-pink-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>

          {/* Ask about this hair WhatsApp link */}
          <div className="text-center pt-0.5">
            <a
              href={askHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] text-xs font-medium text-[#9D174D] hover:text-[#2B1B24] underline decoration-[#E5A0C4] underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] rounded px-2"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Ask about this hair</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
