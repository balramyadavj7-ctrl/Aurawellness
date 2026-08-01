import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Lock,
  Mail,
  KeyRound,
  User,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  LogOut,
  Package,
  MapPin,
  CreditCard,
  Bell,
  Crown,
  History,
  ShieldAlert,
  Smartphone,
  Copy,
  Check,
  Zap,
  HelpCircle,
  RotateCcw,
  ShoppingBag,
  Truck,
  ExternalLink,
  ChevronRight,
  Filter
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  color: string;
  image: string;
  quantity: number;
}

export interface CustomerOrder {
  id: string;
  date: string;
  total: number;
  status: 'In Transit' | 'Delivered' | 'Processing';
  stealthLabel: string;
  itemsCount: number;
  items: OrderItem[];
}

export interface CustomerUser {
  name: string;
  email: string;
  memberTier: string;
  points: number;
  stealthAddress: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  discreetSubjectLines: boolean;
  neutralBillingActive: boolean;
  twoFactorEnabled: boolean;
  recentOrders: CustomerOrder[];
}

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOrderTracker?: () => void;
  onOpenRewards?: () => void;
  onAddToCart?: (product: Product, color: string, qty?: number) => void;
  onQuickReorder?: (product: Product, color: string, qty?: number) => void;
}

const DEFAULT_MOCK_USER: CustomerUser = {
  name: 'Alex Vance',
  email: 'alex.vance@aura-wellness.com',
  memberTier: 'AURA Reserve VIP',
  points: 1250,
  stealthAddress: {
    street: '742 Luxury Avenue, Suite 12B',
    city: 'Chicago',
    state: 'IL',
    zip: '60611',
    country: 'United States'
  },
  discreetSubjectLines: true,
  neutralBillingActive: true,
  twoFactorEnabled: true,
  recentOrders: [
    {
      id: 'AU-98214-US',
      date: 'July 29, 2026',
      total: 65.44,
      status: 'In Transit',
      stealthLabel: 'Precision Silicone Body Module',
      itemsCount: 2,
      items: [
        {
          productId: PRODUCTS[0]?.id || 'aura-12inch-dual-density-huge-silicone-dildo',
          name: PRODUCTS[0]?.name || '12 Inch Dual Density Huge Silicone Dildo',
          price: PRODUCTS[0]?.price || 35.45,
          color: PRODUCTS[0]?.colors[0]?.name || 'Realistic Flesh Pink',
          image: PRODUCTS[0]?.image || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        },
        {
          productId: PRODUCTS[1]?.id || 'aura-male-massager-thrusting-stroker-360',
          name: PRODUCTS[1]?.name || 'Male Massager Toys for Men Thrusting Male Stroker',
          price: PRODUCTS[1]?.price || 29.99,
          color: PRODUCTS[1]?.colors[0]?.name || 'Stealth Black & RGB Light',
          image: PRODUCTS[1]?.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        }
      ]
    },
    {
      id: 'AU-33419-EX',
      date: 'June 14, 2026',
      total: 35.45,
      status: 'Delivered',
      stealthLabel: 'AURA 360 Thermal Personal Unit',
      itemsCount: 1,
      items: [
        {
          productId: PRODUCTS[0]?.id || 'aura-12inch-dual-density-huge-silicone-dildo',
          name: PRODUCTS[0]?.name || '12 Inch Dual Density Huge Silicone Dildo',
          price: PRODUCTS[0]?.price || 35.45,
          color: PRODUCTS[0]?.colors[1]?.name || 'Velvet Midnight Black',
          image: PRODUCTS[0]?.image || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        }
      ]
    },
    {
      id: 'AU-11028-DL',
      date: 'May 02, 2026',
      total: 29.99,
      status: 'Delivered',
      stealthLabel: 'Dual Silent Sonic Module',
      itemsCount: 1,
      items: [
        {
          productId: PRODUCTS[1]?.id || 'aura-male-massager-thrusting-stroker-360',
          name: PRODUCTS[1]?.name || 'Male Massager Toys for Men Thrusting Male Stroker',
          price: PRODUCTS[1]?.price || 29.99,
          color: PRODUCTS[1]?.colors[1]?.name || 'Cyber Amethyst',
          image: PRODUCTS[1]?.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
          quantity: 1
        }
      ]
    }
  ]
};

