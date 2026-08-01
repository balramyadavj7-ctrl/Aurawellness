import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Timer, Sparkles, ShoppingBag, ArrowRight, Zap } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface LimitedOffersProps {
  onAddToCart: (product: Product, color: string) => void;
  onBuyNow?: (product: Product, color: string) => void;
}

export const LimitedOffers: React.FC<LimitedOffersProps> = ({ onAddToCart, onBuyNow }) => {
  // Live Countdown Timer State (14 hours, 32 mins, 45 secs)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bundleProduct = PRODUCTS.find((p) => p.id === 'aura-couples-gift-box') || PRODUCTS[0];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0B0B0D] via-[#151022] to-[#0B0B0D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#121218]/90 border border-purple-500/30 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest">
                <Timer className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                Exclusive Summer Intimacy Ritual
              </div>

              <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
                The Endless Intimacy Bundle{' '}
                <span className="font-serif italic text-amber-200 font-normal block sm:inline">
                  (Save $65)
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                Includes Symphony Duo Couples Massager + Velvet Nectar Organic Serum (100ml) + Grade 6A Silk Blindfold + Antimicrobial Cleansing Spray in a stealth magnetic box.
              </p>

              {/* Countdown Bar */}
              <div className="flex items-center gap-3 pt-2">
                <span className="text-xs uppercase text-neutral-400 font-medium tracking-wider">Offer Expires In:</span>
                <div className="flex items-center gap-2 text-white font-mono text-sm font-bold">
                  <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10">
                    {String(timeLeft.hours).padStart(2, '0')}h
                  </div>
                  <span>:</span>
                  <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10">
                    {String(timeLeft.minutes).padStart(2, '0')}m
                  </div>
                  <span>:</span>
                  <div className="px-3 py-1.5 rounded-xl bg-amber-400 text-black border border-amber-400 font-bold">
                    {String(timeLeft.seconds).padStart(2, '0')}s
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                {onBuyNow && (
                  <button
                    onClick={() => onBuyNow(bundleProduct, bundleProduct.colors[0]?.name || 'Default')}
                    className="py-4 px-7 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-amber-500/20 active:scale-95 flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4 fill-current text-black" /> Buy Now ($295)
                  </button>
                )}
                <button
                  onClick={() => onAddToCart(bundleProduct, bundleProduct.colors[0]?.name || 'Default')}
                  className="py-4 px-6 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white font-semibold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> Add Bundle to Bag
                </button>
              </div>
            </div>

            {/* Right Product Preview */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#08080A]">
                <img
                  src={bundleProduct.image}
                  alt={bundleProduct.name}
                  className="w-full h-72 sm:h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
