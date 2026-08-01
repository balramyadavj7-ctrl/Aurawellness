import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, ShieldCheck, Lock, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/faq';

export const FAQSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'shipping' | 'privacy' | 'care' | 'warranty'>('all');
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter((item) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="faq" className="py-24 bg-[#0B0B0D] relative border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" /> Transparency & Privacy
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Frequently Asked <span className="font-serif italic font-normal text-amber-200">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-3 font-light">
            Everything you need to know about discreet packaging, neutral bank billing, and our 2-year warranty.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search e.g. 'packaging', 'billing', 'cleaning'..."
            className="w-full bg-[#121218] border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'shipping', label: 'Discreet Shipping' },
            { id: 'privacy', label: 'Privacy & Billing' },
            { id: 'warranty', label: 'Warranty & Returns' },
            { id: 'care', label: 'Product Care' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-4 rounded-full text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-400 text-black font-bold shadow-lg'
                  : 'bg-white/[0.03] border border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#121218]/80 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between text-sm sm:text-base font-light text-white hover:text-amber-200 transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed border-t border-white/5 pt-4"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
