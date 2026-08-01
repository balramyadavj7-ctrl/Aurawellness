import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product, AdminCategory } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

interface BestSellersProps {
  products?: Product[];
  categoriesList?: AdminCategory[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
  onBuyNow: (product: Product, color: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const BestSellers: React.FC<BestSellersProps> = ({
  products = PRODUCTS,
  categoriesList,
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [sortOption, setSortOption] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');

  const defaultCategories = [
    { id: 'couples', label: 'Couples' },
    { id: 'personal-wellness', label: 'Personal Wellness' },
    { id: 'massage', label: 'Botanicals & Oils' },
    { id: 'accessories', label: 'Silk & Essentials' },
    { id: 'gift-sets', label: 'Gift Sets' },
  ];

  const categoryTabs = [
    { id: 'all', label: 'All Products' },
    ...(categoriesList && categoriesList.length > 0
      ? categoriesList.map(c => ({ id: c.id, label: c.title }))
      : defaultCategories)
  ];

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'all') return true;
    return (
      product.category === selectedCategory ||
      product.category.toLowerCase() === selectedCategory.toLowerCase() ||
      product.categoryLabel?.toLowerCase() === selectedCategory.toLowerCase()
    );
  }).sort((a, b) => {
    if (sortOption === 'price-low') return a.price - b.price;
    if (sortOption === 'price-high') return b.price - a.price;
    if (sortOption === 'rating') return b.rating - a.rating;
    return b.reviewCount - a.reviewCount; // popular
  });

  return (
    <section id="best-sellers" className="py-24 bg-[#0B0B0D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with luxury scroll-triggered entrance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> Flagship Collection
          </motion.div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Designed for <span className="font-serif italic font-normal text-amber-200">Ultimate Harmony</span>
          </h2>
          <p className="text-sm text-neutral-400 mt-3 font-light leading-relaxed">
            Discover our highest-rated ergonomic massagers, organic botanicals, and couples intimacy technology.
          </p>
        </motion.div>

        {/* Category Pills & Sorting Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10"
        >
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categoryTabs.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`py-2 px-4 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-amber-400 text-[#0B0B0D] shadow-lg shadow-amber-500/20 font-bold scale-105'
                    : 'bg-white/[0.03] border border-white/10 text-neutral-300 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-neutral-400" />
            <span className="text-xs text-neutral-400">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="bg-[#121218] border border-white/10 text-white text-xs rounded-xl px-3 py-1.5 focus:ring-amber-400 focus:border-amber-400"
            >
              <option value="popular">Most Popular</option>

              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </motion.div>

        {/* Product Cards Grid with Staggered Scroll Animations */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={wishlistIds.includes(product.id)}
            />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-[#121218] rounded-3xl border border-white/10">
            <p className="text-neutral-400 text-sm">No products found in this category.</p>
            <button
              onClick={() => onSelectCategory('all')}
              className="mt-4 px-6 py-2 rounded-full bg-amber-400 text-black text-xs font-bold"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
