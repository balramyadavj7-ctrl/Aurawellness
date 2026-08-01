import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Crown, Sparkles, Gift, Check, ArrowRight, ShieldCheck, Copy, Star, Zap, Package, Truck, Clock } from 'lucide-react';

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  code: string;
  icon: string;
  category: 'discount' | 'gift' | 'shipping';
}

export interface MockOrder {
  id: string;
  date: string;
  status: 'Delivered' | 'In Transit' | 'Stealth Packing';
  estimatedDelivery: string;
  trackingNumber: string;
  total: number;
  descriptor: string;
  items: { name: string; qty: number; color: string; price: number }[];
}

const MOCK_ORDERS: MockOrder[] = [
  {
    id: '#AURA-88392',
    date: 'July 28, 2026',
    status: 'In Transit',
    estimatedDelivery: 'July 31, 2026',
    trackingNumber: 'AW-TRK-99204',
    total: 165,
    descriptor: 'AW-RETAIL LOGISTICS',
    items: [
      { name: 'AURA Sculpted Obsidian Wand', qty: 1, color: 'Obsidian Black', price: 165 }
    ]
  },
  {
    id: '#AURA-74910',
    date: 'July 15, 2026',
    status: 'Delivered',
    estimatedDelivery: 'Delivered July 18, 2026',
    trackingNumber: 'AW-TRK-81203',
    total: 210,
    descriptor: 'AW-RETAIL LOGISTICS',
    items: [
      { name: 'AURA Pulse Sonic Wand', qty: 1, color: 'Midnight Amethyst', price: 180 },
      { name: 'Organic Organic Elixir Oil', qty: 1, color: 'Gold Dropper', price: 45 }
    ]
  },
  {
    id: '#AURA-61204',
    date: 'June 02, 2026',
    status: 'Delivered',
    estimatedDelivery: 'Delivered June 05, 2026',
    trackingNumber: 'AW-TRK-60091',
    total: 140,
    descriptor: 'AW-RETAIL LOGISTICS',
    items: [
      { name: 'AURA Pure Crystal Borosilicate', qty: 1, color: 'Crystal Clear', price: 140 }
    ]
  }
];

const AVAILABLE_REWARDS: RewardItem[] = [
  {
    id: 'reward-15-off',
    title: '$15 Off Voucher',
    description: 'Applicable on any order over $75',
    cost: 250,
    code: 'AURAREWARD15',
    icon: 'Gift',
    category: 'discount',
  },
  {
    id: 'reward-free-ship',
    title: 'Free Stealth Express Shipping',
    description: 'Waives express shipping fee on any order',
    cost: 200,
    code: 'AURASHIPFREE',
    icon: 'Zap',
    category: 'shipping',
  },
  {
    id: 'reward-velvet-box',
    title: 'Complimentary Velvet Box',
    description: 'Upgrade your order to luxury velvet packaging',
    cost: 150,
    code: 'AURAVELVET',
    icon: 'Gift',
    category: 'gift',
  },
  {
    id: 'reward-30-off',
    title: '$30 Off Privé Voucher',
    description: 'Applicable on any order over $150',
    cost: 500,
    code: 'AURAPRIVE30',
    icon: 'Crown',
    category: 'discount',
  },
  {
    id: 'reward-silk-wrap',
    title: 'Free Silk Intimacy Pouch',
    description: 'Included silently inside your stealth package',
    cost: 350,
    code: 'AURASILKPOUCH',
    icon: 'Star',
    category: 'gift',
  },
];

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
  onRedeemReward: (cost: number, code: string, title: string) => void;
  onClaimDailyPoints: () => void;
  claimedDaily: boolean;
  redeemedCodes: { code: string; title: string }[];
}

