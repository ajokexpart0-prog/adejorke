import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Truck,
  Wallet,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { AddToCartPayload, ProductCard } from './components/ProductCard';
import { VideoGallery } from './components/VideoGallery';
import {
  buildWhatsAppLink,
  CUSTOMER_REVIEWS,
  formatNaira,
  HAIR_TIERS,
  HairTierId,
  PRODUCTS,
  ProductType,
  STORE_CONFIG,
  StyleId,
  STYLES,
} from './data/catalog';

const CART_STORAGE_KEY = 'adejorke_cart_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [tierFilter, setTierFilter] = useState<'all' | HairTierId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | ProductType>('all');
  const [styleFilter, setStyleFilter] = useState<'all' | StyleId>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (payload: AddToCartPayload) => {
    const itemKey = `${payload.product.id}__${payload.productType}__${payload.tierId}__${payload.length}__${payload.color}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + payload.quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId: payload.product.id,
          styleName: payload.product.styleName,
          title: payload.product.title,
          productType: payload.productType,
          tierId: payload.tierId,
          length: payload.length,
          color: payload.color,
          quantity: payload.quantity,
          unitPrice: payload.unitPrice,
        },
      ];
    });

    setToastMessage(`Added ${payload.product.title} to your bag.`);
  };

  const handleUpdateQuantity = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const filteredSections = useMemo(() => {
    const activeStyles =
      styleFilter === 'all'
        ? STYLES
        : STYLES.filter((s) => s.id === styleFilter);

    return activeStyles
      .map((style) => {
        const matchingProducts = PRODUCTS.filter((p) => {
          if (p.styleId !== style.id) return false;
          if (tierFilter !== 'all' && p.featuredTier !== tierFilter) {
            return false;
          }
          if (
            typeFilter !== 'all' &&
            !p.supportedTypes.includes(typeFilter)
          ) {
            return false;
          }
          return true;
        });
        return {
          style,
          products: matchingProducts,
        };
      })
      .filter((section) => section.products.length > 0);
  }, [styleFilter, tierFilter, typeFilter]);

  const floatingWhatsAppUrl = buildWhatsAppLink(
    'Hello Adejorke Beauty Lounge, I have a question about your hair.'
  );

  const generalWhatsAppUrl = buildWhatsAppLink(
    "Hello Adejorke Beauty Lounge, I'd like to ask about your wigs and bundles."
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#2B1B24]">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      {/* Live Cart Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-40 max-w-xs rounded-2xl bg-[#2B1B24] text-white px-4 py-3 shadow-xl flex items-center gap-2.5 text-xs sm:text-sm animate-fade-up"
        >
          <CheckCircle2 className="w-4 h-4 text-[#BE185D] shrink-0" aria-hidden="true" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#E5A0C4] hover:text-white font-semibold underline underline-offset-2 shrink-0 cursor-pointer"
          >
            View
          </button>
        </div>
      )}

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F3C4DC] via-[#F7D9E9] to-white pt-10 pb-14 sm:pt-16 sm:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <p className="text-sm font-medium text-[#9D174D]">
                {STORE_CONFIG.brandName} · {STORE_CONFIG.tagline}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#2B1B24] leading-[1.12] tracking-tight text-balance">
                Beautiful hair. Quality you can feel.{' '}
                <span className="text-[#9D174D] italic font-semibold">
                  Prices you&apos;ll love.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#2B1B24]/80 max-w-xl leading-relaxed">
                Shop luxury 100% human hair, natural low-grade human hair, and trendy hair blends—ready in wigs and bundles with fast delivery nationwide across Nigeria.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#shop"
                  className="min-h-[48px] px-7 py-3.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all shadow-md shadow-pink-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  Shop Hair
                </a>
                <a
                  href="#hair-tiers"
                  className="min-h-[48px] px-6 py-3.5 rounded-full border border-[#E5A0C4] bg-white hover:bg-[#F3C4DC] text-[#2B1B24] hover:text-[#9D174D] text-sm sm:text-base font-medium inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] whitespace-nowrap"
                >
                  Compare Hair Tiers
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#2B1B24]/70 pt-1">
                Starting from ₦30,000 · Wigs &amp; Bundles · Nationwide Delivery from Ikotun Egbe, Lagos
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-[2rem] overflow-hidden border-4 border-white bg-[#F3C4DC] shadow-[0_24px_55px_-18px_rgba(157,23,77,0.28)] aspect-[4/5]">
                  <img
                    src={STORE_CONFIG.heroImage}
                    alt={STORE_CONFIG.heroImageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHY ADEJORKE */}
        <section className="py-14 sm:py-18 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-sm font-medium text-[#9D174D] mb-2">
                Why Women Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
                Why Adejorke Beauty Lounge
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-[#F3C4DC]/60 border border-[#E5A0C4] p-7 shadow-[0_8px_24px_-12px_rgba(157,23,77,0.12)] transition-transform duration-200 hover:-translate-y-0.5">
                <div className="w-12 h-12 rounded-2xl bg-[#9D174D] text-white inline-flex items-center justify-center mb-5 shadow-sm">
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2B1B24] mb-2">
                  Quality hair you can feel
                </h3>
                <p className="text-sm text-[#2B1B24]/80 leading-relaxed">
                  Soft, full, tangle-free strands inspected before dispatch—whether you pick everyday blends or bridal 100% human hair.
                </p>
              </div>

              <div className="rounded-3xl bg-[#F3C4DC]/60 border border-[#E5A0C4] p-7 shadow-[0_8px_24px_-12px_rgba(157,23,77,0.12)] transition-transform duration-200 hover:-translate-y-0.5">
                <div className="w-12 h-12 rounded-2xl bg-[#9D174D] text-white inline-flex items-center justify-center mb-5 shadow-sm">
                  <Truck className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2B1B24] mb-2">
                  Fast delivery nationwide
                </h3>
                <p className="text-sm text-[#2B1B24]/80 leading-relaxed">
                  Swift dispatch from Ikotun Egbe, Lagos to every state across Nigeria so your hair arrives right on time for your event.
                </p>
              </div>

              <div className="rounded-3xl bg-[#F3C4DC]/60 border border-[#E5A0C4] p-7 shadow-[0_8px_24px_-12px_rgba(157,23,77,0.12)] transition-transform duration-200 hover:-translate-y-0.5">
                <div className="w-12 h-12 rounded-2xl bg-[#9D174D] text-white inline-flex items-center justify-center mb-5 shadow-sm">
                  <Wallet className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2B1B24] mb-2">
                  Affordable prices
                </h3>
                <p className="text-sm text-[#2B1B24]/80 leading-relaxed">
                  Honest Naira pricing starting from ₦30,000, built for everyday queens, brides, and beauty resellers nationwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SHOP COLLECTION & FILTERS */}
        <section id="shop" className="py-16 sm:py-20 bg-[#F3C4DC]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-8">
              <p className="text-sm font-medium text-[#9D174D] mb-2">
                Curated Collection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
                Shop Wigs &amp; Bundles by Style
              </h2>
              <p className="mt-2.5 text-base text-[#2B1B24]/80 leading-relaxed">
                Pick your preferred product type, hair tier, length (10&quot;–20&quot;), color, and quantity on any piece—see live Naira prices update instantly.
              </p>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-3xl border border-[#E5A0C4] p-4 sm:p-6 mb-10 shadow-[0_10px_30px_-14px_rgba(157,23,77,0.14)] space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Hair Tier Filter */}
                <div>
                  <span className="block text-xs font-semibold text-[#2B1B24] mb-2">
                    Filter by Hair Tier
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by hair tier">
                    {[
                      { id: 'all', label: 'All Tiers' },
                      { id: 'human-100', label: '100% Human Hair' },
                      { id: 'low-grade', label: 'Human Hair Low Grade' },
                      { id: 'blend', label: 'Hair Blend' },
                    ].map((opt) => {
                      const active = tierFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTierFilter(opt.id as 'all' | HairTierId)}
                          className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] ${
                            active
                              ? 'bg-[#9D174D] text-white shadow-sm'
                              : 'bg-[#F3C4DC] text-[#2B1B24] border border-[#E5A0C4] hover:border-[#9D174D] hover:text-[#9D174D]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Product Type Filter */}
                <div>
                  <span className="block text-xs font-semibold text-[#2B1B24] mb-2">
                    Filter by Product Type
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by product type">
                    {[
                      { id: 'all', label: 'All Types' },
                      { id: 'Wig', label: 'Wig' },
                      { id: 'Bundle', label: 'Bundle' },
                    ].map((opt) => {
                      const active = typeFilter === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTypeFilter(opt.id as 'all' | ProductType)}
                          className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] ${
                            active
                              ? 'bg-[#9D174D] text-white shadow-sm'
                              : 'bg-[#F3C4DC] text-[#2B1B24] border border-[#E5A0C4] hover:border-[#9D174D] hover:text-[#9D174D]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Style Tabs */}
              <div className="pt-4 border-t border-[#E5A0C4]/60">
                <span className="block text-xs font-semibold text-[#2B1B24] mb-2">
                  Browse by Style
                </span>
                <div
                  className="flex items-center gap-2 overflow-x-auto pb-1"
                  role="tablist"
                  aria-label="Hair style tabs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={styleFilter === 'all'}
                    onClick={() => setStyleFilter('all')}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] ${
                      styleFilter === 'all'
                        ? 'bg-[#2B1B24] text-white'
                        : 'bg-white text-[#2B1B24] border border-[#E5A0C4] hover:border-[#9D174D] hover:text-[#9D174D]'
                    }`}
                  >
                    All Styles
                  </button>
                  {STYLES.map((style) => {
                    const active = styleFilter === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setStyleFilter(style.id)}
                        className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] ${
                          active
                            ? 'bg-[#2B1B24] text-white'
                            : 'bg-white text-[#2B1B24] border border-[#E5A0C4] hover:border-[#9D174D] hover:text-[#9D174D]'
                        }`}
                      >
                        {style.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Style Sections */}
            {filteredSections.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E5A0C4] p-10 text-center space-y-4">
                <p className="font-display text-2xl font-semibold text-[#2B1B24]">
                  No styles match that filter combination
                </p>
                <p className="text-sm text-[#2B1B24]/75">
                  Try resetting your Hair Tier or Product Type filter to see all available pieces.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTierFilter('all');
                    setTypeFilter('all');
                    setStyleFilter('all');
                  }}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Show All Hair Styles
                </button>
              </div>
            ) : (
              <div className="space-y-14">
                {filteredSections.map(({ style, products }) => (
                  <div
                    key={style.id}
                    id={`style-${style.id}`}
                    className="scroll-mt-24"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-3 border-b border-[#E5A0C4]">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1B24]">
                          {style.name}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base text-[#2B1B24]/80 max-w-2xl">
                          {style.description}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#9D174D] shrink-0">
                        {products.length}{' '}
                        {products.length === 1 ? 'option' : 'options'}
                      </span>
                    </div>

                    <div
                      className={`grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 ${
                        products.length === 4
                          ? 'lg:grid-cols-4'
                          : 'lg:grid-cols-3'
                      }`}
                    >
                      {products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onAddToCart={handleAddToCart}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. HAIR TIERS EXPLAINER */}
        <section id="hair-tiers" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-medium text-[#9D174D] mb-2">
                Know Your Quality
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
                Our Three Hair Tiers Explained
              </h2>
              <p className="mt-3 text-base text-[#2B1B24]/80 leading-relaxed">
                Every woman deserves great hair at her budget. Choose the tier that matches your lifestyle and styling goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HAIR_TIERS.map((tier, idx) => (
                <article
                  key={tier.id}
                  className={`rounded-3xl p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                    idx === 0
                      ? 'bg-[#F3C4DC] border-2 border-[#9D174D] shadow-[0_14px_34px_-12px_rgba(157,23,77,0.22)]'
                      : 'bg-white border border-[#E5A0C4] shadow-[0_8px_24px_-12px_rgba(157,23,77,0.12)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#9D174D] text-white text-xs font-medium">
                        {tier.label}
                      </span>
                      <span className="text-xs font-semibold text-[#9D174D] tabular-nums">
                        {formatNaira(tier.basePriceAt10)} –{' '}
                        {formatNaira(tier.priceAt20)}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#2B1B24] mb-2">
                      {tier.label}
                    </h3>
                    <p className="text-sm text-[#2B1B24]/85 leading-relaxed mb-5">
                      {tier.description}
                    </p>

                    <ul className="space-y-2.5 text-sm text-[#2B1B24]/80">
                      {tier.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#9D174D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5A0C4]">
                    <p className="text-xs text-[#2B1B24]/75 mb-3 tabular-nums">
                      10&quot; starts at{' '}
                      <strong className="text-[#2B1B24]">
                        {formatNaira(tier.basePriceAt10)}
                      </strong>{' '}
                      · 20&quot; is{' '}
                      <strong className="text-[#2B1B24]">
                        {formatNaira(tier.priceAt20)}
                      </strong>
                    </p>
                    <a
                      href="#shop"
                      onClick={() => setTierFilter(tier.id)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium inline-flex items-center justify-center transition-colors"
                    >
                      Shop {tier.shortLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. VIDEO GALLERY */}
        <VideoGallery />

        {/* 6. REVIEWS */}
        <section id="reviews" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-medium text-[#9D174D] mb-2">
                Loved Across Nigeria
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
                What Our Queens Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-3xl bg-[#F3C4DC]/60 border border-[#E5A0C4] p-7 shadow-[0_8px_24px_-12px_rgba(157,23,77,0.12)] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 mb-4"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#BE185D] text-[#BE185D]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-sm sm:text-base text-[#2B1B24]/90 leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <p className="font-display text-lg font-semibold text-[#9D174D]">
                    {review.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. DELIVERY */}
        <section id="delivery" className="py-16 sm:py-20 bg-[#F3C4DC]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-white border border-[#E5A0C4] p-8 sm:p-12 shadow-[0_12px_36px_-14px_rgba(157,23,77,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#9D174D]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Nationwide Delivery</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
                  Fast Delivery Across All States in Nigeria
                </h2>
                <p className="text-base text-[#2B1B24]/80 leading-relaxed">
                  We dispatch directly{' '}
                  <strong className="text-[#2B1B24]">
                    from Ikotun Egbe, Lagos
                  </strong>{' '}
                  and deliver nationwide to all states across Nigeria. Whether you are ordering a single wig for your wedding or stocking up bundles as a reseller, we ship straight to your doorstep.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#F3C4DC] border border-[#E5A0C4] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-sm text-[#2B1B24]">
                      Location-Based Delivery Fee
                    </h3>
                    <p className="text-sm text-[#2B1B24]/80 mt-0.5">
                      Delivery charge depends on your location and is confirmed quickly on WhatsApp before dispatch.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3 border-t border-[#E5A0C4]">
                  <HeartHandshake className="w-5 h-5 text-[#9D174D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-sm text-[#2B1B24]">
                      Easy WhatsApp Payment
                    </h3>
                    <p className="text-sm text-[#2B1B24]/80 mt-0.5">
                      Payment details are agreed directly with us on WhatsApp after reviewing your order.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CONTACT */}
        <section id="contact" className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <p className="text-sm font-medium text-[#9D174D]">
              We&apos;re Here to Help
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B24]">
              Questions, Bridal Orders, or Bulk Deals?
            </h2>
            <p className="text-base text-[#2B1B24]/80 max-w-xl mx-auto leading-relaxed">
              Need help picking a hair tier, custom color, or reseller bundle? Reach out anytime—we reply fast.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all shadow-md shadow-pink-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={STORE_CONFIG.phoneHref}
                className="w-full sm:w-auto min-h-[54px] px-7 py-3.5 rounded-full border border-[#E5A0C4] bg-[#F3C4DC] hover:border-[#9D174D] text-[#2B1B24] hover:text-[#9D174D] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D]"
              >
                <Phone className="w-5 h-5 text-[#9D174D] shrink-0" aria-hidden="true" />
                <span>Call {STORE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="w-full sm:w-auto min-h-[54px] px-7 py-3.5 rounded-full border border-[#E5A0C4] bg-white hover:bg-[#F3C4DC] text-[#2B1B24] hover:text-[#9D174D] text-base font-medium inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D]"
              >
                <Mail className="w-5 h-5 text-[#9D174D] shrink-0" aria-hidden="true" />
                <span>{STORE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="bg-[#F3C4DC] border-t border-[#E5A0C4] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <BrandLogo />
            <p className="text-sm text-[#2B1B24]/80 pl-12">
              {STORE_CONFIG.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#2B1B24]"
          >
            <a href="#shop" className="hover:text-[#9D174D] transition-colors">
              Shop
            </a>
            <a href="#hair-tiers" className="hover:text-[#9D174D] transition-colors">
              Hair Tiers
            </a>
            <a href="#gallery" className="hover:text-[#9D174D] transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-[#9D174D] transition-colors">
              Reviews
            </a>
            <a href="#delivery" className="hover:text-[#9D174D] transition-colors">
              Delivery
            </a>
            <a href="#contact" className="hover:text-[#9D174D] transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#2B1B24]/70">
            &copy; {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating Pink WhatsApp Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Adejorke Beauty Lounge on WhatsApp"
        className="fixed bottom-5 right-5 z-40 min-h-[52px] px-4 sm:px-5 py-3 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-[0_12px_28px_-6px_rgba(157,23,77,0.55)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Slide-Out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
