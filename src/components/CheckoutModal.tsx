import React, { useState } from "react";
import { Product, CheckoutForm } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, AlertCircle, ShoppingBag, DollarSign } from "lucide-react";

interface CheckoutModalProps {
  product: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CheckoutModal({ product, onClose, onSuccess }: CheckoutModalProps) {
  if (!product) return null;

  const [formData, setFormData] = useState<CheckoutForm>({
    name: "",
    quantity: 1,
    phone: "",
    address: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "অনুগ্রহ করে আপনার নাম লিখুন (Name is required)";
    }

    if (formData.quantity < 1) {
      newErrors.quantity = "পরিমাণ কমপক্ষে ১ হতে হবে (Minimum quantity is 1)";
    }

    // Standard Bangladeshi Mobile Number Validation (usually 11 digits starting with 01)
    const phoneClean = formData.phone.trim();
    if (!phoneClean) {
      newErrors.phone = "অনুগ্রহ করে মোবাইল নাম্বার লিখুন (Phone number is required)";
    } else if (!/^01[3-9]\d{8}$/.test(phoneClean)) {
      newErrors.phone = "সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন (e.g., 01711XXXXXX)";
    }

    if (!formData.address.trim()) {
      newErrors.address = "অনুগ্রহ করে ডেলিভারি ঠিকানা লিখুন (Delivery address is required)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Computed total price
    const totalPrice = product.price * formData.quantity;

    // Formatting order details for WhatsApp
    const whatsappNumber = "+8801711281880";
    const formattedMessage = `🛍️ *নতুন অর্ডার - MR Shop BD* 🛍️
-----------------------------------------
👤 *ক্রেতার নাম:* ${formData.name.trim()}
📞 *মোবাইল নাম্বার:* ${formData.phone.trim()}
📦 *পণ্য:* ${product.title}
🔢 *পরিমাণ:* ${formData.quantity} পিস
💰 *মোট মূল্য:* ৳${totalPrice.toLocaleString("en-US")}
💳 *পেমেন্ট পদ্ধতি:* ক্যাশ অন ডেলিভারি (COD)
📍 *ডেলিভারি ঠিকানা:* ${formData.address.trim()}
-----------------------------------------
_MR Shop BD ওয়েবসাইট থেকে প্রেরিত_`;

    // Encode the message for URL
    const encodedText = encodeURIComponent(formattedMessage);
    
    // WhatsApp URL (wa.me handles redirection to app or web perfectly)
    const whatsappUrl = `https://wa.me/8801711281880?text=${encodedText}`;

    // Redirect the user
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Call success and close
    onSuccess();
    onClose();
  };

  const totalPrice = product.price * formData.quantity;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative bg-[#1E293B] border border-brand-accent/30 w-full max-w-lg rounded-sm overflow-hidden shadow-2xl z-10 p-6 sm:p-8"
          id="checkout-form-modal"
        >
          {/* Close Header button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-sm hover:bg-gray-800 text-gray-400 hover:text-white transition-all cursor-pointer"
            id="close-checkout-btn"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Title */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 bg-brand-accent/10 text-brand-accent rounded-sm flex items-center justify-center">
              <ShoppingBag className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">অর্ডার বিবরণী (Checkout)</h3>
              <p className="text-[10px] font-mono text-brand-accent uppercase tracking-wider">Fill details to order via WhatsApp</p>
            </div>
          </div>

          {/* Product Summary mini-card */}
          <div className="bg-[#0A0C10] border border-white/5 rounded-sm p-3.5 mb-6 flex gap-3.5 items-center">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-sm object-cover shrink-0 border border-white/5"
            />
            <div className="min-w-0">
              <p className="text-[10px] text-brand-accent font-bold uppercase tracking-widest font-mono">You're ordering:</p>
              <h4 className="text-xs font-bold text-white truncate">{product.title}</h4>
              <p className="text-sm font-bold text-gray-300 font-mono">৳{product.price.toLocaleString("en-US")} <span className="text-[10px] text-gray-500 font-normal">/ piece</span></p>
            </div>
          </div>

          {/* Main Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name input */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                আপনার নাম (Name) <span className="text-brand-accent">*</span>
              </label>
              <input
                type="text"
                placeholder="যেমন: মোঃ সাকিব হাসান"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: undefined });
                }}
                className={`w-full bg-[#0A0C10] border ${
                  errors.name ? "border-red-500 focus:ring-red-500/10" : "border-white/10 focus:border-brand-accent focus:ring-0"
                } text-white rounded-sm py-2.5 px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-gray-700`}
                id="customer-name-input"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1.5">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* Quantity select */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                পরিমাণ (Quantity / কয় পিস) <span className="text-brand-accent">*</span>
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const nextQty = Math.max(1, formData.quantity - 1);
                    setFormData({ ...formData, quantity: nextQty });
                  }}
                  className="w-10 h-10 rounded-sm bg-[#0A0C10] border border-white/10 flex items-center justify-center font-bold text-gray-300 hover:bg-gray-800 transition-colors cursor-pointer text-sm"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setFormData({ ...formData, quantity: Math.max(1, val) });
                    if (errors.quantity) setErrors({ ...errors, quantity: undefined });
                  }}
                  className="w-16 bg-[#0A0C10] border border-white/10 text-center text-white rounded-sm py-2 font-bold text-xs sm:text-sm outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, quantity: formData.quantity + 1 });
                  }}
                  className="w-10 h-10 rounded-sm bg-[#0A0C10] border border-white/10 flex items-center justify-center font-bold text-gray-300 hover:bg-gray-800 transition-colors cursor-pointer text-sm"
                >
                  +
                </button>
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                মোবাইল নাম্বার (Mobile Number) <span className="text-brand-accent">*</span>
              </label>
              <input
                type="tel"
                placeholder="যেমন: 01711281880"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: undefined });
                }}
                className={`w-full bg-[#0A0C10] border ${
                  errors.phone ? "border-red-500 focus:ring-red-500/10" : "border-white/10 focus:border-brand-accent focus:ring-0"
                } text-white rounded-sm py-2.5 px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-gray-700 font-mono`}
                id="customer-phone-input"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1.5">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            {/* Delivery Address */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                ডেলিভারি ঠিকানা (Full Delivery Address) <span className="text-brand-accent">*</span>
              </label>
              <textarea
                placeholder="যেমন: বাসা নং, রোড নং, থানা, জেলা"
                rows={3}
                value={formData.address}
                onChange={(e) => {
                  setFormData({ ...formData, address: e.target.value });
                  if (errors.address) setErrors({ ...errors, address: undefined });
                }}
                className={`w-full bg-[#0A0C10] border ${
                  errors.address ? "border-red-500 focus:ring-red-500/10" : "border-white/10 focus:border-brand-accent focus:ring-0"
                } text-white rounded-sm py-2.5 px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-gray-700 resize-none`}
                id="customer-address-input"
              />
              {errors.address && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1.5">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>

            {/* Payment Method Badge */}
            <div className="p-3.5 rounded-sm bg-[#0A0C10] border border-brand-accent/20 flex items-center justify-between gap-3 text-xs">
              <span className="text-gray-400 font-bold uppercase tracking-wider font-mono text-[10px]">পেমেন্ট পদ্ধতি (Payment):</span>
              <div className="flex items-center gap-1.5 text-brand-accent font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                <span>ক্যাশ অন ডেলিভারি (Cash on Delivery)</span>
              </div>
            </div>

            {/* Total price computed preview */}
            <div className="flex items-center justify-between p-4 rounded-sm bg-[#0A0C10] border border-white/5 font-mono">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">সর্বমোট মূল্য (Total Amount):</span>
              <span className="text-lg font-bold text-brand-accent">৳{totalPrice.toLocaleString("en-US")}</span>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-brand-accent hover:bg-brand-accent-hover text-black font-bold py-3.5 rounded-sm text-xs sm:text-sm uppercase tracking-widest transition-all duration-200 mt-6 cursor-pointer flex items-center justify-center gap-2"
              id="submit-order-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>সাবমিট (Confirm via WhatsApp)</span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
