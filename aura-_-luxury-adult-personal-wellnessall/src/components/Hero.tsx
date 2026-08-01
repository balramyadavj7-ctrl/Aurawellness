import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Truck, Sparkles, ArrowRight, Play, Eye } from 'lucide-react';
import { SiteCMSConfig } from '../types';
import heroImg from '../assets/images/aura_hero_luxury_1785330959517.jpg';

interface HeroProps {
  cmsConfig?: SiteCMSConfig;
  onShopClick: () => void;
  onExplore3DClick: () => void;
  onOpenPreLander?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ cmsConfig, onShopClick, onExplore3DClick, onOpenPreLander }) => {
  const badgeText = cmsConfig?.heroBadge || 'Redefining Adult Personal Wellness';
  const mainHeadline = cmsConfig?.heroHeadline || 'Elevate Intimacy.';
  const headlineHighlight = cmsConfig?.heroHeadlineHighlight || 'Reimagine Pleasure.';
  const subtitle = cmsConfig?.heroSubtitle || 'Sculptural design meets medical-grade silicone and ultra-silent SonicPulse™ acoustics. Engineered with Scandinavian precision for those who appreciate discretion, confidence, and uncompromising quality.';
  const ctaText = cmsConfig?.heroCtaText || 'Shop Collection';
  const bgImage = cmsConfig?.heroBgImage || heroImg;

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 overflow-hidden bg-[#0B0B0D]">
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8 text-left"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md text-xs text-amber-300 font-medium tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5" /> {badgeText}
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08]">
              {mainHeadline}{' '}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-100 block sm:inline">
                {headlineHighlight}
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onShopClick}
                className="py-4 px-8 rounded-full bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B0B0D] font-bold text-sm tracking-widest uppercase transition-all shadow-2xl shadow-amber-500/25 active:scale-95 flex items-center justify-center gap-3 group"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {onOpenPreLander && (
                <button
                  onClick={onOpenPreLander}
                  className="py-4 px-7 rounded-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 font-semibold text-sm tracking-wider transition-all flex items-center justify-center gap-2 group shadow-lg shadow-purple-500/10"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
                  <span>Explore Pre-Landers</span>
                </button>
              )}

              <button
                onClick={onExplore3DClick}
                className="py-4 px-7 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-medium text-sm tracking-wider transition-all flex items-center justify-center gap-2.5 group"
              >
                <Eye className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <span>3D Studio</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-neutral-300">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-amber-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-white">Discreet Packaging</div>
                  <div className="text-[11px] text-neutral-400">No brand logos on box</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-purple-400">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-white">Secure Checkout</div>
                  <div className="text-[11px] text-neutral-400">Neutral bank billing</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-amber-400">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-white">Stealth Delivery</div>
                  <div className="text-[11px] text-neutral-400">Express dispatch</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-medium text-white">Certified 18+</div>
                  <div className="text-[11px] text-neutral-400">Adult wellness focus</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual Asset */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-2xl group">
              <img
                src={bgImage}
                alt="AURA Luxury Personal Wellness"
                className="w-full h-[480px] sm:h-[580px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-black/20" />

              {/* Floating Product Highlight Card */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-amber-400 font-semibold block">
                    Featured Flagship
                  </span>
                  <span className="text-sm font-medium text-white block">
                    AURA Arc Reserve (24K Gold Trim)
                  </span>
                  <span className="text-xs text-neutral-400">
                    WhisperQuiet™ &lt;32dB • 100% IPX7 Waterproof
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-amber-300 block">$189</span>
                  <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-medium">In Stock</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
