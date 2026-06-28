import React from "react";
import { Search, X, ShoppingBag } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
}

export default function Header({ searchQuery, onSearchChange, cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0F172A]/90 backdrop-blur-md text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo Left */}
        <div className="flex items-center gap-3.5 shrink-0">
          <div className="w-9 h-9 bg-brand-accent flex items-center justify-center rounded-sm rotate-45 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <span className="-rotate-45 font-bold text-black text-base tracking-tighter">MR</span>
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tighter text-white uppercase">
            MR Shop <span className="text-brand-accent">BD</span>
          </span>
        </div>

        {/* Dynamic Search Bar Middle-Right */}
        <div className="flex-1 max-w-md relative">
          <div className="relative">
            <input
              type="text"
              placeholder="পণ্য খুঁজুন... Search gadgets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-[#1E293B] border border-white/5 hover:border-white/10 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/50 text-white rounded-sm py-2.5 pl-10 pr-9 text-sm outline-none transition-all placeholder:text-gray-500"
              id="search-input"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
              <Search className="w-4 h-4" />
            </div>
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                id="clear-search-btn"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Mini status indicator */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Support Live</span>
            <span className="text-xs text-brand-accent font-mono font-semibold">+880 1711-281880</span>
          </div>
          <div className="relative p-2.5 rounded-sm bg-[#1E293B] border border-white/5 text-brand-accent">
            <ShoppingBag className="w-4.5 h-4.5" />
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-brand-accent text-brand-dark text-[10px] font-bold flex items-center justify-center border-2 border-[#1E293B]">
              {cartCount}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}
