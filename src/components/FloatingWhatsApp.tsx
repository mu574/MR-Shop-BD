import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const playClickSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const audioCtx = new AudioContextClass();
      
      // We create a short organic "click" using an oscillator and an envelope
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.type = "sine";
      // Starts around 1200 Hz and quickly drops to 150 Hz
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.04);
      
      // Extremely quick envelope to sound like a subtle mechanical click
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.002); // rapid rise
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04); // decay
      
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (error) {
      console.warn("Could not play click sound:", error);
    }
  };

  const handleSupportClick = () => {
    playClickSound();
    const phoneNumber = "+8801711281880";
    const message = "আসসালামু আলাইকুম, আমি MR Shop BD সম্পর্কে কিছু জানতে চাই।";
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace("+", "")}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-4 pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="pointer-events-auto bg-[#1E293B] border border-white/10 text-white rounded-sm py-3.5 px-4 shadow-2xl max-w-[240px] flex gap-2.5 relative"
          >
            {/* Close tooltip button */}
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-1.5 -right-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 w-5 h-5 rounded-sm flex items-center justify-center text-[10px] cursor-pointer border border-white/5"
            >
              <X className="w-3 h-3" />
            </button>
            
            {/* Green glowing indicator */}
            <div className="w-2 h-2 rounded-sm rotate-45 bg-[#10B981] animate-pulse mt-1 shrink-0" />
            
            <div>
              <p className="text-xs font-bold text-brand-accent font-mono uppercase tracking-wider">২৪/৭ কাস্টমার সাপোর্ট</p>
              <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                যেকোনো প্রয়োজনে সরাসরি আমাদের হোয়াটসঅ্যাপে মেসেজ দিন।
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button with pulsing ring animation */}
      <motion.button
        onClick={handleSupportClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto relative w-12 h-12 bg-brand-accent text-black flex items-center justify-center shadow-lg hover:bg-brand-accent-hover cursor-pointer group transition-all rounded-sm rotate-45 border border-white/10"
        id="floating-whatsapp-btn"
        aria-label="Contact Support on WhatsApp"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute -inset-1 rounded-sm bg-brand-accent/20 animate-ping pointer-events-none rotate-45" />
        
        {/* Customized SVG WhatsApp Icon */}
        <div className="-rotate-45 flex items-center justify-center">
          <svg 
            className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.011 14.07 1.01 11.72 1.01c-5.442 0-9.866 4.372-9.87 9.802 0 1.63.45 3.22 1.302 4.634L2.13 20.875l5.517-1.446c-.34-.23-.68-.48-1-.72-.11-.08-.18-.1-.28-.05z" />
          </svg>
        </div>
      </motion.button>
    </div>
  );
}
