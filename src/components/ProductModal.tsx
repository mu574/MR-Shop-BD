import React from "react";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, ShieldCheck, Truck, Wallet } from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onConfirmOrder: (product: Product) => void;
}

export default function ProductModal({ product, onClose, onConfirmOrder }: ProductModalProps) {
  if (!product) return null;

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative bg-[#1E293B] border border-white/10 w-full max-w-4xl rounded-sm overflow-hidden shadow-2xl z-10 my-8 flex flex-col md:flex-row"
          id="product-detail-modal"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-sm bg-brand-dark/90 hover:bg-brand-accent hover:text-black text-white border border-white/5 transition-all cursor-pointer"
            id="close-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Side: Product Image & Badges */}
          <div className="w-full md:w-1/2 relative bg-[#0A0C10] flex items-center justify-center aspect-square md:aspect-auto md:min-h-[450px]">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {discountPercent && (
              <span className="absolute top-4 left-4 z-10 px-2.5 py-1 text-[10px] font-mono font-bold text-white bg-red-600 rounded-sm tracking-wider">
                {discountPercent}% OFF (ছাড়)
              </span>
            )}
          </div>

          {/* Right Side: Details & Actions */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between max-h-[90vh] md:max-h-none overflow-y-auto">
            <div>
              {/* Category & Badge */}
              <span className="text-[10px] font-bold text-brand-accent tracking-[0.25em] uppercase font-mono mb-2 block">
                {product.category}
              </span>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-3">
                {product.title}
              </h2>

              {/* Rating & reviews */}
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating || 0)
                            ? "fill-current text-yellow-500"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-300">
                    {product.rating} ({product.reviewsCount || 0}টি রিভিউ)
                  </span>
                </div>
              )}

              {/* Divider */}
              <hr className="border-white/10 my-4" />

              {/* Price & original price */}
              <div className="flex items-baseline gap-3 mb-4 font-mono">
                <span className="text-2xl sm:text-3xl font-extrabold text-brand-accent">
                  ৳{product.price.toLocaleString("en-US")}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-500 line-through ml-2">
                    ৳{product.originalPrice.toLocaleString("en-US")}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Key Features Bullet points */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2.5 font-mono">
                    মূল বৈশিষ্ট্যসমূহ (Highlights):
                  </h4>
                  <ul className="space-y-1.5">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-brand-accent shrink-0 font-bold">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Trust/Shipping badges */}
              <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/10 mb-6 text-center text-[10px] text-gray-400 uppercase font-mono tracking-wider">
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-brand-accent" />
                  <span>সারাদেশে ডেলিভারি</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-brand-accent" />
                  <span>১০০% জেনুইন</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Wallet className="w-4 h-4 text-brand-accent" />
                  <span>ক্যাশ অন ডেলিভারি</span>
                </div>
              </div>
            </div>

            {/* Bottom Confirm Order CTA */}
            <div className="pt-2">
              <button
                onClick={() => onConfirmOrder(product)}
                className="w-full py-4 px-6 rounded-sm bg-brand-accent hover:bg-brand-accent-hover text-black text-sm sm:text-base font-bold uppercase tracking-widest transition-all duration-300 transform active:scale-[0.98] cursor-pointer shadow-lg"
                id="confirm-order-modal-btn"
              >
                <span>অর্ডার নিশ্চিত করুন (Confirm Order)</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
