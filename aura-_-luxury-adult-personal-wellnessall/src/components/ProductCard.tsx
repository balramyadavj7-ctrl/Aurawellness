import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Heart, Eye, ShoppingBag, Shield, Check, VolumeX, Zap } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: string, qty?: number) => void;
  onBuyNow: (product: Product, color: string, qty?: number) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index = 0,
  onQuickView,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isInWishlist,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBuyNow(product, selectedColor);
  };

  const calculateDiscount = () => {
    if (!product.originalPrice) return null;
    const diff = product.originalPrice - product.price;
    return Math.round((diff / product.originalPrice) * 100);
  };

  const discountPercent = calculateDiscount();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 35 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
      className="group relative bg-[#121218]/80 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-amber-400/40 hover:shadow-2xl hover:shadow-amber-400/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Media Container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#08080A] cursor-pointer" onClick={() => onQuickView(product)}>
        {/* Main Product Image */}
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Overlay Dark Tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121218] via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full bg-amber-400 text-[#0B0B0D] font-bold text-[10px] uppercase tracking-wider shadow-md">
              Best Seller
            </span>
          )}
          {discountPercent && (
            <span className="px-2.5 py-1 rounded-full bg-purple-600 text-white font-bold text-[10px] uppercase tracking-wider">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all z-10 ${
            isInWishlist
              ? 'bg-amber-400 border-amber-400 text-[#0B0B0D]'
              : 'bg-black/50 border-white/10 text-neutral-300 hover:text-white hover:bg-black/80'
          }`}
          title="Save to wishlist"
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Floating Overlay Bar */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white font-medium text-xs hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1.5">
            <span className="font-medium tracking-wider uppercase text-[10px] text-amber-400/90">
              {product.categoryLabel}
            </span>
            <div className="flex items-center gap-1 text-amber-300 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>{product.rating}</span>
              <span className="text-neutral-500 text-[11px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-lg font-light text-white tracking-tight hover:text-amber-200 transition-colors cursor-pointer leading-snug"
          >
            {product.name}
          </h3>
          <p className="text-xs text-neutral-400 line-clamp-1 mt-0.5">{product.subtitle}</p>

          {/* Key Tag Pill (WhisperQuiet, IPX7 Waterproof) */}
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/5 text-[10px] text-neutral-300">
              <VolumeX className="w-3 h-3 text-purple-400" /> {product.specs.noiseLevel}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/5 text-[10px] text-neutral-300">
              <Shield className="w-3 h-3 text-emerald-400" /> {product.specs.waterproof.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Color Swatches */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-neutral-500 uppercase font-medium">Finish:</span>
            <div className="flex items-center gap-1">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(c.name);
                  }}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    selectedColor === c.name ? 'border-amber-400 scale-125' : 'border-white/20 hover:border-white/50'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        )}

        {/* Price & Actions (Add to Bag & Buy Now) */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-500 line-through">${product.originalPrice}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleAddToCart}
              className={`py-2 px-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center gap-1 ${
                addedAnimation
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/10'
              }`}
              title="Add item to shopping bag"
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" /> <span className="hidden xs:inline">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> <span className="hidden xs:inline">Add</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              className="py-2 px-3 rounded-xl text-xs font-bold tracking-wider transition-all bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B0B0D] shadow-md shadow-amber-500/20 active:scale-95 flex items-center gap-1"
              title="Buy now & open payment options"
            >
              <Zap className="w-3.5 h-3.5 fill-current text-[#0B0B0D]" /> Buy Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
