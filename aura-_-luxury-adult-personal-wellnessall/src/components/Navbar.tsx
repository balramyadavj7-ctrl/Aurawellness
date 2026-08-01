import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, ShoppingBag, ShieldCheck, Menu, X, Sparkles, ChevronDown, Crown, Truck, User, LayoutDashboard } from 'lucide-react';
import { CATEGORIES } from '../data/products';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  rewardsPoints: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenRewards: () => void;
  onOpenPreLander?: () => void;
  onOpenOrderTracker?: () => void;
  onOpenCustomerAuth?: () => void;
  onOpenAdminCRM?: () => void;
  announcementText?: string;
  onSelectCategory: (categoryId: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  rewardsPoints,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenRewards,
  onOpenPreLander,
  onOpenOrderTracker,
  onOpenCustomerAuth,
  onOpenAdminCRM,
  announcementText,
  onSelectCategory,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setIsShopDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#121218] via-[#1c142e] to-[#121218] border-b border-white/5 py-1.5 px-4 text-center text-xs text-neutral-300 flex items-center justify-between sm:justify-center gap-3 overflow-x-auto">
        <div className="flex items-center gap-2">
          {onOpenAdminCRM && (
            <button
              onClick={onOpenAdminCRM}
              className="py-0.5 px-2.5 rounded-full bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 border border-amber-400/40 shrink-0 cursor-pointer"
              title="Open Store CRM & Live Website Management"
            >
              <LayoutDashboard className="w-3 h-3 text-amber-400" /> Store CRM Admin
            </button>
          )}

          {onOpenPreLander && (
            <button
              onClick={onOpenPreLander}
              className="py-0.5 px-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 shadow-sm transition-transform active:scale-95 animate-pulse shrink-0 cursor-pointer"
              title="View Pre-Lander Bridge Pages & Advertorials"
            >
              <Sparkles className="w-3 h-3 fill-current text-black" /> Pre-Landers
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 text-[11px] shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Safe, Secure & Insured Delivery Guaranteed
        </span>

        <span className="hidden sm:inline text-neutral-600">•</span>
        <span className="hidden sm:inline text-neutral-200 shrink-0">
          {announcementText || 'Complimentary Stealth Express Delivery on orders over $90'}
        </span>
        <span className="hidden md:inline text-neutral-600">•</span>
        <span className="hidden md:inline-flex items-center gap-1 text-purple-300 shrink-0">
          <Sparkles className="w-3 h-3 text-amber-300" /> Neutral Billing ("AW-RETAIL")
        </span>
      </div>

      {/* Main Glass Header */}
      <nav
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#0B0B0D]/85 backdrop-blur-xl border-white/10 shadow-2xl py-3.5'
            : 'bg-[#0B0B0D]/50 backdrop-blur-md border-white/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group text-left"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 via-amber-400 to-indigo-500 p-[1px] transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#0B0B0D] rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-amber-300 to-purple-400 animate-pulse" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-light tracking-[0.25em] text-white font-serif uppercase block leading-none">
                AURA
              </span>
              <span className="text-[9px] tracking-[0.3em] text-neutral-400 font-sans uppercase block mt-1">
                Personal Wellness
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Shop with Dropdown */}
            <div className="relative" onMouseLeave={() => setIsShopDropdownOpen(false)}>
              <button
                onMouseEnter={() => setIsShopDropdownOpen(true)}
                onClick={() => scrollToSection('best-sellers')}
                className="flex items-center gap-1 text-sm font-medium text-neutral-300 hover:text-white transition-colors py-2"
              >
                Shop Collection <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
              </button>

              <AnimatePresence>
                {isShopDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full left-0 w-72 bg-[#121218]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl space-y-1"
                  >
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory(cat.id);
                          scrollToSection('best-sellers');
                          setIsShopDropdownOpen(false);
                        }}
                        className="w-full text-left p-2.5 rounded-xl hover:bg-white/[0.06] transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-xs font-medium text-white group-hover:text-amber-300 transition-colors">
                            {cat.title}
                          </div>
                          <div className="text-[11px] text-neutral-400 line-clamp-1">
                            {cat.subtitle}
                          </div>
                        </div>
                        {cat.badge && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            {cat.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => scrollToSection('categories')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              Collections
            </button>

            <button
              onClick={() => scrollToSection('best-sellers')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              Best Sellers
            </button>

            <button
              onClick={() => scrollToSection('benefits')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              Engineering
            </button>

            {onOpenPreLander && (
              <button
                onClick={onOpenPreLander}
                className="text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Pre-Landers
              </button>
            )}

            <button
              onClick={() => scrollToSection('wellness-guide')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Wellness Guide
            </button>

            <button
              onClick={() => scrollToSection('brand-story')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              About AURA
            </button>

            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors"
            >
              FAQ
            </button>

            {onOpenOrderTracker && (
              <button
                onClick={onOpenOrderTracker}
                className="text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full border border-white/10"
              >
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                <span>Track Order</span>
              </button>
            )}
          </div>

          {/* Right Utilities Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Rewards Visual Indicator Trigger */}
            <button
              onClick={onOpenRewards}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-gradient-to-r from-amber-400/10 via-purple-500/10 to-amber-400/10 hover:from-amber-400/20 hover:to-purple-500/20 border border-amber-400/30 text-amber-300 transition-all text-xs font-medium shadow-sm hover:scale-105 active:scale-95"
              title="AURA Privé Rewards Club"
            >
              <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
              <span className="font-mono font-bold">{rewardsPoints}</span>
              <span className="text-[10px] uppercase tracking-wider text-amber-200/80 font-sans hidden sm:inline">Pts</span>
            </button>

            {/* Store CRM Admin Trigger */}
            {onOpenAdminCRM && (
              <button
                onClick={onOpenAdminCRM}
                className="p-2.5 rounded-full bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-amber-300 transition-all relative flex items-center gap-1.5 px-3 cursor-pointer"
                title="Store CRM & Admin Management Portal"
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wider hidden xl:inline">Admin CRM</span>
              </button>
            )}

            {/* Customer Account Vault Trigger */}
            {onOpenCustomerAuth && (
              <button
                onClick={onOpenCustomerAuth}
                className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-amber-300 transition-all relative flex items-center gap-1.5 px-3 cursor-pointer"
                title="Customer Stealth Vault & Account"
              >
                <User className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-medium hidden md:inline">Account</span>
              </button>
            )}

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white transition-all"
              title="Search collection"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onOpenWishlist}
              className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white transition-all relative"
              title="Saved Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-[#0B0B0D] font-bold text-[10px] flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white transition-all relative flex items-center gap-2 px-3.5"
            >
              <ShoppingBag className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-medium hidden sm:inline">Bag</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center shadow-lg shadow-purple-900/40">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Shop Now CTA Button */}
            <button
              onClick={() => scrollToSection('best-sellers')}
              className="hidden md:inline-flex items-center gap-2 py-2 px-4 rounded-full bg-gradient-to-r from-amber-400/90 to-amber-500 text-[#0B0B0D] font-semibold text-xs tracking-wider uppercase hover:opacity-95 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
            >
              Shop Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0B0B0D] border-b border-white/10 px-6 py-6 space-y-4"
            >
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => scrollToSection('best-sellers')}
                  className="block w-full text-left py-2 text-base font-light text-neutral-200 border-b border-white/5"
                >
                  Shop Best Sellers
                </button>

                <div className="py-2 border-b border-white/5">
                  <div className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                    Categories
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory(cat.id);
                          scrollToSection('best-sellers');
                        }}
                        className="text-left text-xs py-1.5 px-2.5 rounded-lg bg-white/[0.03] text-neutral-300"
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => scrollToSection('benefits')}
                  className="block w-full text-left py-2 text-base font-light text-neutral-200 border-b border-white/5"
                >
                  Engineering & Materials
                </button>

                <button
                  onClick={() => scrollToSection('wellness-guide')}
                  className="block w-full text-left py-2 text-base font-light text-neutral-200 border-b border-white/5 flex items-center justify-between"
                >
                  <span>Wellness Guide & AI Advisor</span>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                </button>

                <button
                  onClick={() => scrollToSection('brand-story')}
                  className="block w-full text-left py-2 text-base font-light text-neutral-200 border-b border-white/5"
                >
                  About AURA
                </button>

                <button
                  onClick={() => scrollToSection('faq')}
                  className="block w-full text-left py-2 text-base font-light text-neutral-200 border-b border-white/5"
                >
                  FAQ & Discreet Delivery
                </button>

                {onOpenCustomerAuth && (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenCustomerAuth();
                    }}
                    className="w-full mt-3 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400/20 to-purple-500/20 border border-amber-400/30 text-amber-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <User className="w-4 h-4 text-amber-400" />
                    <span>Customer Stealth Vault & Login</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> 18+ Age Verified
                </span>
                <span>Stealth Billing Descriptor</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
