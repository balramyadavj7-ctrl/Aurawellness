import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Shield, ShieldCheck, VolumeX, BatteryCharging, Check, ShoppingBag, Heart, Sparkles, Droplets, Zap } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, qty?: number) => void;
  onBuyNow: (product: Product, color: string, qty?: number) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isInWishlist,
}) => {
  if (!product) return null;

  const [activeImg, setActiveImg] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'vibration'>('overview');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#121218] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row text-white"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 border border-white/10 text-neutral-300 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Gallery */}
          <div className="lg:w-1/2 p-6 sm:p-8 bg-[#08080A] flex flex-col justify-between space-y-4">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/10 bg-black">
              <img
                src={activeImg}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border transition-all ${
                    activeImg === img ? 'border-amber-400 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Information & Specs */}
          <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[90vh]">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                <span className="text-amber-400 font-medium uppercase tracking-wider text-[10px]">
                  {product.categoryLabel}
                </span>
                <div className="flex items-center gap-1 text-amber-300 font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{product.rating}</span>
                  <span className="text-neutral-500">({product.reviewCount} verified reviews)</span>
                </div>
              </div>

              <h2 className="text-2xl font-light tracking-tight text-white">{product.name}</h2>
              <p className="text-xs text-neutral-400 font-light mt-1">{product.subtitle}</p>

              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-3xl font-bold text-white">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-500 line-through">${product.originalPrice}</span>
                )}
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  In Stock & Ready for Stealth Shipping
                </span>
              </div>
            </div>

            {/* Navigation Tabs (Overview / Specs / Rhythm Modes) */}
            <div className="flex border-b border-white/10 gap-4 text-xs font-medium">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-2 transition-colors ${activeTab === 'overview' ? 'text-amber-300 border-b-2 border-amber-400' : 'text-neutral-400'}`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 transition-colors ${activeTab === 'specs' ? 'text-amber-300 border-b-2 border-amber-400' : 'text-neutral-400'}`}
              >
                Technical Specs
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-4 text-xs text-neutral-300 font-light leading-relaxed">
                <p>{product.description}</p>
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Key Highlights:</span>
                  <ul className="space-y-1">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-neutral-500 uppercase block">Material</span>
                  <span className="text-white font-medium">{product.specs.material}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-neutral-500 uppercase block">Acoustics</span>
                  <span className="text-white font-medium">{product.specs.noiseLevel}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-neutral-500 uppercase block">Waterproof</span>
                  <span className="text-white font-medium">{product.specs.waterproof}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] text-neutral-500 uppercase block">Battery Runtime</span>
                  <span className="text-white font-medium">{product.specs.batteryLife}</span>
                </div>
              </div>
            )}

            {/* Color Finish Selection */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                  Select Finish: <span className="text-amber-300">{selectedColor}</span>
                </label>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`px-3 py-1.5 rounded-xl border text-xs flex items-center gap-2 transition-all ${
                        selectedColor === c.name
                          ? 'bg-white/10 border-amber-400 text-white'
                          : 'bg-white/[0.02] border-white/10 text-neutral-400'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                Select Quantity: <span className="text-amber-300">{quantity} item{quantity > 1 ? 's' : ''}</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-sm flex items-center justify-center transition-all"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-center font-mono font-bold text-white text-sm focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-sm flex items-center justify-center transition-all"
                >
                  +
                </button>
                <div className="flex gap-1 ml-2">
                  {[2, 5, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuantity(num)}
                      className={`px-2.5 py-2 rounded-xl border text-xs font-mono font-medium transition-all ${
                        quantity === num
                          ? 'bg-amber-400 border-amber-400 text-black font-bold'
                          : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      +{num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3.5 px-4 rounded-2xl font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white/[0.08] hover:bg-white/[0.15] border border-white/10 text-white'
                }`}
              >
                {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                {added ? 'Added to Bag!' : `Add to Bag — $${product.price * quantity}`}
              </button>

              <button
                onClick={() => onBuyNow(product, selectedColor, quantity)}
                className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black shadow-lg shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-current text-black" /> Buy Now (${product.price * quantity})
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3.5 rounded-2xl border transition-all shrink-0 flex items-center justify-center ${
                  isInWishlist ? 'bg-amber-400 border-amber-400 text-black' : 'bg-white/[0.03] border-white/10 text-neutral-300 hover:text-white'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Safe & Secure Delivery Guarantee Callout */}
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-3 mt-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">100% Safe, Secure & Insured Delivery</span>
                <span className="text-[11px] text-neutral-300">
                  Delivered in double-walled plain black/brown box with zero product names or brand logos. Tamper-evident security sealed & 100% courier insured.
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
