import React from "react";
import { Product } from "../types";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onBuyNow: (product: Product) => void;
}

export default function ProductCard({ product, onBuyNow }: ProductCardProps) {
  // Calculate discount percentage if originalPrice exists
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div 
      className="group flex flex-col bg-[#1E293B] border border-white/5 p-4 rounded-sm hover:border-brand-accent/50 transition-all duration-300 shadow-md hover:shadow-[0_10px_30px_rgba(16,185,129,0.05)] h-full relative"
      id={`product-card-${product.id}`}
    >
      {/* Discount Badge */}
      {discountPercent && (
        <span className="absolute top-6 left-6 z-10 px-2 py-0.5 text-[10px] font-mono font-bold text-white bg-red-600 rounded-sm tracking-wider">
          -{discountPercent}% OFF
        </span>
      )}

      {/* Stock status badge if needed */}
      {!product.isAvailable && (
        <span className="absolute top-6 right-6 z-10 px-2 py-0.5 text-[10px] font-mono font-bold text-gray-400 bg-black/90 rounded-sm">
          OUT OF STOCK
        </span>
      )}

      {/* Image Container with zoom hover effect */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#0A0C10] rounded-sm mb-4 border border-white/5">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Hover overlay indicator */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
          <button
            onClick={() => onBuyNow(product)}
            className="px-4 py-2 bg-brand-accent text-brand-dark rounded-sm font-bold text-xs uppercase tracking-wider flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            বিস্তারিত দেখুন
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow">
        {/* Category & Rating */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-bold text-brand-accent tracking-[0.2em] uppercase font-mono">
            {product.category}
          </span>
          {product.rating && (
            <div className="flex items-center gap-1 text-yellow-500 font-mono">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-[10px] font-bold text-gray-300">{product.rating}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-gray-100 font-bold text-sm sm:text-base leading-snug line-clamp-2 mb-3 group-hover:text-brand-accent transition-colors">
          {product.title}
        </h3>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Price Tag */}
        <div className="flex items-baseline gap-2 mb-4 font-mono">
          <span className="text-lg sm:text-xl font-bold text-brand-accent">
            ৳{product.price.toLocaleString("en-US")}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through ml-2">
              ৳{product.originalPrice.toLocaleString("en-US")}
            </span>
          )}
        </div>

        {/* Buy Now Button */}
        <button
          onClick={() => onBuyNow(product)}
          disabled={!product.isAvailable}
          className={`w-full py-2.5 px-4 font-bold text-xs uppercase tracking-widest text-center transition-all duration-200 transform rounded-sm border ${
            product.isAvailable
              ? "bg-transparent border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-black cursor-pointer"
              : "bg-transparent border-gray-800 text-gray-600 cursor-not-allowed"
          }`}
          id={`buy-now-btn-${product.id}`}
        >
          <span>Buy Now (কিনুন)</span>
        </button>
      </div>
    </div>
  );
}
