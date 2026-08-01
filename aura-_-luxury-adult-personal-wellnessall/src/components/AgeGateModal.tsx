import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Lock, Sparkles } from 'lucide-react';

interface AgeGateModalProps {
  onConfirm: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onConfirm }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [remember, setRemember] = useState(true);

  useEffect(() => {
    const verified = localStorage.getItem('aura_age_verified');
    if (!verified) {
      setIsOpen(true);
    }
  }, []);

  const handleVerify = (isAdult: boolean) => {
    if (isAdult) {
      if (remember) {
        localStorage.setItem('aura_age_verified', 'true');
      }
      setIsOpen(false);
      onConfirm();
    } else {
      window.location.href = 'https://www.google.com';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg bg-[#121216]/90 border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden text-center text-white"
          >
            {/* Soft Ambient Background Glow */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/[0.04] border border-white/10 mb-6 text-purple-400">
              <ShieldCheck className="w-8 h-8 text-amber-400" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-amber-300 font-medium tracking-widest uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Adult Access 18+ Only
            </div>

            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-3">
              Welcome to <span className="font-serif italic font-normal text-amber-200">AURA</span>
            </h2>

            <p className="text-sm text-neutral-300 leading-relaxed mb-8 max-w-md mx-auto">
              Our collection is designed exclusively for mature adults seeking high-end intimacy, ergonomics, and personal body wellness. Please verify that you are at least 18 years of age to proceed.
            </p>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleVerify(true)}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm tracking-wide transition-all shadow-lg shadow-purple-900/30 active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-amber-300" />
                I am 18 or older — Enter AURA
              </button>

              <button
                onClick={() => handleVerify(false)}
                className="w-full py-3 px-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white font-medium text-xs tracking-wider transition-all"
              >
                I am under 18 (Exit Site)
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-neutral-400">
              <input
                type="checkbox"
                id="rememberAge"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-neutral-700 bg-neutral-900 text-purple-600 focus:ring-purple-500/30"
              />
              <label htmlFor="rememberAge" className="cursor-pointer select-none">
                Remember my age verification on this browser
              </label>
            </div>

            <p className="mt-6 text-[11px] text-neutral-500 uppercase tracking-widest">
              🔒 100% Discreet & Encrypted Browsing Guaranteed
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
