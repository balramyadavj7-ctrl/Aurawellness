import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import heroImg from '../assets/images/aura_hero_luxury_1785330959517.jpg';

export const BrandStory: React.FC = () => {
  return (
    <section id="brand-story" className="py-24 bg-[#08080A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#121216] group">
              <img
                src={heroImg}
                alt="AURA Design Philosophy"
                className="w-full h-[520px] object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent opacity-80" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl"
              >
                <span className="text-[10px] tracking-widest text-amber-300 uppercase font-semibold block mb-1">
                  Our Philosophy
                </span>
                <p className="text-xs text-neutral-200 italic font-serif leading-relaxed">
                  "Intimacy is a fundamental human wellness dimension. It deserves the same design rigor, material purity, and architectural elegance as luxury timepieces or fine art."
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest"
            >
              <Sparkles className="w-3.5 h-3.5" /> The AURA Manifesto
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight"
            >
              Stripping Away Taboo.{' '}
              <span className="font-serif italic font-normal text-amber-200 block sm:inline">
                Honoring Body Autonomy.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 text-sm text-neutral-300 font-light leading-relaxed"
            >
              <p>
                AURA was founded in Stockholm with a singular vision: to dismantle outdated stigmas surrounding personal intimacy by crafting wellness devices that look and feel like museum-quality sculpture.
              </p>
              <p>
                We reject plastic buzzers and garish packaging. Instead, we work alongside Scandinavian industrial designers, medical gynecologists, and acoustical engineers to create products crafted from 100% medical-grade silicone and 24K gold accents.
              </p>
              <p>
                Whether you are exploring personal harmony or deepening a connection with a partner, AURA provides an elevated, discreet sanctuary of body-safe luxury.
              </p>
            </motion.div>

            {/* Staggered Stats Footer */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.5 },
                },
              }}
              className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                <span className="text-2xl font-light text-amber-300 block">100%</span>
                <span className="text-neutral-400">Medical-Grade Silicone</span>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                <span className="text-2xl font-light text-purple-300 block">&lt;32dB</span>
                <span className="text-neutral-400">WhisperQuiet Acoustics</span>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                <span className="text-2xl font-light text-emerald-300 block">2-Year</span>
                <span className="text-neutral-400">Unlimited Warranty</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