export const RewardsModal: React.FC<RewardsModalProps> = ({
  isOpen,
  onClose,
  points,
  onRedeemReward,
  onClaimDailyPoints,
  claimedDaily,
  redeemedCodes,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'redeem' | 'earn' | 'my-vouchers' | 'history'>('redeem');

  // Tier calculation
  const getTierInfo = (pts: number) => {
    if (pts >= 1000) return { name: 'Obsidian Privé Tier', next: 2000, color: 'text-purple-300', bg: 'from-purple-900/40 to-indigo-900/40' };
    if (pts >= 400) return { name: 'Gold Sovereign Tier', next: 1000, color: 'text-amber-300', bg: 'from-amber-900/40 to-purple-900/40' };
    return { name: 'Silver Member Tier', next: 400, color: 'text-neutral-300', bg: 'from-neutral-800/40 to-amber-900/30' };
  };

  const currentTier = getTierInfo(points);
  const nextTierPoints = currentTier.next;
  const progressPercent = Math.min((points / nextTierPoints) * 100, 100);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl bg-[#121218] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-6 overflow-hidden max-h-[90vh] flex flex-col justify-between"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 border border-white/10 text-neutral-400 hover:text-white transition-all z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header & Status Card */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase tracking-widest">
              <Crown className="w-4 h-4 text-amber-400" /> AURA Privé Loyalty Rewards
            </div>

            {/* Points Balance Banner */}
            <div className={`p-6 rounded-2xl bg-gradient-to-r ${currentTier.bg} border border-white/10 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl`}>
              <div className="space-y-1 relative z-10">
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-medium">
                  Your Current Balance
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-amber-300 font-mono tracking-tight">{points}</span>
                  <span className="text-sm font-light text-neutral-300">AURA Points</span>
                </div>
                <div className="flex items-center gap-2 text-xs pt-1">
                  <span className={`font-semibold ${currentTier.color} flex items-center gap-1`}>
                    <Star className="w-3.5 h-3.5 fill-current" /> {currentTier.name}
                  </span>
                </div>
              </div>

              {/* Progress to next tier */}
              <div className="w-full sm:w-48 space-y-1.5 text-xs relative z-10 bg-black/40 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between text-[11px] text-neutral-300 font-medium">
                  <span>Next Tier</span>
                  <span className="text-amber-300">{points}/{nextTierPoints} pts</span>
                </div>
                <div className="w-full bg-neutral-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-400 to-purple-400 h-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <p className="text-[10px] text-neutral-400">Earn 1 pt per $1 spent on all orders</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/10 gap-4 sm:gap-6 text-xs font-medium overflow-x-auto pb-0.5 custom-scrollbar">
            <button
              onClick={() => setActiveTab('redeem')}
              className={`pb-2 transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'redeem' ? 'text-amber-300 border-b-2 border-amber-400 font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Gift className="w-4 h-4 text-amber-400" /> Redeem
            </button>
            <button
              onClick={() => setActiveTab('earn')}
              className={`pb-2 transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'earn' ? 'text-amber-300 border-b-2 border-amber-400 font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-400" /> Earn Points
            </button>
            <button
              onClick={() => setActiveTab('my-vouchers')}
              className={`pb-2 transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'my-vouchers' ? 'text-amber-300 border-b-2 border-amber-400 font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Crown className="w-4 h-4 text-amber-300" /> Vouchers ({redeemedCodes.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-2 transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'history' ? 'text-amber-300 border-b-2 border-amber-400 font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Package className="w-4 h-4 text-emerald-400" /> Order History
            </button>
          </div>

          {/* Scrollable Tab Content */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4 custom-scrollbar min-h-[220px]">
            {/* TAB 1: Redeem Rewards */}
            {activeTab === 'redeem' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AVAILABLE_REWARDS.map((reward) => {
                  const canRedeem = points >= reward.cost;
                  const isAlreadyRedeemed = redeemedCodes.some((c) => c.code === reward.code);

                  return (
                    <div
                      key={reward.id}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-semibold text-white">{reward.title}</h4>
                          <span className="text-xs font-mono font-bold text-amber-300 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                            {reward.cost} pts
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 font-light">{reward.description}</p>
                      </div>

                      {isAlreadyRedeemed ? (
                        <div className="flex items-center justify-between bg-emerald-950/60 border border-emerald-500/30 p-2 rounded-xl text-emerald-300 text-[11px]">
                          <span className="font-mono font-bold tracking-wider">{reward.code}</span>
                          <button
                            onClick={() => handleCopy(reward.code)}
                            className="p-1 hover:text-white transition-colors flex items-center gap-1 text-[10px]"
                          >
                            {copiedCode === reward.code ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            {copiedCode === reward.code ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      ) : (
                        <button
                          disabled={!canRedeem}
                          onClick={() => onRedeemReward(reward.cost, reward.code, reward.title)}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                            canRedeem
                              ? 'bg-amber-400 hover:bg-amber-300 text-black shadow-lg shadow-amber-500/20 active:scale-95'
                              : 'bg-white/5 text-neutral-500 cursor-not-allowed border border-white/5'
                          }`}
                        >
                          {canRedeem ? (
                            <>
                              <Gift className="w-3.5 h-3.5" /> Redeem Code
                            </>
                          ) : (
                            `Need ${reward.cost - points} more pts`
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 2: Earn More Points */}
            {activeTab === 'earn' && (
              <div className="space-y-3">
                {/* Daily Check-in */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-500/30 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
                      <Sparkles className="w-4 h-4 text-amber-300" /> Daily Stealth Check-in
                    </div>
                    <p className="text-[11px] text-neutral-400">Claim 50 bonus AURA points once per day.</p>
                  </div>
                  <button
                    disabled={claimedDaily}
                    onClick={onClaimDailyPoints}
                    className={`py-2 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      claimedDaily
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default'
                        : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg'
                    }`}
                  >
                    {claimedDaily ? 'Claimed Today (+50)' : 'Claim +50 Pts'}
                  </button>
                </div>

                {/* Other ways to earn */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="flex justify-between font-medium text-white">
                      <span>Make a Purchase</span>
                      <span className="text-amber-300 font-bold">1 Pt / $1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Earned automatically upon stealth checkout completion.</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="flex justify-between font-medium text-white">
                      <span>Privé Club Signup</span>
                      <span className="text-amber-300 font-bold">+100 Pts</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Subscribe to private journal newsletter.</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="flex justify-between font-medium text-white">
                      <span>Submit Verified Review</span>
                      <span className="text-amber-300 font-bold">+75 Pts</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Share discreet feedback after delivery.</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                    <div className="flex justify-between font-medium text-white">
                      <span>Birthday Sensation Gift</span>
                      <span className="text-amber-300 font-bold">+200 Pts</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Annual loyalty reward credited to your account.</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: My Vouchers */}
            {activeTab === 'my-vouchers' && (
              <div className="space-y-3">
                {redeemedCodes.length === 0 ? (
                  <div className="text-center py-10 text-neutral-500 text-xs space-y-2">
                    <Crown className="w-8 h-8 mx-auto text-neutral-600" />
                    <p>You haven't redeemed any reward vouchers yet.</p>
                    <button
                      onClick={() => setActiveTab('redeem')}
                      className="text-amber-400 font-bold hover:underline"
                    >
                      Browse available rewards →
                    </button>
                  </div>
                ) : (
                  redeemedCodes.map((v, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-white block">{v.title}</span>
                        <span className="text-amber-300 font-mono text-xs tracking-wider">{v.code}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(v.code)}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white font-medium flex items-center gap-1.5 transition-all"
                      >
                        {copiedCode === v.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === v.code ? 'Copied!' : 'Copy Code'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 4: Order History */}
            {activeTab === 'history' && (
              <div className="space-y-3">
                {MOCK_ORDERS.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-amber-300 text-xs">{order.id}</span>
                          <span className="text-[11px] text-neutral-400">• {order.date}</span>
                        </div>
                        <p className="text-[10px] text-neutral-500 font-mono mt-0.5">Discreet Billing: {order.descriptor}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                              : order.status === 'In Transit'
                              ? 'bg-amber-400/10 text-amber-300 border-amber-400/30'
                              : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs font-bold text-white font-mono">${order.total}</span>
                      </div>
                    </div>

                    {/* Order items */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Package className="w-3.5 h-3.5 text-purple-400" />
                            <span className="text-white font-medium">{item.name}</span>
                            <span className="text-[10px] text-neutral-400">({item.color})</span>
                          </div>
                          <span className="text-[11px] text-neutral-400 font-mono">
                            {item.qty}x • ${item.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Delivery & Tracking status */}
                    <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
                      <div className="flex items-center gap-1.5 text-emerald-300">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Estimated Delivery: <strong className="text-white">{order.estimatedDelivery}</strong></span>
                      </div>
                      <div className="flex items-center gap-1 text-neutral-400">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span>Tracking: <strong className="font-mono text-neutral-200">{order.trackingNumber}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-neutral-500">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Points never expire for active Privé members
            </span>
            <span>AURA Privé Club</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
