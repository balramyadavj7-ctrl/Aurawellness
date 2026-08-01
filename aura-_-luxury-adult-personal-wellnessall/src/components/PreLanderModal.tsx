import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sparkles,
  ShieldCheck,
  Zap,
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Award,
  HelpCircle,
  Truck,
  Lock,
  ThumbsUp,
  MessageSquare,
  Gift
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface PreLanderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product, color: string) => void;
  onBuyNow: (product: Product, color: string) => void;
}

type PreLanderType = 'advertorial' | 'quiz' | 'flash-deal';

export const PreLanderModal: React.FC<PreLanderModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onBuyNow,
}) => {
  const [activeTab, setActiveTab] = useState<PreLanderType>('advertorial');

  // Quiz State
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({
    recipient: 'solo-male',
    sensation: 'heating-thrusting',
    priority: 'discreet-stealth',
  });

  // Countdown timer for Flash Deal
  const [flashTime, setFlashTime] = useState(899); // 14 mins 59 secs

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setFlashTime((prev) => (prev > 0 ? prev - 1 : 899));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Target Products
  const maleStrokerProduct = PRODUCTS.find((p) => p.id === 'aura-male-massager-thrusting-stroker-360') || PRODUCTS[1] || PRODUCTS[0];
  const dildoProduct = PRODUCTS.find((p) => p.id === 'aura-12inch-dual-density-huge-silicone-dildo') || PRODUCTS[0];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto custom-scrollbar">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl bg-[#121218] border border-white/10 rounded-3xl shadow-2xl text-white overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-[#16161F] shrink-0">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300">
                <Sparkles className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
                    AURA Pre-Lander & Bridge Page Experience
                  </h2>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] uppercase font-mono font-bold tracking-wider">
                    High Conversion Mode
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  Select a pre-lander template style below to experience high-converting campaign landing views:
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
              title="Close Pre-Lander"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Template Switcher Tabs */}
          <div className="grid grid-cols-3 bg-[#0B0B0D] border-b border-white/10 text-xs font-semibold shrink-0">
            <button
              onClick={() => setActiveTab('advertorial')}
              className={`py-3 px-2 text-center transition-all flex items-center justify-center gap-1.5 border-r border-white/5 ${
                activeTab === 'advertorial'
                  ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              <span>Editorial Report</span>
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`py-3 px-2 text-center transition-all flex items-center justify-center gap-1.5 border-r border-white/5 ${
                activeTab === 'quiz'
                  ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Intimacy Match Quiz</span>
            </button>

            <button
              onClick={() => setActiveTab('flash-deal')}
              className={`py-3 px-2 text-center transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'flash-deal'
                  ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>15-Min Flash Offer</span>
            </button>
          </div>

          {/* Modal Content Area */}
          <div className="p-4 sm:p-8 overflow-y-auto custom-scrollbar space-y-6 flex-1 bg-[#121218]">
            {/* TEMPLATE 1: ADVERTORIAL REPORT */}
            {activeTab === 'advertorial' && (
              <div className="space-y-6">
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 font-semibold uppercase tracking-wider text-[10px]">
                      Intimacy & Wellness Report
                    </span>
                    <span>• July 2026 Edition</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <ShieldCheck className="w-4 h-4" /> Verified Medical Review & Stealth Shipping Guarantee
                  </div>
                </div>

                {/* Main Article Headline */}
                <div className="space-y-3">
                  <h1 className="text-xl sm:text-3xl font-serif font-semibold text-white leading-tight">
                    "The 2026 Breakthrough: Why 120,000+ Men & Couples Are Upgrading to 360° Heated Smart Strokers & Dual-Density Sculptures"
                  </h1>
                  <p className="text-sm text-neutral-300 leading-relaxed font-light">
                    A deep dive into next-generation sensory engineering: constant thermal warming, automatic 5-speed thrusting, 9-level vacuum suction, and 100% tax-free discreet home delivery.
                  </p>
                </div>

                {/* Author Tag */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-purple-600 flex items-center justify-center font-bold text-black text-sm">
                    ER
                  </div>
                  <div className="text-xs">
                    <div className="font-bold text-white">Dr. Elena Rostova</div>
                    <div className="text-neutral-400">Senior Wellness & Intimacy Specialist, AURA Journal</div>
                  </div>
                </div>

                {/* Main Featured Showcase Section 1: Male Stroker */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#1a1829] to-[#121218] border border-purple-500/20 space-y-4 shadow-xl">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 group">
                      <img
                        src={maleStrokerProduct.image}
                        alt={maleStrokerProduct.name}
                        className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-400 text-black text-[11px] font-bold uppercase tracking-wider">
                        #1 Rated Stroker 2026
                      </div>
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-300 text-xs font-mono font-bold">
                        Special US ${maleStrokerProduct.price}
                      </div>
                    </div>

                    <div className="w-full md:w-1/2 space-y-3">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest block">
                        Featured Invention #1
                      </span>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {maleStrokerProduct.name}
                      </h3>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        Featuring 360° constant intelligent warming (up to 104°F), 5 automatic thrusting speeds, 9 stormy vacuum suction levels, and Bluetooth App gaming sync. Includes 3 interchangeable realistic TPE sleeves.
                      </p>

                      <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300 pt-1">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>360° Constant Heating</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>5-Speed Auto Thrust</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>9 Vacuum Storm Modes</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Tax Free Delivery</span>
                        </div>
                      </div>

                      <div className="pt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => onBuyNow(maleStrokerProduct, maleStrokerProduct.colors[0]?.name || 'Default')}
                          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                        >
                          <Zap className="w-3.5 h-3.5 text-black fill-current" /> Claim Deal (${maleStrokerProduct.price})
                        </button>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectProduct(maleStrokerProduct, maleStrokerProduct.colors[0]?.name || 'Default');
                          }}
                          className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Featured Showcase Section 2: 12 Inch Dual Density Dildo */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#1a141c] to-[#121218] border border-amber-500/20 space-y-4 shadow-xl">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 group md:order-2">
                      <img
                        src={dildoProduct.image}
                        alt={dildoProduct.name}
                        className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-purple-500 text-white text-[11px] font-bold uppercase tracking-wider">
                        3.44 LBS Dual-Density
                      </div>
                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-amber-300 text-xs font-mono font-bold">
                        Special US ${dildoProduct.price}
                      </div>
                    </div>

                    <div className="w-full md:w-1/2 space-y-3 md:order-1">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest block">
                        Featured Invention #2
                      </span>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {dildoProduct.name}
                      </h3>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        3.44 LBS of premium dual-density flesh silicone (2.86" diameter thick girth) with a firm inner spine and soft outer skin. Heavy-duty 5.5" suction base for hands-free positioning. Ships in 1-3 days from US Warehouse.
                      </p>

                      <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300 pt-1">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>12" Length x 2.86" Girth</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Heavy 5.5" Suction Base</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>US Warehouse 1-3 Days</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>100% Tax Free Delivery</span>
                        </div>
                      </div>

                      <div className="pt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => onBuyNow(dildoProduct, dildoProduct.colors[0]?.name || 'Default')}
                          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 active:scale-95"
                        >
                          <Zap className="w-3.5 h-3.5 text-black fill-current" /> Claim Deal (${dildoProduct.price})
                        </button>
                        <button
                          onClick={() => {
                            onClose();
                            onSelectProduct(dildoProduct, dildoProduct.colors[0]?.name || 'Default');
                          }}
                          className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Proof Banner */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center space-y-2">
                  <div className="flex justify-center text-amber-400 gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-300 font-medium">
                    Over 4,800+ 5-Star Verified Customer Reviews across North America & Europe.
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    All orders are shipped in plain unbranded cardboard boxes with neutral billing descriptor <strong className="text-amber-300">"AW-RETAIL LOGISTICS"</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* TEMPLATE 2: INTIMACY MATCH QUIZ PRE-LANDER */}
            {activeTab === 'quiz' && (
              <div className="space-y-6 max-w-2xl mx-auto py-2">
                <div className="text-center space-y-2">
                  <span className="px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs uppercase tracking-wider font-bold inline-block">
                    Personalized Match Engine
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Find Your Perfect AURA Wellness Invention
                  </h2>
                  <p className="text-xs text-neutral-300">
                    Answer 3 quick questions to receive a tailored recommendation with an instant special promotional price!
                  </p>
                </div>

                {/* Quiz Step 1 */}
                {quizStep === 1 && (
                  <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                      Question 1 of 3
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      Who is this wellness device primarily for?
                    </h3>

                    <div className="space-y-2.5">
                      {[
                        { id: 'solo-male', label: 'Solo Male Training & Stamina (Strokers, 360° Heating)', desc: 'Focus on thrusting speeds, vacuum suction, and app control' },
                        { id: 'solo-female', label: 'Solo Female / Deep Fullness (Dual-Density Sculptures)', desc: 'Focus on girth, soft flesh texture, and hands-free suction bases' },
                        { id: 'couples', label: 'Couple Play & Dual Stimulation (Smart Wands)', desc: 'Focus on shared rhythms and ergonomic versatility' },
                      ].map((option) => (
                        <button
                          key={option.id}
                          onClick={() => {
                            setQuizAnswers({ ...quizAnswers, recipient: option.id });
                            setQuizStep(2);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-all hover:border-amber-400/80 ${
                            quizAnswers.recipient === option.id
                              ? 'bg-amber-400/10 border-amber-400 text-white font-bold'
                              : 'bg-black/40 border-white/10 text-neutral-300'
                          }`}
                        >
                          <div className="text-sm text-white font-semibold">{option.label}</div>
                          <div className="text-xs text-neutral-400 mt-0.5">{option.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quiz Step 2 */}
                {quizStep === 2 && (
                  <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                      Question 2 of 3
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      What primary sensation or technology matters most to you?
                    </h3>

                    <div className="space-y-2.5">
                      {[
                        { id: 'heating-thrusting', label: '360° Thermal Heating & Automatic Thrusting', desc: 'Warming up to 104°F with 5 automatic speeds and 9 vacuum modes' },
                        { id: 'dual-density', label: 'Ultra-Girthy Dual-Density Flesh & Suction Base', desc: '3.44 lbs heavy silicone with firm inner core and soft exterior' },
                        { id: 'app-gaming', label: 'Bluetooth App Sync & Interactive Rhythms', desc: 'Control via smartphone with custom vibration wave creation' },
                      ].map((option) => (
                        <button
                          key={option.id}
                          onClick={() => {
                            setQuizAnswers({ ...quizAnswers, sensation: option.id });
                            setQuizStep(3);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left transition-all hover:border-amber-400/80 ${
                            quizAnswers.sensation === option.id
                              ? 'bg-amber-400/10 border-amber-400 text-white font-bold'
                              : 'bg-black/40 border-white/10 text-neutral-300'
                          }`}
                        >
                          <div className="text-sm text-white font-semibold">{option.label}</div>
                          <div className="text-xs text-neutral-400 mt-0.5">{option.desc}</div>
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setQuizStep(1)}
                      className="text-xs text-neutral-400 hover:text-white underline pt-2"
                    >
                      ← Back to Question 1
                    </button>
                  </div>
                )}

                {/* Quiz Step 3: Recommendation Result */}
                {quizStep === 3 && (
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1c182c] to-[#121218] border border-amber-400/30 space-y-5 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                        100% Match Found!
                      </span>
                      <span className="text-xs text-amber-300 font-mono font-bold">
                        Special Promo Unlocked
                      </span>
                    </div>

                    {quizAnswers.recipient === 'solo-female' ? (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                          <img
                            src={dildoProduct.image}
                            alt={dildoProduct.name}
                            className="w-32 h-32 object-cover rounded-2xl border border-white/10"
                          />
                          <div>
                            <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                              Recommended Invention
                            </span>
                            <h3 className="text-base font-bold text-white">{dildoProduct.name}</h3>
                            <p className="text-xs text-neutral-300 mt-1">
                              3.44 lbs heavy dual-density silicone (2.86" diameter) with ultra-strong suction base and tax-free express shipping.
                            </p>
                            <div className="text-lg font-bold text-amber-300 mt-2">
                              US ${dildoProduct.price} <span className="text-xs text-neutral-500 line-through">${dildoProduct.originalPrice}</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 flex gap-3">
                          <button
                            onClick={() => onBuyNow(dildoProduct, dildoProduct.colors[0]?.name || 'Default')}
                            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
                          >
                            Claim Match & Express Checkout →
                          </button>
                          <button
                            onClick={() => setQuizStep(1)}
                            className="py-3.5 px-4 rounded-2xl bg-white/10 text-xs text-neutral-300"
                          >
                            Retake Quiz
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                          <img
                            src={maleStrokerProduct.image}
                            alt={maleStrokerProduct.name}
                            className="w-32 h-32 object-cover rounded-2xl border border-white/10"
                          />
                          <div>
                            <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                              Recommended Invention
                            </span>
                            <h3 className="text-base font-bold text-white">{maleStrokerProduct.name}</h3>
                            <p className="text-xs text-neutral-300 mt-1">
                              360° Constant Heating, 5-Speed Auto Thrust, 9 Vacuum Storm Modes, and Bluetooth App Sync. Includes 3 free sleeves.
                            </p>
                            <div className="text-lg font-bold text-amber-300 mt-2">
                              US ${maleStrokerProduct.price} <span className="text-xs text-neutral-500 line-through">${maleStrokerProduct.originalPrice}</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 flex gap-3">
                          <button
                            onClick={() => onBuyNow(maleStrokerProduct, maleStrokerProduct.colors[0]?.name || 'Default')}
                            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
                          >
                            Claim Match & Express Checkout →
                          </button>
                          <button
                            onClick={() => setQuizStep(1)}
                            className="py-3.5 px-4 rounded-2xl bg-white/10 text-xs text-neutral-300"
                          >
                            Retake Quiz
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TEMPLATE 3: FLASH OFFER COUNTDOWN PRE-LANDER */}
            {activeTab === 'flash-deal' && (
              <div className="space-y-6">
                {/* Timer Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-amber-500/20 border border-amber-400/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-400 animate-pulse shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        15-Minute Reserved Stealth Discount Active
                      </div>
                      <div className="text-[11px] text-neutral-300">
                        100% Tax-Free Express Delivery & Neutral Billing ("AW-RETAIL LOGISTICS")
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-2 rounded-xl bg-black/60 border border-amber-400/40 text-amber-300 font-mono text-lg font-bold">
                    {formatTimer(flashTime)}
                  </div>
                </div>

                {/* Offer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Offer 1 */}
                  <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-amber-400/50 transition-all">
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 h-48 bg-black/40">
                      <img
                        src={maleStrokerProduct.image}
                        alt={maleStrokerProduct.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-amber-400 text-black text-[10px] font-bold uppercase">
                        Hot Deal US $29.99
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-white line-clamp-2">
                        {maleStrokerProduct.name}
                      </h4>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        360° Heating + 5-Speed Auto Thrust + 9 Vacuum Modes + Bluetooth App.
                      </p>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-lg font-bold text-amber-300">$29.99</span>
                        <span className="text-xs text-neutral-500 line-through">$69.99</span>
                        <span className="text-[10px] text-emerald-400 font-bold">Save 57%</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onBuyNow(maleStrokerProduct, maleStrokerProduct.colors[0]?.name || 'Default')}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 text-black fill-current" /> Claim $29.99 Special
                    </button>
                  </div>

                  {/* Offer 2 */}
                  <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4 hover:border-amber-400/50 transition-all">
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 h-48 bg-black/40">
                      <img
                        src={dildoProduct.image}
                        alt={dildoProduct.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-purple-500 text-white text-[10px] font-bold uppercase">
                        Hot Deal US $35.45
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-white line-clamp-2">
                        {dildoProduct.name}
                      </h4>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        12" Dual-Density 3.44 lbs Girthy Silicone + 5.5" Suction Base + US 1-3 Days Delivery.
                      </p>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-lg font-bold text-amber-300">$35.45</span>
                        <span className="text-xs text-neutral-500 line-through">$79.99</span>
                        <span className="text-[10px] text-emerald-400 font-bold">Save 55%</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onBuyNow(dildoProduct, dildoProduct.colors[0]?.name || 'Default')}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 text-black fill-current" /> Claim $35.45 Special
                    </button>
                  </div>
                </div>

                {/* Promo Coupon Code Copy Box */}
                <div className="p-4 rounded-2xl bg-black/40 border border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-neutral-300">
                      Single-use promo code automatically applied: <strong className="text-amber-300 font-mono">STEALTH-AURA-2026</strong>
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-amber-400/20 text-amber-300 font-mono font-bold text-xs">
                    ACTIVE
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-[#16161F] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Stealth Unbranded Packaging
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-400" /> Tax Free Express Delivery
              </span>
            </div>

            <button
              onClick={onClose}
              className="text-xs text-neutral-300 hover:text-white hover:underline font-medium"
            >
              Continue to Main Store Directory →
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
