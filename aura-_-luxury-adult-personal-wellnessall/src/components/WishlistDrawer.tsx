import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-[#0F0F14] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl text-white z-10"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-amber-400 fill-amber-400" />
                <h2 className="text-lg font-light tracking-tight text-white">Your Saved Wishlist</h2>
                <span className="text-xs text-neutral-400">({wishlist.length} saved)</span>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {wishlist.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <Heart className="w-12 h-12 text-neutral-600 mx-auto" />
                  <p className="text-neutral-400 text-sm font-light">No items saved in your wishlist yet.</p>
                </div>
              ) : (
                wishlist.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4 justify-between"
                  >
                    <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-xl bg-black" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="text-xs font-medium text-white line-clamp-1">{p.name}</h4>
                      <p className="text-xs font-bold text-amber-300">${p.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onAddToCart(p, p.colors[0]?.name || 'Default')}
                        className="p-2 rounded-xl bg-amber-400 text-black text-xs font-bold hover:bg-amber-300"
                        title="Move to Bag"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onRemoveFromWishlist(p)}
                        className="p-2 text-neutral-500 hover:text-rose-400"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
