import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Lock, Gift } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-20 bg-[#08080A] relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#121218] via-[#1a142c] to-[#121218] border border-white/10 text-center relative overflow-hidden shadow-2xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest">
              <Gift className="w-3.5 h-3.5" /> AURA Privé Club
            </div>

            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight">
              Unlock $15 Off Your <span className="font-serif italic font-normal text-amber-200">First Stealth Order</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-lg mx-auto leading-relaxed">
              Subscribe to our private journal for early access to limited edition obsidian drops, expert wellness articles, and secret member discounts. Zero spam.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 max-w-md mx-auto space-y-2"
              >
                <div className="flex items-center justify-center gap-2 font-bold text-sm">
                  <Check className="w-5 h-5 text-emerald-400" /> Welcome to AURA Privé!
                </div>
                <p className="text-xs">
                  Your $15 promo code is: <strong className="text-amber-300 font-mono tracking-wider text-sm">AURA15 PRIVÉ</strong>
                </p>
                <p className="text-[11px] text-neutral-400">Apply code at checkout for immediate $15 savings.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your confidential email..."
                  className="w-full sm:flex-1 bg-black/50 border border-white/10 rounded-2xl px-5 py-3.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 whitespace-nowrap"
                >
                  Join Privé
                </button>
              </form>
            )}

            <p className="text-[11px] text-neutral-500 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 text-amber-400" /> Unsubscribe at any time. Your email is encrypted & never shared.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
