import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Send, Bot, User, Clock, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { ARTICLES } from '../data/faq';
import { ChatMessage, Product } from '../types';
import { PRODUCTS } from '../data/products';

interface WellnessGuideProps {
  onQuickView: (product: Product) => void;
}

export const WellnessGuide: React.FC<WellnessGuideProps> = ({ onQuickView }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Welcome to the AURA Wellness Concierge. I am your confidential AI Intimacy Advisor. How may I assist you with product selection, couples ergonomics, or body-safe materials today?',
      timestamp: 'Just now',
      suggestedProducts: ['aura-arc-luxury', 'aura-duo-couples'],
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, history: messages }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "I am glad to help guide your wellness journey with complete privacy.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProducts: data.suggestedProducts || ['aura-arc-luxury', 'aura-botanical-elixir'],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: "AURA personal wellness products are designed with platinum-cured medical silicone and WhisperQuiet acoustics. May I suggest reviewing our Arc Reserve or Symphony Duo?",
          timestamp: 'Just now',
          suggestedProducts: ['aura-arc-luxury', 'aura-duo-couples'],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

  return (
    <section id="wellness-guide" className="py-24 bg-[#08080A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Educational Sanctuary
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Wellness Guide & <span className="font-serif italic font-normal text-amber-200">AI Concierge</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-3 font-light leading-relaxed">
            Read expert articles or consult our confidential AI Intimacy Advisor for personalized product recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: AI Advisor Chat Console */}
          <div className="lg:col-span-6 bg-[#121218]/90 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-amber-400 p-[1px]">
                  <div className="w-full h-full bg-[#121218] rounded-2xl flex items-center justify-center text-amber-300">
                    <Bot className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">AURA AI Intimacy Advisor</h3>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    100% Private & Anonymous
                  </span>
                </div>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] text-neutral-400 border border-white/5">
                Gemini AI Powered
              </span>
            </div>

            {/* Messages Scroll Area */}
            <div className="h-[340px] overflow-y-auto space-y-4 pr-2 text-xs font-light custom-scrollbar">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] space-y-2`}>
                    <div
                      className={`p-4 rounded-2xl leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-amber-400 text-black font-medium rounded-tr-none'
                          : 'bg-white/[0.04] text-neutral-200 border border-white/10 rounded-tl-none'
                      }`}
                    >
                      {m.text}
                    </div>

                    {/* Suggested Product Cards inside chat */}
                    {m.suggestedProducts && m.suggestedProducts.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {m.suggestedProducts.map((pId) => {
                          const p = getProduct(pId);
                          if (!p) return null;
                          return (
                            <button
                              key={p.id}
                              onClick={() => onQuickView(p)}
                              className="p-2 rounded-xl bg-black/60 border border-white/10 hover:border-amber-400 text-left transition-all flex items-center gap-2 group"
                            >
                              <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg" referrerPolicy="no-referrer" />
                              <div>
                                <span className="text-[10px] text-white font-medium block truncate">{p.name}</span>
                                <span className="text-[10px] text-amber-300 font-bold">${p.price}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {m.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-1">
                      You
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 text-neutral-400 text-xs italic items-center">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  Advisor is analyzing recommendations...
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-white/10">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask e.g. 'What is the quietest device for couples?'"
                className="flex-1 bg-white/[0.04] border border-white/10 rounded-2xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-all flex items-center gap-1 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Editorial Wellness Articles */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-light text-white tracking-tight flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" /> Featured Intimacy Articles
            </h3>

            <div className="space-y-6">
              {ARTICLES.map((art) => (
                <div
                  key={art.id}
                  className="p-6 rounded-3xl bg-[#121218]/60 border border-white/10 hover:border-amber-400/30 transition-all duration-300 space-y-3 group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span className="text-amber-400 font-medium uppercase text-[10px] tracking-wider">
                      {art.category}
                    </span>
                    <span>{art.readTime}</span>
                  </div>

                  <h4 className="text-lg font-light text-white group-hover:text-amber-200 transition-colors">
                    {art.title}
                  </h4>

                  <p className="text-xs text-neutral-400 font-light leading-relaxed line-clamp-2">
                    {art.excerpt}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs text-neutral-500">
                    <span>By {art.author}</span>
                    <span className="text-amber-300 font-medium flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
