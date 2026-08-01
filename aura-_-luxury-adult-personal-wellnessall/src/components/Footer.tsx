import React from 'react';
import { ShieldCheck, Lock, Truck, CreditCard, Heart } from 'lucide-react';

interface FooterProps {
  onOpenOrderTracker?: () => void;
  onOpenCustomerAuth?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOrderTracker, onOpenCustomerAuth }) => {
  return (
    <footer className="bg-[#050507] border-t border-white/10 text-neutral-400 text-xs font-light pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Trust Pillars Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-white/5 text-neutral-300">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="font-medium text-white">Discreet Packaging</div>
              <div className="text-[11px] text-neutral-500">Plain unmarked box</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-purple-400 shrink-0" />
            <div>
              <div className="font-medium text-white">Neutral Bank Billing</div>
              <div className="text-[11px] text-neutral-500">AW-RETAIL descriptor</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <div className="font-medium text-white">2-Year Warranty</div>
              <div className="text-[11px] text-neutral-500">Unlimited replacement</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-amber-300 shrink-0" />
            <div>
              <div className="font-medium text-white">256-Bit SSL Encryption</div>
              <div className="text-[11px] text-neutral-500">Anonymous checkout</div>
            </div>
          </div>
        </div>

        {/* Main Footer Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-light tracking-[0.25em] text-white font-serif uppercase">
                AURA
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Luxury intimacy and personal body wellness crafted with Scandinavian minimalism, medical-grade silicone, and whisper-quiet acoustics.
            </p>
            <div className="text-[11px] text-neutral-500">
              Discreet Billing Descriptor: <strong className="text-amber-300 font-mono">AW-RETAIL LOGISTICS</strong>
            </div>
          </div>

          {/* Shop Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Shop</h4>
            <ul className="space-y-2">
              <li><a href="#best-sellers" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#best-sellers" className="hover:text-white transition-colors">Personal Wellness</a></li>
              <li><a href="#best-sellers" className="hover:text-white transition-colors">Couples Intimacy</a></li>
              <li><a href="#best-sellers" className="hover:text-white transition-colors">Botanicals & Oils</a></li>
              <li><a href="#best-sellers" className="hover:text-white transition-colors">Luxury Gift Sets</a></li>
            </ul>
          </div>

          {/* Learn & Care Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Care & Support</h4>
            <ul className="space-y-2">
              {onOpenCustomerAuth && (
                <li>
                  <button
                    onClick={onOpenCustomerAuth}
                    className="text-amber-300 hover:text-amber-200 transition-colors text-left flex items-center gap-1 font-medium"
                  >
                    <span>Customer Account Login</span>
                    <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded font-mono uppercase">Vault</span>
                  </button>
                </li>
              )}
              {onOpenOrderTracker && (
                <li>
                  <button
                    onClick={onOpenOrderTracker}
                    className="text-amber-300 hover:text-amber-200 transition-colors text-left flex items-center gap-1 font-medium"
                  >
                    <span>Track My Order</span>
                    <span className="text-[9px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded font-mono uppercase">Live</span>
                  </button>
                </li>
              )}
              <li><a href="#wellness-guide" className="hover:text-white transition-colors">AI Intimacy Guide</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Discreet Shipping FAQ</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">2-Year Warranty Claim</a></li>
              <li><a href="#benefits" className="hover:text-white transition-colors">Product Care & Cleaning</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Legal & Privacy</h4>
            <ul className="space-y-2">
              <li><a href="#faq" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Refund & Return Policy</a></li>
              <li><span className="text-emerald-400">18+ Certified Merchant</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Rights & Payment Methods */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © 2026 AURA Personal Wellness Inc. All rights reserved. Designed for mature adults (18+).
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-1 rounded bg-white/[0.05] text-neutral-300 font-mono text-[10px]">VISA</span>
            <span className="px-2 py-1 rounded bg-white/[0.05] text-neutral-300 font-mono text-[10px]">MASTERCARD</span>
            <span className="px-2 py-1 rounded bg-white/[0.05] text-neutral-300 font-mono text-[10px]">AMEX</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono font-bold text-[10px]">
              ⚡ NOWPAYMENTS GATEWAY
            </span>
            <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono font-bold text-[10px]">USDT (TRC20)</span>
            <span className="px-2 py-1 rounded bg-white/[0.05] text-amber-300 font-mono text-[10px]">USDC</span>
            <span className="px-2 py-1 rounded bg-white/[0.05] text-amber-300 font-mono text-[10px]">BTC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
