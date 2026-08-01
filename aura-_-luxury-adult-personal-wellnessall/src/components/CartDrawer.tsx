import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, ShieldCheck, Lock, Gift, ArrowRight, Sparkles, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, color: string, qty: number) => void;
  onRemoveItem: (productId: string, color: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [giftWrapAll, setGiftWrapAll] = useState(true);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrapFee = giftWrapAll && cart.length > 0 ? 10 : 0;
  const freeShippingThreshold = 90;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const shippingCost = subtotal >= freeShippingThreshold || cart.length === 0 ? 0 : 15;
  const grandTotal = Math.max(0, subtotal + giftWrapFee + shippingCost - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA15') {
      setDiscount(15);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Use AURA15 for $15 off.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Drawer Body */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#0F0F14] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl text-white z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-light tracking-tight text-white">Your Shopping Bag</h2>
                <span className="text-xs text-neutral-400">({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-[#16161E] px-6 py-3 border-b border-white/5 space-y-1.5 text-xs">
              <div className="flex justify-between font-medium">
                <span className="text-neutral-300">
                  {subtotal >= freeShippingThreshold ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Free Stealth Express Shipping Unlocked!
                    </span>
                  ) : (
                    `Add $${(freeShippingThreshold - subtotal).toFixed(2)} more for Free Stealth Delivery`
                  )}
                </span>
                <span className="text-amber-300">${subtotal} / $90</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-500 to-amber-400 h-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto text-neutral-500">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <p className="text-neutral-400 text-sm font-light">Your bag is currently empty.</p>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-amber-400 text-black text-xs font-bold uppercase tracking-wider"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}`}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex gap-4 items-center justify-between"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl bg-black"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs font-medium text-white line-clamp-1">{item.product.name}</h4>
                      <p className="text-[10px] text-neutral-400">Finish: {item.selectedColor}</p>
                      <p className="text-xs font-bold text-amber-300">${item.product.price}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center transition-all"
                          title="Decrease quantity"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 1;
                            onUpdateQuantity(item.product.id, item.selectedColor, Math.max(1, val));
                          }}
                          className="w-12 h-6 rounded bg-white/[0.06] border border-white/10 text-center text-xs font-mono font-bold text-white focus:border-amber-400 focus:outline-none"
                        />
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center transition-all"
                          title="Increase quantity"
                        >
                          +
                        </button>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity + 5)}
                          className="px-1.5 py-0.5 text-[10px] rounded bg-amber-400/10 text-amber-300 border border-amber-400/20 font-mono hover:bg-amber-400/20 transition-all"
                          title="Add 5 more"
                        >
                          +5
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                      className="p-2 text-neutral-500 hover:text-rose-400 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0E] space-y-4">
                {/* Gift Wrap Toggle */}
                <div className="flex items-center justify-between text-xs text-neutral-300 bg-white/[0.03] p-3 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-purple-400" />
                    <span>Discreet Velvet Gift Box Box (+ $10)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={giftWrapAll}
                    onChange={(e) => setGiftWrapAll(e.target.checked)}
                    className="rounded border-neutral-700 bg-neutral-900 text-purple-600 focus:ring-purple-500/30"
                  />
                </div>

                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo Code (AURA15)"
                    className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2 text-xs uppercase text-white placeholder-neutral-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
                  >
                    Apply
                  </button>
                </form>
                {discount > 0 && (
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                    <Check className="w-3 h-3" /> $15 Privé Discount Applied
                  </p>
                )}
                {promoError && <p className="text-[11px] text-rose-400">{promoError}</p>}

                {/* Totals breakdown */}
                <div className="space-y-1.5 text-xs text-neutral-400 pt-2 border-t border-white/5">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal}</span>
                  </div>
                  {giftWrapFee > 0 && (
                    <div className="flex justify-between">
                      <span>Velvet Gift Box</span>
                      <span className="text-white">${giftWrapFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Stealth Shipping</span>
                    <span className="text-white">{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span>Discount</span>
                      <span>-${discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                    <span>Grand Total</span>
                    <span className="text-amber-300">${grandTotal}</span>
                  </div>
                </div>

                {/* Stealth Checkout Button */}
                <button
                  onClick={() => {
                    onClose();
                    onOpenCheckout();
                  }}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 text-black" /> Secure Stealth Checkout — ${grandTotal}
                </button>

                {/* Safe & Secure Delivery Guarantee Strip */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>100% Safe, Secure & Discreet Delivery Guarantee</span>
                  </div>
                  <p className="text-[10px] text-neutral-300 leading-snug">
                    Shipped in unmarked brown/black boxes with neutral label ("AW Logistics"). Insured & tamper-evident sealed.
                  </p>
                </div>

                <p className="text-[10px] text-neutral-500 text-center uppercase tracking-widest">
                  🔒 256-Bit Encrypted • Neutral Billing Receipt ("AW-RETAIL")
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
