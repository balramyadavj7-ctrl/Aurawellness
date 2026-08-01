import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, Droplets, BatteryCharging, Zap, ShieldAlert, Sparkles } from 'lucide-react';

export const ProductBenefits: React.FC = () => {
  const [dbLevel, setDbLevel] = useState<number>(30);
  const [depth, setDepth] = useState<number>(1.0);

  return (
    <section id="benefits" className="py-24 bg-[#0B0B0D] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-300 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Engineering Excellence
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Precision Acoustics & <span className="font-serif italic font-normal text-amber-200">Material Science</span>
          </h2>
          <p className="text-sm text-neutral-400 mt-3 font-light leading-relaxed">
            Test our WhisperQuiet™ sound dampening acoustics and IPX7 submersion ratings interactively.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Widget 1: WhisperQuiet Noise Scale */}
          <div className="p-8 rounded-3xl bg-[#121218] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-300">
                  <Volume2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-light text-white">WhisperQuiet™ Acoustic Test</h3>
                  <p className="text-xs text-neutral-400">Decibel level comparison</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 text-xs font-bold border border-amber-400/20">
                {dbLevel} dB
              </span>
            </div>

            <div className="space-y-4">
              <label className="text-xs text-neutral-400 block font-medium">
                Adjust simulated vibration sound level:
              </label>
              <input
                type="range"
                min="20"
                max="75"
                value={dbLevel}
                onChange={(e) => setDbLevel(Number(e.target.value))}
                className="w-full accent-amber-400 bg-neutral-800 rounded-lg h-2 cursor-pointer"
              />

              {/* Benchmark Markers */}
              <div className="grid grid-cols-3 gap-2 text-[11px] pt-2">
                <div className={`p-2.5 rounded-xl border transition-all ${dbLevel <= 35 ? 'bg-amber-400/10 border-amber-400 text-amber-200' : 'bg-white/[0.02] border-white/5 text-neutral-500'}`}>
                  <span className="font-bold block">28-35 dB</span>
                  AURA WhisperQuiet™ (Whisper)
                </div>
                <div className={`p-2.5 rounded-xl border transition-all ${dbLevel > 35 && dbLevel <= 55 ? 'bg-purple-500/10 border-purple-400 text-purple-200' : 'bg-white/[0.02] border-white/5 text-neutral-500'}`}>
                  <span className="font-bold block">45-55 dB</span>
                  Average Household Fan
                </div>
                <div className={`p-2.5 rounded-xl border transition-all ${dbLevel > 55 ? 'bg-rose-500/10 border-rose-400 text-rose-200' : 'bg-white/[0.02] border-white/5 text-neutral-500'}`}>
                  <span className="font-bold block">60-75 dB</span>
                  Cheap Buzzing Massagers
                </div>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed font-light pt-2 border-t border-white/5">
              AURA massagers utilize low-frequency acoustic vibration chambers that dampen motor noise to whisper levels without reducing deep pulse intensity.
            </p>
          </div>

          {/* Interactive Widget 2: Waterproof Submersion Test */}
          <div className="p-8 rounded-3xl bg-[#121218] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300">
                  <Droplets className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-light text-white">IPX7 Submersion Simulator</h3>
                  <p className="text-xs text-neutral-400">Bath & shower compatibility</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 text-xs font-bold border border-cyan-400/20">
                {depth.toFixed(1)} Meters Depth
              </span>
            </div>

            <div className="space-y-4">
              <label className="text-xs text-neutral-400 block font-medium">
                Simulate water depth submersion:
              </label>
              <input
                type="range"
                min="0.1"
                max="2.0"
                step="0.1"
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-neutral-800 rounded-lg h-2 cursor-pointer"
              />

              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <span className="font-bold text-white block">
                    {depth <= 1.0 ? '100% Submersible Safe (IPX7 Certified)' : 'Exceeds Standard Testing Range'}
                  </span>
                  <span className="text-neutral-400">
                    {depth <= 1.0 ? 'Perfect for bath relaxation and effortless water cleanup.' : 'AURA seals withstand deep pressure up to 1 meter for 30 minutes.'}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-cyan-400 text-black flex items-center justify-center font-bold">
                  ✓
                </div>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed font-light pt-2 border-t border-white/5">
              Sonic-welded magnetic charging ports mean zero exposed plug openings, ensuring 100% water isolation and rust-free durability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