export const CustomerAuthModal: React.FC<CustomerAuthModalProps> = ({
  isOpen,
  onClose,
  onOpenOrderTracker,
  onOpenRewards,
  onAddToCart,
  onQuickReorder,
}) => {
  // Auth state
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(() => {
    const saved = localStorage.getItem('aura_customer_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [mode, setMode] = useState<'signin' | 'register' | 'magic-link'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [magicSent, setMagicSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'vault' | 'privacy'>('overview');
  const [copiedCode, setCopiedCode] = useState(false);

  // Order history re-order feedback & filter state
  const [reorderedItemId, setReorderedItemId] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState<'all' | 'Delivered' | 'In Transit'>('all');

  const handleReorderItem = (item: OrderItem) => {
    const product = PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0];
    if (onQuickReorder) {
      onQuickReorder(product, item.color, item.quantity);
    } else if (onAddToCart) {
      onAddToCart(product, item.color, item.quantity);
    }

    setReorderedItemId(item.productId + '-' + item.color);
    setTimeout(() => {
      setReorderedItemId(null);
    }, 2500);
  };

  const handleReorderEntireOrder = (order: CustomerOrder) => {
    order.items.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0];
      if (onQuickReorder) {
        onQuickReorder(product, item.color, item.quantity);
      } else if (onAddToCart) {
        onAddToCart(product, item.color, item.quantity);
      }
    });

    setReorderedItemId(order.id);
    setTimeout(() => {
      setReorderedItemId(null);
    }, 2500);
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aura_customer_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aura_customer_user');
    }
  }, [currentUser]);

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsLoading(false);
      // Logged in user simulation
      const user: CustomerUser = {
        ...DEFAULT_MOCK_USER,
        name: fullName || email.split('@')[0].replace('.', ' ') || 'AURA Reserve Member',
        email: email
      };
      setCurrentUser(user);
      setSuccessMsg('Successfully authenticated! Welcome to your AURA Stealth Vault.');
    }, 600);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !fullName) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsLoading(false);
      const newUser: CustomerUser = {
        name: fullName,
        email: email,
        memberTier: 'AURA Reserve VIP',
        points: 250, // Welcome bonus points
        stealthAddress: {
          street: '100 Preferred Lane',
          city: 'New York',
          state: 'NY',
          zip: '10001',
          country: 'United States'
        },
        discreetSubjectLines: true,
        neutralBillingActive: true,
        twoFactorEnabled: false,
        recentOrders: []
      };
      setCurrentUser(newUser);
      setSuccessMsg('Account created with 250 Welcome Reward Points unlocked!');
    }, 700);
  };

  const handleMagicLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address for the Magic Link.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsLoading(false);
      setMagicSent(true);
    }, 600);
  };

  const handleDemoQuickLogin = () => {
    setCurrentUser(DEFAULT_MOCK_USER);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setMagicSent(false);
    setEmail('');
    setPassword('');
    setSuccessMsg('');
    setErrorMsg('');
  };

  const toggleDiscreetSubjects = () => {
    if (!currentUser) return;
    setCurrentUser({
      ...currentUser,
      discreetSubjectLines: !currentUser.discreetSubjectLines
    });
  };

  const toggle2FA = () => {
    if (!currentUser) return;
    setCurrentUser({
      ...currentUser,
      twoFactorEnabled: !currentUser.twoFactorEnabled
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto custom-scrollbar">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl bg-[#121218] border border-white/10 rounded-3xl shadow-2xl text-white overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-[#16161F] shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-amber-400/20 to-purple-500/20 border border-amber-400/30 text-amber-300">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-serif font-bold text-white tracking-wide flex items-center gap-2">
                  AURA Stealth Vault & Customer Portal
                </h2>
                <p className="text-xs text-neutral-400">
                  Encrypted personal account, discreet order history & VIP reward perks
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
              title="Close Portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-8 overflow-y-auto custom-scrollbar flex-1 bg-[#121218]">
            {/* LOGGED IN DASHBOARD VIEW */}
            {currentUser ? (
              <div className="space-y-6">
                {/* VIP Welcome Header */}
                <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#1d182e] via-[#141222] to-[#121218] border border-amber-400/30 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-purple-500 p-[1px]">
                        <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-serif font-bold text-amber-300 text-lg">
                          {currentUser.name.charAt(0)}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white">{currentUser.name}</h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <Crown className="w-3 h-3 text-amber-400" /> {currentUser.memberTier}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 font-mono">{currentUser.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleSignOut}
                        className="py-2 px-3.5 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-500/30 text-neutral-300 hover:text-rose-300 text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </div>
                  </div>

                  {/* Quick Stat Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider block">
                          VIP Reserve Points
                        </span>
                        <span className="text-base font-mono font-bold text-amber-300">
                          {currentUser.points} pts
                        </span>
                      </div>
                      {onOpenRewards && (
                        <button
                          onClick={() => {
                            onClose();
                            onOpenRewards();
                          }}
                          className="text-[10px] font-bold text-purple-300 hover:underline"
                        >
                          Redeem →
                        </button>
                      )}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider block">
                          Stealth Billing
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> AW-RETAIL
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-500">Active</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider block">
                          Security Status
                        </span>
                        <span className="text-xs font-bold text-white flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 256-Bit Encrypted
                        </span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-bold">Encrypted</span>
                    </div>
                  </div>
                </div>

                {/* Internal Navigation Tabs */}
                <div className="flex border-b border-white/10 text-xs font-semibold gap-2">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`py-2.5 px-4 rounded-t-xl transition-all flex items-center gap-1.5 ${
                      activeTab === 'overview'
                        ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" /> Overview
                  </button>

                  <button
                    onClick={() => setActiveTab('orders')}
                    className={`py-2.5 px-4 rounded-t-xl transition-all flex items-center gap-1.5 ${
                      activeTab === 'orders'
                        ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" /> Order History
                  </button>

                  <button
                    onClick={() => setActiveTab('vault')}
                    className={`py-2.5 px-4 rounded-t-xl transition-all flex items-center gap-1.5 ${
                      activeTab === 'vault'
                        ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" /> Address Vault
                  </button>

                  <button
                    onClick={() => setActiveTab('privacy')}
                    className={`py-2.5 px-4 rounded-t-xl transition-all flex items-center gap-1.5 ${
                      activeTab === 'privacy'
                        ? 'bg-amber-400/10 text-amber-300 border-b-2 border-amber-400 font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" /> Privacy & Security
                  </button>
                </div>

                {/* TAB 1: OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400" /> AURA Reserve VIP Privileges
                      </h4>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        As an authenticated AURA Reserve customer, all your orders automatically qualify for priority stealth fulfillment out of our Reno clean facility, lifetime warranty claims, and zero-trace neutral billing.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Priority Unbranded Packaging</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Discreet Invoice Subject Lines</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Extended 2-Year Warranty</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Early Access to New Release Sculptures</span>
                        </div>
                      </div>
                    </div>

                    {/* Recent Order Shortcut */}
                    {currentUser.recentOrders.length > 0 && (
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                            <History className="w-4 h-4 text-purple-400" /> Recent Stealth Shipment
                          </h4>
                          {onOpenOrderTracker && (
                            <button
                              onClick={() => {
                                onClose();
                                onOpenOrderTracker();
                              }}
                              className="text-xs font-bold text-amber-300 hover:underline flex items-center gap-1"
                            >
                              <span>Open Order Tracker</span> →
                            </button>
                          )}
                        </div>

                        <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                          <div>
                            <div className="font-mono font-bold text-amber-300">
                              #{currentUser.recentOrders[0].id}
                            </div>
                            <div className="text-[11px] text-neutral-400">
                              Descriptor: "{currentUser.recentOrders[0].stealthLabel}"
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 text-[10px] font-bold">
                              {currentUser.recentOrders[0].status}
                            </span>
                            <span className="font-bold text-white">
                              ${currentUser.recentOrders[0].total.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: ORDER HISTORY */}
                {activeTab === 'orders' && (() => {
                  const filteredOrders = currentUser.recentOrders.filter((order) => {
                    if (orderFilter === 'all') return true;
                    return order.status === orderFilter;
                  });

                  return (
                    <div className="space-y-4">
                      {/* Filter & Action Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                            <History className="w-4 h-4 text-amber-400" /> Stealth Order History ({filteredOrders.length})
                          </h4>
                          <p className="text-[11px] text-neutral-400">
                            Re-order past discreet purchases with 1-click or track live shipments.
                          </p>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          {/* Status Filter Buttons */}
                          <div className="flex items-center bg-black/40 border border-white/10 rounded-xl p-1 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setOrderFilter('all')}
                              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                                orderFilter === 'all'
                                  ? 'bg-amber-400 text-black font-bold'
                                  : 'text-neutral-400 hover:text-white'
                              }`}
                            >
                              All ({currentUser.recentOrders.length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setOrderFilter('In Transit')}
                              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                                orderFilter === 'In Transit'
                                  ? 'bg-amber-400 text-black font-bold'
                                  : 'text-neutral-400 hover:text-white'
                              }`}
                            >
                              In Transit
                            </button>
                            <button
                              type="button"
                              onClick={() => setOrderFilter('Delivered')}
                              className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                                orderFilter === 'Delivered'
                                  ? 'bg-amber-400 text-black font-bold'
                                  : 'text-neutral-400 hover:text-white'
                              }`}
                            >
                              Delivered
                            </button>
                          </div>

                          {onOpenOrderTracker && (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenOrderTracker();
                              }}
                              className="py-1.5 px-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold hover:bg-amber-400/20 transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              <Truck className="w-3.5 h-3.5 text-amber-400" />
                              <span>Live Tracker</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {filteredOrders.length === 0 ? (
                        <div className="p-8 text-center bg-white/[0.02] border border-white/10 rounded-2xl text-xs text-neutral-400 space-y-2">
                          <Package className="w-8 h-8 mx-auto text-neutral-500" />
                          <p>No orders match the selected filter.</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {filteredOrders.map((order) => {
                            const isOrderReordered = reorderedItemId === order.id;

                            return (
                              <div
                                key={order.id}
                                className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-amber-400/20 transition-all space-y-4"
                              >
                                {/* Order Card Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono font-bold text-amber-300 text-sm">
                                        #{order.id}
                                      </span>
                                      <span className="text-xs text-neutral-400 font-mono">
                                        ({order.date})
                                      </span>
                                    </div>
                                    <div className="text-[11px] text-neutral-400">
                                      Discreet Descriptor: <strong className="text-neutral-200 font-mono">"{order.stealthLabel}"</strong>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3">
                                    <span
                                      className={`px-3 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1.5 ${
                                        order.status === 'Delivered'
                                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                          : order.status === 'In Transit'
                                          ? 'bg-amber-400/10 text-amber-300 border-amber-400/30'
                                          : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                                      }`}
                                    >
                                      {order.status === 'Delivered' ? (
                                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                      ) : (
                                        <Truck className="w-3 h-3 text-amber-400" />
                                      )}
                                      {order.status}
                                    </span>

                                    <div className="text-right">
                                      <span className="text-[10px] text-neutral-500 block uppercase font-mono">Total Paid</span>
                                      <span className="font-mono font-bold text-white text-sm">${order.total.toFixed(2)}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Itemized Order Products */}
                                <div className="space-y-2.5">
                                  <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold block">
                                    Items in this order ({order.items?.length || order.itemsCount}):
                                  </span>

                                  {order.items && order.items.length > 0 ? (
                                    order.items.map((item, idx) => {
                                      const itemKey = item.productId + '-' + item.color;
                                      const isItemReordered = reorderedItemId === itemKey;

                                      return (
                                        <div
                                          key={idx}
                                          className="p-3 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                                        >
                                          <div className="flex items-center gap-3">
                                            <img
                                              src={item.image}
                                              alt={item.name}
                                              className="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0"
                                            />
                                            <div>
                                              <h5 className="font-bold text-white text-xs line-clamp-1">
                                                {item.name}
                                              </h5>
                                              <div className="flex items-center gap-2 text-[11px] text-neutral-400 mt-0.5">
                                                <span>Color: <strong className="text-amber-300">{item.color}</strong></span>
                                                <span>•</span>
                                                <span>Qty: <strong className="text-white">{item.quantity}</strong></span>
                                                <span>•</span>
                                                <span className="font-mono text-white">${item.price.toFixed(2)}</span>
                                              </div>
                                            </div>
                                          </div>

                                          {/* Quick Re-Order Button per Item */}
                                          <button
                                            type="button"
                                            onClick={() => handleReorderItem(item)}
                                            className={`py-2 px-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                                              isItemReordered
                                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                                                : 'bg-amber-400/10 hover:bg-amber-400/20 border-amber-400/30 text-amber-300 hover:text-white'
                                            }`}
                                          >
                                            {isItemReordered ? (
                                              <>
                                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                                <span>Added to Cart!</span>
                                              </>
                                            ) : (
                                              <>
                                                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                                                <span>Quick Re-Order</span>
                                              </>
                                            )}
                                          </button>
                                        </div>
                                      );
                                    })
                                  ) : (
                                    <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-neutral-300">
                                      "{order.stealthLabel}" (${order.total.toFixed(2)})
                                    </div>
                                  )}
                                </div>

                                {/* Order Card Footer Action Row */}
                                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 text-xs">
                                  <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Insured Unbranded Box • USA Shipping
                                  </span>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleReorderEntireOrder(order)}
                                      className={`py-1.5 px-3 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                        isOrderReordered
                                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-neutral-200 hover:text-white'
                                      }`}
                                    >
                                      {isOrderReordered ? (
                                        <>
                                          <Check className="w-3 h-3 text-emerald-400" />
                                          <span>Package Re-Added to Cart!</span>
                                        </>
                                      ) : (
                                        <>
                                          <RotateCcw className="w-3 h-3 text-amber-400" />
                                          <span>Re-Order Entire Package</span>
                                        </>
                                      )}
                                    </button>

                                    {onOpenOrderTracker && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onClose();
                                          onOpenOrderTracker();
                                        }}
                                        className="py-1.5 px-3 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                                      >
                                        <ExternalLink className="w-3 h-3" />
                                        <span>Track Package</span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* TAB 3: ADDRESS VAULT */}
                {activeTab === 'vault' && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-amber-400" /> Saved Stealth Shipping Address
                        </h4>
                        <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 text-[10px] font-mono font-bold">
                          Default Box Delivery
                        </span>
                      </div>

                      <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs text-neutral-300 space-y-1">
                        <div className="font-bold text-white">{currentUser.name}</div>
                        <div>{currentUser.stealthAddress.street}</div>
                        <div>
                          {currentUser.stealthAddress.city}, {currentUser.stealthAddress.state}{' '}
                          {currentUser.stealthAddress.zip}
                        </div>
                        <div className="text-neutral-500">{currentUser.stealthAddress.country}</div>
                      </div>

                      <div className="text-[11px] text-neutral-400 flex items-center gap-1.5 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>All shipments are wrapped in plain double-walled cardboard boxes with zero logos.</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: PRIVACY & SECURITY */}
                {activeTab === 'privacy' && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <Lock className="w-4 h-4 text-purple-400" /> Stealth & Notification Rules
                      </h4>

                      <div className="space-y-3 text-xs">
                        {/* Toggle 1 */}
                        <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                          <div>
                            <div className="font-semibold text-white">Discreet Email Subject Lines</div>
                            <div className="text-[11px] text-neutral-400">
                              Order updates arrive as neutral "AW Logistics Order Confirmation"
                            </div>
                          </div>
                          <button
                            onClick={toggleDiscreetSubjects}
                            className={`w-11 h-6 rounded-full transition-colors relative ${
                              currentUser.discreetSubjectLines ? 'bg-amber-400' : 'bg-neutral-700'
                            }`}
                          >
                            <span
                              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-black transition-transform ${
                                currentUser.discreetSubjectLines ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>

                        {/* Toggle 2 */}
                        <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                          <div>
                            <div className="font-semibold text-white">Two-Factor Authentication (2FA)</div>
                            <div className="text-[11px] text-neutral-400">
                              Require OTP passcode when logging into your AURA Vault
                            </div>
                          </div>
                          <button
                            onClick={toggle2FA}
                            className={`w-11 h-6 rounded-full transition-colors relative ${
                              currentUser.twoFactorEnabled ? 'bg-amber-400' : 'bg-neutral-700'
                            }`}
                          >
                            <span
                              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-black transition-transform ${
                                currentUser.twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>

                        {/* Neutral Billing Notice */}
                        <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-[11px] text-amber-200 flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>
                            Your bank or credit card statement will always reflect <strong className="text-white">AW-RETAIL LOGISTICS</strong>.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* LOGIN / REGISTER FORM VIEW */
              <div className="space-y-6 max-w-md mx-auto py-2">
                {/* Switcher Mode Tabs */}
                <div className="flex rounded-2xl bg-black/50 p-1 border border-white/10 text-xs font-semibold">
                  <button
                    onClick={() => {
                      setMode('signin');
                      setErrorMsg('');
                    }}
                    className={`flex-1 py-2.5 rounded-xl transition-all text-center ${
                      mode === 'signin'
                        ? 'bg-amber-400 text-black font-bold shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setMode('register');
                      setErrorMsg('');
                    }}
                    className={`flex-1 py-2.5 rounded-xl transition-all text-center ${
                      mode === 'register'
                        ? 'bg-amber-400 text-black font-bold shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Create Account
                  </button>
                  <button
                    onClick={() => {
                      setMode('magic-link');
                      setErrorMsg('');
                      setMagicSent(false);
                    }}
                    className={`flex-1 py-2.5 rounded-xl transition-all text-center ${
                      mode === 'magic-link'
                        ? 'bg-amber-400 text-black font-bold shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Magic Link
                  </button>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* SIGN IN FORM */}
                {mode === 'signin' && (
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-300">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex.vance@aura-wellness.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-semibold text-neutral-300">Password</label>
                        <button
                          type="button"
                          onClick={() => setMode('magic-link')}
                          className="text-[11px] text-amber-300 hover:underline"
                        >
                          Passwordless Magic Link?
                        </button>
                      </div>
                      <div className="relative">
                        <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full pl-10 pr-10 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <Zap className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>Access Stealth Vault</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    {/* Quick Demo Login Button */}
                    <button
                      type="button"
                      onClick={handleDemoQuickLogin}
                      className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Crown className="w-3.5 h-3.5 text-amber-400" /> Instant Demo VIP Login (Alex Vance)
                    </button>
                  </form>
                )}

                {/* REGISTER FORM */}
                {mode === 'register' && (
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-300">
                        Full Name / Preferred Alias
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Alex Vance"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-300">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex.vance@aura-wellness.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-neutral-300">
                        Vault Password
                      </label>
                      <div className="relative">
                        <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 8 characters"
                          className="w-full pl-10 pr-10 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/20 text-[11px] text-amber-200 flex items-center gap-2">
                      <GiftIcon className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Includes <strong>250 Bonus AURA Reserve Points</strong> upon account creation!</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <Zap className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>Create Stealth Account</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* MAGIC LINK FORM */}
                {mode === 'magic-link' && (
                  <div className="space-y-4">
                    {magicSent ? (
                      <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                        <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                        <h4 className="text-base font-bold text-white">Discreet Magic Token Sent!</h4>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          We sent a single-use passwordless security link to <strong className="text-white">{email}</strong> with neutral subject line <em>"AW Logistics Security Token"</em>.
                        </p>
                        <button
                          onClick={handleDemoQuickLogin}
                          className="py-2.5 px-5 rounded-xl bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider shadow-md"
                        >
                          Simulate Clicking Magic Link →
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleMagicLink} className="space-y-4">
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          Enter your email to receive an instant, single-use encrypted login link. No password required.
                        </p>

                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-neutral-300">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="alex.vance@aura-wellness.com"
                              className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
                        >
                          {isLoading ? (
                            <Zap className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <span>Send Stealth Magic Token</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 sm:p-5 border-t border-white/10 bg-[#16161F] shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Zero-trace neutral billing & discreet email communications</span>
            </div>

            <button
              onClick={onClose}
              className="py-2 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-all"
            >
              Close Portal
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// Helper Icon
function GiftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}
