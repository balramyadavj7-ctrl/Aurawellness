import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, VolumeX, BatteryCharging, Droplets, Lock, RefreshCw, Award } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Medical-Grade Body-Safe Materials',
      desc: '100% hypoallergenic, non-porous platinum-cured silicone free from phthalates, BPA, or heavy metals.',
      accent: 'text-amber-400',
    },
    {
      icon: VolumeX,
      title: 'WhisperQuiet™ Acoustics (< 35dB)',
      desc: 'Ultra-silent micro-motors that produce deep resonant acoustic waves without intrusive buzzing.',
      accent: 'text-purple-400',
    },
    {
      icon: Droplets,
      title: '100% IPX7 Submersible Waterproof',
      desc: 'Seamlessly sealed construction allows effortless use in bath rituals and effortless water cleaning.',
      accent: 'text-cyan-400',
    },
    {
      icon: BatteryCharging,
      title: 'Rapid Magnetic USB-C Charging',
      desc: 'Long-lasting lithium-ion cells providing up to 3 hours of continuous play on a single rapid charge.',
      accent: 'text-emerald-400',
    },
    {
      icon: Lock,
      title: 'US Warehouse & Shiprocket 3-5 Day Delivery',
      desc: 'Dispatched directly from our US Warehouse (1045 Executive Pkwy, Reno, NV) via Shiprocket Express with live tracking.',
      accent: 'text-amber-300',
    },
    {
      icon: RefreshCw,
      title: '2-Year Unlimited Warranty',
      desc: 'White-glove customer care. If your device ever experiences a mechanical defect, we replace it instantly.',
      accent: 'text-indigo-400',
    },
  ];

  return (
    <section className="py-24 bg-[#08080A] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" /> The AURA Standard
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Craftsmanship Without <span className="font-serif italic font-normal text-amber-200">Compromise</span>
          </h2>
          <p className="text-sm text-neutral-400 mt-3 font-light leading-relaxed">
            Every product is engineered in Stockholm and rigorously tested for safety, silence, and sensory perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-8 rounded-3xl bg-[#121218]/60 border border-white/10 hover:border-amber-400/30 transition-all duration-300 group hover:shadow-2xl hover:shadow-purple-900/10"
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 ${item.accent} group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-light text-white mb-2 group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
