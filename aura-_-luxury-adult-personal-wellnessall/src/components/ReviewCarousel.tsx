import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Review, AdminReview } from '../types';

interface ReviewCarouselProps {
  reviews?: AdminReview[];
}

export const ReviewCarousel: React.FC<ReviewCarouselProps> = ({ reviews }) => {
  const [filter, setFilter] = useState<'all' | 'couples' | 'solo' | 'shipping'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const DEFAULT_REVIEWS: (Review | AdminReview)[] = [
    {
      id: 'rev-1',
      author: 'Sophia & Julian M.',
      location: 'Zurich, Switzerland',
      rating: 5,
      date: 'July 2026',
      title: 'Redefined our couples routine completely',
      comment: 'The Symphony Duo is unlike anything we have owned. It is truly silent, incredibly soft, and fits effortlessly. The magnetic stealth packaging arrived completely unmarked in 2 days. 10/10.',
      verifiedBuyer: true,
      productName: 'AURA Symphony Duo',
    },
    {
      id: 'rev-2',
      author: 'Clara K.',
      location: 'London, UK',
      rating: 5,
      date: 'June 2026',
      title: 'True quiet luxury and incredible quality',
      comment: 'I was hesitant about noise living in a shared apartment. The Arc Reserve is quieter than my electric toothbrush! The velvet silicone feels weightless and the battery lasts for weeks.',
      verifiedBuyer: true,
      productName: 'AURA Arc Reserve',
    },
    {
      id: 'rev-3',
      author: 'Dr. Evelyn B.',
      location: 'San Francisco, CA',
      rating: 5,
      date: 'July 2026',
      title: 'Pure botanical bliss, zero irritation',
      comment: 'As a wellness advocate, I analyze ingredient lists obsessively. The Velvet Nectar Serum has zero glycerin or synthetic preservatives. Silky, non-sticky, and pH balanced.',
      verifiedBuyer: true,
      productName: 'Velvet Nectar Organic Serum',
    },
    {
      id: 'rev-4',
      author: 'Marcus H.',
      location: 'New York, NY',
      rating: 5,
      date: 'May 2026',
      title: 'Exceptional discretion and white glove service',
      comment: 'The bank descriptor came as AW-RETAIL LOGISTICS with zero adult branding. The 24K Obsidian edition is a work of art on my nightstand.',
      verifiedBuyer: true,
      productName: 'Obsidian Sculpt 24K Edition',
    },
  ];

  const activeReviewsList = reviews && reviews.length > 0 ? reviews : DEFAULT_REVIEWS;

  const filtered = activeReviewsList.filter((r) => {
    if (filter === 'couples') return r.productName.includes('Duo') || r.productName.includes('Set');
    if (filter === 'solo') return r.productName.includes('Arc') || r.productName.includes('Sculpt');
    if (filter === 'shipping') return r.comment.toLowerCase().includes('stealth') || r.comment.toLowerCase().includes('discreet');
    return true;
  });

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % filtered.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const current = filtered[currentIndex] || activeReviewsList[0];

  return (
    <section className="py-24 bg-[#0B0B0D] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> Verified Customer Experiences
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Loved by Discerning <span className="font-serif italic font-normal text-amber-200">Wellness Lovers</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'couples', label: 'Couples Intimacy' },
            { id: 'solo', label: 'Solo Wellness' },
            { id: 'shipping', label: 'Discreet Packaging' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setFilter(item.id as any);
                setCurrentIndex(0);
              }}
              className={`py-2 px-4 rounded-full text-xs font-medium transition-all ${
                filter === item.id
                  ? 'bg-amber-400 text-black font-bold shadow-lg'
                  : 'bg-white/[0.03] border border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto relative bg-[#121218]/90 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden">
          <Quote className="absolute top-6 right-8 w-20 h-20 text-white/[0.03] pointer-events-none" />

          <div className="flex items-center gap-1 mb-4 text-amber-300">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-300" />
            ))}
            <span className="ml-2 text-xs text-neutral-400 font-medium">5.0 Star Rating</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight mb-4">
            "{current.title}"
          </h3>

          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed italic mb-8">
            "{current.comment}"
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t border-white/10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <span>{current.author}</span>
                {current.verifiedBuyer && (
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <ShieldCheck className="w-3 h-3" /> Verified Buyer
                  </span>
                )}
              </div>
              <div className="text-xs text-neutral-400 mt-0.5">
                {current.location} • Purchased <strong className="text-amber-300 font-normal">{current.productName}</strong>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevReview}
                className="p-3 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextReview}
                className="p-3 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
