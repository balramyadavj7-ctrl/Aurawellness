/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ThreeProductViewer } from './components/ThreeProductViewer';
import { FeaturedCategories } from './components/FeaturedCategories';
import { BestSellers } from './components/BestSellers';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProductBenefits } from './components/ProductBenefits';
import { BrandStory } from './components/BrandStory';
import { ReviewCarousel } from './components/ReviewCarousel';
import { LimitedOffers } from './components/LimitedOffers';
import { WellnessGuide } from './components/WellnessGuide';
import { FAQSection } from './components/FAQSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { AgeGateModal } from './components/AgeGateModal';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { CheckoutModal } from './components/CheckoutModal';
import { RewardsModal } from './components/RewardsModal';
import { PreLanderModal } from './components/PreLanderModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { CustomerAuthModal } from './components/CustomerAuthModal';
import { AdminCRMModal } from './components/AdminCRMModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { Product, CartItem, AdminCategory, SiteCMSConfig, AdminReview, AdminCoupon } from './types';
import { PRODUCTS, CATEGORIES } from './data/products';
import { StoreCRMOrder } from './components/AdminCRMModal';

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aura_custom_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [categories, setCategories] = useState<AdminCategory[]>(() => {
    const saved = localStorage.getItem('aura_categories');
    return saved ? JSON.parse(saved) : CATEGORIES;
  });

  const [cmsConfig, setCmsConfig] = useState<SiteCMSConfig>(() => {
    const saved = localStorage.getItem('aura_site_cms_config');
    return saved ? JSON.parse(saved) : {
      heroBadge: 'Redefining Adult Personal Wellness',
      heroHeadline: 'Elevate Intimacy.',
      heroHeadlineHighlight: 'Reimagine Pleasure.',
      heroSubtitle: 'Sculptural design meets medical-grade silicone and ultra-silent SonicPulse™ acoustics. Engineered with Scandinavian precision for those who appreciate discretion, confidence, and uncompromising quality.',
      heroCtaText: 'Shop Collection',
      heroBgImage: ''
    };
  });

  const [reviews, setReviews] = useState<AdminReview[]>(() => {
    const saved = localStorage.getItem('aura_reviews');
    return saved ? JSON.parse(saved) : [];
  });

  const [coupons, setCoupons] = useState<AdminCoupon[]>(() => {
    const saved = localStorage.getItem('aura_coupons');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<StoreCRMOrder[]>(() => {
    const saved = localStorage.getItem('aura_crm_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [announcementText, setAnnouncementText] = useState<string>(() => {
    const saved = localStorage.getItem('aura_announcement_bar');
    return saved || 'Complimentary Stealth Express Delivery on orders over $90';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [
      { product: products[0] || PRODUCTS[0], quantity: 1, selectedColor: (products[0] || PRODUCTS[0]).colors[0]?.name || 'Obsidian Black', giftWrapped: true }
    ];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : [PRODUCTS[1]];
  });

  // AURA Rewards state
  const [rewardsPoints, setRewardsPoints] = useState<number>(() => {
    const saved = localStorage.getItem('aura_rewards_points');
    return saved ? parseInt(saved, 10) : 450;
  });

  const [claimedDaily, setClaimedDaily] = useState<boolean>(() => {
    const saved = localStorage.getItem('aura_claimed_daily');
    return saved === 'true';
  });

  const [redeemedCodes, setRedeemedCodes] = useState<{ code: string; title: string }[]>(() => {
    const saved = localStorage.getItem('aura_redeemed_vouchers');
    return saved ? JSON.parse(saved) : [
      { code: 'AURA15', title: '$15 Privé Welcome Discount' }
    ];
  });

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);
  const [isPreLanderOpen, setIsPreLanderOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [isCustomerAuthOpen, setIsCustomerAuthOpen] = useState(false);
  const [isAdminCRMOpen, setIsAdminCRMOpen] = useState(false);

  // Automatically show Customer Login page right after 18+ verification or on first session visit when age is already verified
  useEffect(() => {
    const verified = localStorage.getItem('aura_age_verified');
    const loginShown = sessionStorage.getItem('aura_session_login_shown');
    if (verified && !loginShown) {
      sessionStorage.setItem('aura_session_login_shown', 'true');
      setIsCustomerAuthOpen(true);
    }
  }, []);

  const handleAgeConfirmed = () => {
    sessionStorage.setItem('aura_session_login_shown', 'true');
    setIsCustomerAuthOpen(true);
  };

  useEffect(() => {
    localStorage.setItem('aura_custom_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aura_announcement_bar', announcementText);
  }, [announcementText]);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aura_rewards_points', rewardsPoints.toString());
  }, [rewardsPoints]);

  useEffect(() => {
    localStorage.setItem('aura_claimed_daily', claimedDaily.toString());
  }, [claimedDaily]);

  useEffect(() => {
    localStorage.setItem('aura_redeemed_vouchers', JSON.stringify(redeemedCodes));
  }, [redeemedCodes]);

  // Rewards handlers
  const handleRedeemReward = (cost: number, code: string, title: string) => {
    if (rewardsPoints >= cost) {
      setRewardsPoints((prev) => prev - cost);
      setRedeemedCodes((prev) => [...prev, { code, title }]);
    }
  };

  const handleClaimDailyPoints = () => {
    if (!claimedDaily) {
      setRewardsPoints((prev) => prev + 50);
      setClaimedDaily(true);
    }
  };

  // Cart operations
  const handleAddToCart = (product: Product, color: string, qty: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedColor === color);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === color
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty, selectedColor: color }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, color: string, qty: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedColor === color);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === color
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty, selectedColor: color }];
    });
    setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, color: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(productId, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedColor === color ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveItem = (productId: string, color: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedColor === color)));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const wishlistIds = wishlist.map((p) => p.id);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white font-sans antialiased selection:bg-amber-400 selection:text-black">
      {/* 18+ Age Gate Security Modal */}
      <AgeGateModal onConfirm={handleAgeConfirmed} />

      {/* Sticky Glass Navbar */}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        rewardsPoints={rewardsPoints}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenRewards={() => setIsRewardsOpen(true)}
        onOpenPreLander={() => setIsPreLanderOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenCustomerAuth={() => setIsCustomerAuthOpen(true)}
        onOpenAdminCRM={() => setIsAdminCRMOpen(true)}
        announcementText={announcementText}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        activeSection="home"
      />

      {/* Hero Section */}
      <Hero
        cmsConfig={cmsConfig}
        onShopClick={() => scrollToSection('best-sellers')}
        onExplore3DClick={() => scrollToSection('studio')}
        onOpenPreLander={() => setIsPreLanderOpen(true)}
      />

      {/* Featured Categories Grid */}
      <FeaturedCategories
        categories={categories}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          scrollToSection('best-sellers');
        }}
      />

      {/* Interactive 3D Product Showcase */}
      <section id="studio" className="py-20 bg-[#08080A] relative border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ThreeProductViewer
            onAddToCart={() => handleAddToCart(products[0] || PRODUCTS[0], (products[0] || PRODUCTS[0]).colors[0]?.name || 'Obsidian Black')}
          />
        </div>
      </section>

      {/* Best Sellers & Full Catalog */}
      <BestSellers
        products={products}
        categoriesList={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onQuickView={(p) => setQuickViewProduct(p)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* Why Choose Us & Craft Pillars */}
      <WhyChooseUs />

      {/* Interactive Engineering & Specs Visualizer */}
      <ProductBenefits />

      {/* Brand Philosophy & Story */}
      <BrandStory />

      {/* Verified Reviews Carousel */}
      <ReviewCarousel reviews={reviews} />

      {/* Limited Time Offers & Bundle Special */}
      <LimitedOffers onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} />

      {/* Educational Articles & AI Intimacy Guide */}
      <WellnessGuide onQuickView={(p) => setQuickViewProduct(p)} />

      {/* FAQ & Stealth Shipping Details */}
      <FAQSection />

      {/* Newsletter Privé Club */}
      <Newsletter />

      {/* Footer */}
      <Footer
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenCustomerAuth={() => setIsCustomerAuthOpen(true)}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Quick View Overlay Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        isInWishlist={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
      />

      {/* Saved Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      {/* Live Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Stealth Multi-step Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
      />

      {/* AURA Privé Loyalty Rewards Modal */}
      <RewardsModal
        isOpen={isRewardsOpen}
        onClose={() => setIsRewardsOpen(false)}
        points={rewardsPoints}
        onRedeemReward={handleRedeemReward}
        onClaimDailyPoints={handleClaimDailyPoints}
        claimedDaily={claimedDaily}
        redeemedCodes={redeemedCodes}
      />

      {/* Campaign Pre-Lander & Bridge Page Modal */}
      <PreLanderModal
        isOpen={isPreLanderOpen}
        onClose={() => setIsPreLanderOpen(false)}
        onSelectProduct={(p, col) => setQuickViewProduct(p)}
        onBuyNow={handleBuyNow}
      />

      {/* Real-time Order & Stealth Tracker Modal */}
      <OrderTrackerModal
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
      />

      {/* Customer Stealth Vault Auth & Account Modal */}
      <CustomerAuthModal
        isOpen={isCustomerAuthOpen}
        onClose={() => setIsCustomerAuthOpen(false)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenRewards={() => setIsRewardsOpen(true)}
        onAddToCart={handleAddToCart}
        onQuickReorder={(product, color, qty) => {
          handleAddToCart(product, color, qty || 1);
          setIsCartOpen(true);
        }}
      />

      {/* Store CRM & Admin Management Portal Modal */}
      <AdminCRMModal
        isOpen={isAdminCRMOpen}
        onClose={() => setIsAdminCRMOpen(false)}
        products={products}
        onUpdateProducts={(updated) => setProducts(updated)}
        announcementText={announcementText}
        onUpdateAnnouncement={(txt) => setAnnouncementText(txt)}
        categoriesList={categories}
        onUpdateCategories={(cats) => setCategories(cats)}
        cmsConfig={cmsConfig}
        onUpdateCmsConfig={(cfg) => setCmsConfig(cfg)}
        reviews={reviews}
        onUpdateReviews={(revs) => setReviews(revs)}
        coupons={coupons}
        onUpdateCoupons={(cps) => setCoupons(cps)}
        orders={orders}
        onUpdateOrders={(ords) => setOrders(ords)}
      />

      {/* Sticky Bottom Action Bar for Mobile Devices */}
      <StickyMobileBar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        rewardsPoints={rewardsPoints}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenRewards={() => setIsRewardsOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenCustomerAuth={() => setIsCustomerAuthOpen(true)}
      />
    </div>
  );
}
