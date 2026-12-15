import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  formatNaira,
  getTierById,
  HairTierId,
  ProductType,
} from '../data/catalog';

export interface CartItem {
  key: string;
  productId: string;
  styleName: string;
  title: string;
  productType: ProductType;
  tierId: HairTierId;
  length: number;
  color: string;
  quantity: number;
  unitPrice: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, nextQuantity: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  address: string;
  deliveryDate: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  address?: string;
  deliveryDate?: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    address: '',
    deliveryDate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [orderSummaryText, setOrderSummaryText] = useState<string>('');

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (10–15 digits).';
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      nextErrors.address = 'Please enter your full delivery address.';
    }
    if (!form.deliveryDate) {
      nextErrors.deliveryDate = 'Please select your preferred delivery date.';
    }
    return nextErrors;
  };

  const buildOrderMessage = (): string => {
    const lines = items.map((item, idx) => {
      const tierLabel = getTierById(item.tierId).label;
      const lineTotal = formatNaira(item.unitPrice * item.quantity);
      return `${idx + 1}. ${item.styleName}, ${item.productType}, ${tierLabel}, ${item.length} inches, ${item.color} x ${item.quantity}: ${lineTotal}`;
    });

    return [
      "Hello Adejorke Hair Beauty Lounge, I'd like to place an order.",
      '',
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Address: ${form.address.trim()}`,
      `Delivery date: ${form.deliveryDate}`,
      '',
      'Order:',
      ...lines,
      '',
      `Subtotal: ${formatNaira(subtotal)}`,
      'Please confirm delivery charge and payment details.',
    ].join('\n');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const message = buildOrderMessage();
    const url = buildWhatsAppLink(message);
    setOrderSummaryText(message);
    setSubmittedUrl(url);

    // Open WhatsApp via synthetic anchor element without calling window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onClearCart();
  };

  const handleResetConfirmation = () => {
    setSubmittedUrl(null);
    setOrderSummaryText('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2B1B24]/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#E5A0C4]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5A0C4] flex items-center justify-between gap-4 bg-[#F3C4DC]/60">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#9D174D]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-semibold text-[#2B1B24]"
            >
              Your Hair Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#2B1B24] hover:bg-white hover:text-[#9D174D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {submittedUrl ? (
            <div className="rounded-3xl bg-[#F3C4DC] border border-[#E5A0C4] p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#9D174D] text-white inline-flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#2B1B24]">
                Order Ready on WhatsApp
              </h3>
              <p className="text-sm text-[#2B1B24]/80 leading-relaxed">
                Thank you, {form.fullName}! Your order details have been prepared for WhatsApp. If WhatsApp did not open automatically, tap the button below to send your order now.
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2"
              >
                <span>Open WhatsApp Order</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <pre className="text-left text-xs bg-white border border-[#E5A0C4] rounded-2xl p-3.5 text-[#2B1B24]/85 whitespace-pre-wrap font-sans leading-relaxed">
                {orderSummaryText}
              </pre>
              <button
                type="button"
                onClick={handleResetConfirmation}
                className="w-full min-h-[44px] px-4 py-2 rounded-full border border-[#E5A0C4] bg-white text-sm font-medium text-[#2B1B24] hover:border-[#9D174D] hover:text-[#9D174D] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 px-4 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F3C4DC] border border-[#E5A0C4] text-[#9D174D] inline-flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#2B1B24]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#2B1B24]/75 max-w-xs mx-auto leading-relaxed">
                Browse our wigs and bundles, choose your favorite style, hair tier, length, and color to get started.
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-medium transition-colors"
              >
                Browse Hair Styles
              </a>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <ul className="space-y-3" aria-label="Cart items">
                {items.map((item) => {
                  const tierLabel = getTierById(item.tierId).label;
                  const lineTotal = item.unitPrice * item.quantity;
                  return (
                    <li
                      key={item.key}
                      className="rounded-2xl border border-[#E5A0C4] bg-[#F3C4DC]/40 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-[#9D174D]">
                            {item.styleName} · {item.productType}
                          </p>
                          <h3 className="font-display text-base font-semibold text-[#2B1B24]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#2B1B24]/80">
                            {tierLabel} · {item.length} inches · {item.color}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.title} from cart`}
                          className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#2B1B24]/60 hover:bg-white hover:text-[#9D174D] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5A0C4]/60">
                        <div className="inline-flex items-center rounded-full border border-[#E5A0C4] bg-white h-9 px-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease item quantity"
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#2B1B24] hover:text-[#9D174D] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase item quantity"
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#2B1B24] hover:text-[#9D174D] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#9D174D] tabular-nums">
                          {formatNaira(lineTotal)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Subtotal Box */}
              <div className="rounded-2xl bg-[#F3C4DC] border border-[#E5A0C4] p-4 space-y-1.5">
                <div className="flex items-center justify-between text-base font-semibold text-[#2B1B24]">
                  <span>Subtotal</span>
                  <span className="text-lg text-[#9D174D] tabular-nums">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#2B1B24]/75 leading-relaxed">
                  Delivery fee depends on your state/location and is confirmed directly on WhatsApp. Payment is also agreed on WhatsApp.
                </p>
              </div>

              {/* Customer Delivery Form */}
              <form
                id="whatsapp-checkout-form"
                onSubmit={handleSubmitOrder}
                noValidate
                className="space-y-3.5"
              >
                <h3 className="font-display text-lg font-semibold text-[#2B1B24]">
                  Delivery Details
                </h3>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#2B1B24] mb-1"
                  >
                    Full Name <span className="text-[#9D174D]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g. Amaka Okafor"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#E5A0C4] bg-white text-sm text-[#2B1B24] placeholder:text-[#2B1B24]/40 focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs text-[#9D174D] font-medium">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#2B1B24] mb-1"
                  >
                    Phone Number <span className="text-[#9D174D]">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. 08012345678"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#E5A0C4] bg-white text-sm text-[#2B1B24] placeholder:text-[#2B1B24]/40 focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-[#9D174D] font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#2B1B24] mb-1"
                  >
                    Delivery Address <span className="text-[#9D174D]">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => {
                      setForm({ ...form, address: e.target.value });
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="House number, street, area, and state"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5A0C4] bg-white text-sm text-[#2B1B24] placeholder:text-[#2B1B24]/40 focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
                  />
                  {errors.address && (
                    <p role="alert" className="mt-1 text-xs text-[#9D174D] font-medium">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-date"
                    className="block text-xs font-medium text-[#2B1B24] mb-1"
                  >
                    Delivery Date <span className="text-[#9D174D]">*</span>
                  </label>
                  <input
                    id="checkout-date"
                    type="date"
                    required
                    min={todayIso}
                    value={form.deliveryDate}
                    onChange={(e) => {
                      setForm({ ...form, deliveryDate: e.target.value });
                      setErrors((prev) => ({
                        ...prev,
                        deliveryDate: undefined,
                      }));
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#E5A0C4] bg-white text-sm text-[#2B1B24] focus:outline-none focus:border-[#9D174D] focus:ring-2 focus:ring-[#9D174D]/20"
                  />
                  {errors.deliveryDate && (
                    <p role="alert" className="mt-1 text-xs text-[#9D174D] font-medium">
                      {errors.deliveryDate}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#9D174D] hover:bg-[#831843] text-white text-sm font-semibold transition-colors shadow-md shadow-pink-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9D174D] focus-visible:ring-offset-2 cursor-pointer"
                >
                  Send Order on WhatsApp
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
