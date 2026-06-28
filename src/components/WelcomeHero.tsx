import React from "react";
import { motion } from "motion/react";
import { ShoppingBag, ArrowDown, ArrowRight } from "lucide-react";

interface WelcomeHeroProps {
  onStartNow: () => void;
}

export default function WelcomeHero({ onStartNow }: WelcomeHeroProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#0A0C10] text-white px-4 overflow-hidden border-b border-white/10">
      {/* Background soft geometric glowing light */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/5 rounded-none blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-none blur-[120px] pointer-events-none" />

      {/* Decorative top badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8 flex items-center gap-2.5 px-5 py-2 rounded-sm bg-[#0F172A] border border-white/10 text-xs text-gray-300 font-mono tracking-[0.15em] uppercase shadow-md"
      >
        <span className="w-2.5 h-2.5 bg-brand-accent rounded-sm rotate-45 animate-pulse" />
        Premium Quality Collection
      </motion.div>

      {/* Core welcome text */}
      <div className="text-center max-w-3xl z-10 space-y-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-brand-accent font-mono text-xs sm:text-sm tracking-[0.3em] uppercase"
        >
          PREMIUM GADGETS & SMART LIFESTYLE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
        >
          আপনাকে <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-emerald-400 to-emerald-500">MR Shop BD</span> তে <br />
          স্বাগতম
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-normal"
        >
          সেরা পণ্যের সমাহার এখন আপনার হাতের মুঠোয়। আজই অর্ডার করুন এবং উপভোগ করুন অতি দ্রুত ক্যাশ-অন ডেলিভারি।
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7, type: "spring", stiffness: 100 }}
          className="pt-6 inline-block"
        >
          <button
            onClick={onStartNow}
            className="group relative inline-flex items-center gap-3 px-10 py-4.5 rounded-sm bg-brand-accent text-black font-bold text-sm tracking-widest uppercase overflow-hidden shadow-lg hover:bg-brand-accent-hover transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
            id="start-now-btn"
          >
            <span>Start Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>

      {/* Animated scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1 }}
        onClick={onStartNow}
        className="absolute bottom-8 cursor-pointer flex flex-col items-center gap-1 text-gray-500 hover:text-gray-300 transition-colors"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Explore Shop</span>
        <ArrowDown className="w-4 h-4 animate-bounce mt-1" />
      </motion.div>
    </div>
  );
}
