import React from 'react';
import { ShoppingBag, Heart, Search, Crown, Truck, User } from 'lucide-react';

interface StickyMobileBarProps {
  cartCount: number;
  wishlistCount: number;
  rewardsPoints: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenRewards: () => void;
  onOpenOrderTracker?: () => void;
  onOpenCustomerAuth?: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  cartCount,
  wishlistCount,
  rewardsPoints,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenRewards,
  onOpenOrderTracker,
  onOpenCustomerAuth,
}) => {
  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40 bg-[#121218]/90 backdrop-blur-xl border border-white/10 rounded-full p-2 shadow-2xl flex items-center justify-around text-neutral-300">
      <button
        onClick={onOpenRewards}
        className="flex flex-col items-center gap-0.5 text-[10px] hover:text-white"
      >
        <Crown className="w-4 h-4 text-amber-400" />
        <span>{rewardsPoints} pts</span>
      </button>

      {onOpenCustomerAuth && (
        <button
          onClick={onOpenCustomerAuth}
          className="flex flex-col items-center gap-0.5 text-[10px] hover:text-amber-300"
        >
          <User className="w-4 h-4 text-amber-400" />
          <span>Account</span>
        </button>
      )}

      {onOpenOrderTracker ? (
        <button
          onClick={onOpenOrderTracker}
          className="flex flex-col items-center gap-0.5 text-[10px] hover:text-amber-300"
        >
          <Truck className="w-4 h-4 text-amber-400" />
          <span>Track</span>
        </button>
      ) : (
        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center gap-0.5 text-[10px] hover:text-white"
        >
          <Search className="w-4 h-4 text-[#A855F7]" />
          <span>Search</span>
        </button>
      )}

      <button
        onClick={onOpenWishlist}
        className="flex flex-col items-center gap-0.5 text-[10px] hover:text-white relative"
      >
        <Heart className="w-4 h-4 text-purple-400" />
        <span>Saved</span>
        {wishlistCount > 0 && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-black font-bold text-[9px] flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </button>

      <button
        onClick={onOpenCart}
        className="flex items-center gap-2 py-2 px-5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>Bag ({cartCount})</span>
      </button>
    </div>
  );
};
