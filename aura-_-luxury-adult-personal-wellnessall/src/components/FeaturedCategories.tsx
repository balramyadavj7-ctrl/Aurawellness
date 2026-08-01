import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { AdminCategory } from '../types';
import { CATEGORIES } from '../data/products';

interface FeaturedCategoriesProps {
  categories?: AdminCategory[];
  onSelectCategory: (categoryId: string) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({ categories, onSelectCategory }) => {
  const categoriesList = categories && categories.length > 0 ? categories : CATEGORIES;

  return (
    <section id="categories" className="py-24 bg-[#0B0B0D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-300 uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Curated Collections
            </div>
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
              Curated for <span className="font-serif italic font-normal text-amber-200">Every Desire</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-4 md:mt-0 leading-relaxed">
            Explore our meticulously formulated wellness botanicals, couples technology, and ergonomic massagers.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categoriesList.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => onSelectCategory(cat.id)}
              className="group relative h-[380px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/10 bg-[#121216] cursor-pointer shadow-xl transition-all duration-500 hover:border-amber-400/40 hover:shadow-2xl hover:shadow-purple-900/20"
            >
              {/* Category Background Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/50 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

              {/* Badge if present */}
              {cat.badge && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[10px] font-semibold tracking-widest uppercase">
                  {cat.badge}
                </div>
              )}

              {/* Top Right Arrow Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-amber-400 group-hover:text-[#0B0B0D] transition-all">
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Card Bottom Content */}
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="text-[11px] font-medium tracking-widest uppercase text-amber-400/90">
                  {cat.itemCount} Products Available
                </span>
                <h3 className="text-2xl font-light text-white tracking-tight group-hover:text-amber-200 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-neutral-300 font-light line-clamp-2 leading-relaxed">
                  {cat.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
