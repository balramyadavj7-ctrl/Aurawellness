import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Star, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const [query, setQuery] = useState('');

  const trendingTags = ['Couples', 'WhisperQuiet', '24K Gold', 'Organic Serum', 'Silk Blindfold', 'Waterproof'];

  const results = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 p-4 bg-black/85 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl bg-[#121218] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-6 text-white"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-amber-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, materials, couples, quiet design..."
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder-neutral-500 focus:outline-none"
                />
              </div>
              <button onClick={onClose} className="p-2 text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Trending Tags */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-neutral-400">
              <span className="font-semibold text-neutral-500 uppercase text-[10px]">Trending:</span>
              {trendingTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 hover:border-amber-400 text-neutral-300 hover:text-white transition-all whitespace-nowrap"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto space-y-3 custom-scrollbar">
              {results.length === 0 ? (
                <p className="text-neutral-500 text-xs text-center py-8">No products found matching "{query}".</p>
              ) : (
                results.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p);
                      onClose();
                    }}
                    className="p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 flex items-center gap-4 cursor-pointer transition-all group"
                  >
                    <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-xl bg-black" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="text-xs font-medium text-white group-hover:text-amber-300 transition-colors">{p.name}</h4>
                      <p className="text-[11px] text-neutral-400 line-clamp-1">{p.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-amber-300 block">${p.price}</span>
                      <span className="text-[10px] text-neutral-500">★ {p.rating}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
