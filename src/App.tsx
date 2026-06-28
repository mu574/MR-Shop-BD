import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SAMPLE_PRODUCTS, 
  CATEGORIES 
} from "./data";
import { Product } from "./types";
import WelcomeHero from "./components/WelcomeHero";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CheckoutModal from "./components/CheckoutModal";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { Sparkles, ShoppingBag, Layers, Filter, CheckCircle, SearchCode } from "lucide-react";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Modal states
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);
  const [selectedCheckoutProduct, setSelectedCheckoutProduct] = useState<Product | null>(null);
  
  // Custom interactive stats
  const [ordersCompleted, setOrdersCompleted] = useState(0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const shopSectionRef = useRef<HTMLDivElement>(null);

  // Smooth scroll helper
  const scrollToShop = () => {
    shopSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Filter products dynamically
  const filteredProducts = SAMPLE_PRODUCTS.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleConfirmOrder = (product: Product) => {
    setSelectedDetailProduct(null); // Close preview modal
    setSelectedCheckoutProduct(product); // Open checkout form modal
  };

  const handleOrderSuccess = () => {
    setOrdersCompleted((prev) => prev + 1);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] text-gray-100 font-sans selection:bg-brand-accent selection:text-brand-dark overflow-x-hidden">
      
      {/* 1. Welcome / Landing Hero Section */}
      <WelcomeHero onStartNow={scrollToShop} />

      {/* Main shop platform container */}
      <div ref={shopSectionRef} className="relative z-10">
        
        {/* 2. Sticky Header with Search */}
        <Header 
          searchQuery={searchQuery} 
          onSearchChange={setSearchQuery} 
          cartCount={ordersCompleted} 
        />

        {/* Dynamic Catalog Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          
          {/* Shop Intro Banner / Offers */}
          <div className="relative overflow-hidden bg-[#1E293B] border border-white/5 rounded-sm p-6 sm:p-8 mb-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-none blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/5 rounded-none blur-[80px] pointer-events-none" />
            
            <div className="z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-brand-accent/10 border border-brand-accent/20 text-[10px] font-mono font-bold tracking-widest text-brand-accent uppercase mb-3">
                <Sparkles className="w-3 h-3" />
                সীমিত সময়ের অফার (Limited Deals)
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight mb-2">
                যেকোনো অর্ডারে সারাদেশে ফাস্ট ডেলিভারি!
              </h2>
              <p className="text-sm text-gray-400 max-w-xl">
                কোনো অগ্রিম পেমেন্ট ছাড়া অর্ডার নিশ্চিত করুন এবং পণ্য হাতে পেয়ে মূল্য পরিশোধ (Cash on Delivery) করুন।
              </p>
            </div>
            
            <div className="flex gap-4 shrink-0 font-mono text-center z-10">
              <div className="bg-[#0A0C10] border border-white/5 px-4 py-2.5 rounded-sm shadow-md min-w-[75px]">
                <p className="text-lg font-bold text-white">২৪</p>
                <p className="text-[9px] text-gray-500 uppercase tracking-wider font-mono">ঘন্টা সাপোর্ট</p>
              </div>
              <div className="bg-[#0A0C10] border border-white/5 px-4 py-2.5 rounded-sm shadow-md min-w-[75px]">
                <p className="text-lg font-bold text-brand-accent">১০০%</p>
                <p className="text-[9px] text-gray-500 uppercase tracking-wider font-mono">জেনুইন</p>
              </div>
            </div>
          </div>

          {/* Categories Horizontal Navigation Bar */}
          <div className="mb-10" id="category-filter-bar">
            <div className="flex items-center gap-2 mb-4 text-gray-400">
              <Layers className="w-4 h-4 text-brand-accent" />
              <h3 className="text-xs font-bold font-mono uppercase tracking-widest">ক্যাটাগরি ফিল্টার (Categories)</h3>
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-sm text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    activeCategory === category
                      ? "bg-brand-accent text-black border-brand-accent"
                      : "bg-[#1E293B] border-white/5 text-gray-400 hover:text-white hover:border-white/10"
                  }`}
                >
                  {category === "All" ? "সব পণ্য (All Products)" : category}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filtering Info Label */}
          {(searchQuery || activeCategory !== "All") && (
            <div className="mb-6 flex items-center justify-between flex-wrap gap-2 text-xs text-gray-400 bg-[#1E293B]/40 border border-white/5 rounded-sm px-4 py-2 font-mono">
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-3.5 h-3.5 text-brand-accent" />
                <span>ফলাফল:</span>
                {activeCategory !== "All" && (
                  <span className="px-2 py-0.5 rounded-sm bg-[#1E293B] text-[10px] text-brand-accent font-bold uppercase tracking-wider">{activeCategory}</span>
                )}
                {searchQuery && (
                  <span>সার্চ কুয়েরি: "<span className="text-white italic">{searchQuery}</span>"</span>
                )}
              </div>
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="text-xs text-brand-accent hover:underline cursor-pointer uppercase font-bold tracking-wider"
              >
                রিসেট করুন (Reset)
              </button>
            </div>
          )}

          {/* 3. Product Grid */}
          <div className="relative">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard 
                      product={product} 
                      onBuyNow={(prod) => setSelectedDetailProduct(prod)} 
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              /* No Products Fallback State */
              <div className="text-center py-16 sm:py-24 bg-[#1E293B]/30 border border-dashed border-white/10 rounded-sm p-6">
                <div className="w-14 h-14 bg-[#0A0C10] rounded-sm flex items-center justify-center mx-auto mb-4 border border-white/5 text-gray-600 animate-pulse">
                  <SearchCode className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">কোনো পণ্য পাওয়া যায়নি!</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
                  দুঃখিত, আপনার ফিল্টার বা সার্চ কিওয়ার্ডের সাথে মেলে এমন কোনো পণ্য বর্তমানে তালিকায় পাওয়া যায়নি।
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="px-5 py-2.5 bg-brand-accent text-black rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-brand-accent-hover transition-colors cursor-pointer"
                >
                  সব পণ্য পুনরায় দেখুন
                </button>
              </div>
            )}
          </div>

        </main>

        {/* Footer */}
        <footer className="bg-[#0F172A] border-t border-white/10 mt-20 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-white font-extrabold text-lg mb-4 tracking-tighter uppercase">MR Shop <span className="text-brand-accent">BD</span></h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                  আমরা দিচ্ছি চমৎকার গুণমান সম্পন্ন গ্যাজেট, স্মার্ট ওয়াচ ও প্রিমিয়াম অ্যাক্সেসরিজ। সরাসরি হোয়াটসঅ্যাপে অর্ডার দিয়ে ক্যাশ অন ডেলিভারি সুবিধা উপভোগ করুন।
                </p>
              </div>
              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4 font-mono text-brand-accent">শপিং গাইডলাইন</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>১. পছন্দের পণ্যটি বেছে নিয়ে 'Buy Now' বাটনে ক্লিক করুন।</li>
                  <li>২. পণ্য ও মূল্য যাচাই করে 'অর্ডার নিশ্চিত করুন' চাপুন।</li>
                  <li>৩. ফর্মটি পূরণ করে সাবমিট দিলেই সরাসরি আমাদের হোয়াটসঅ্যাপে অর্ডার চলে যাবে।</li>
                  <li>৪. সারাদেশে ১০০% নিরাপদ <span className="text-brand-accent font-semibold">ক্যাশ অন ডেলিভারি</span> (পণ্য হাতে পেয়ে পেমেন্ট)।</li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4 font-mono text-brand-accent">যোগাযোগ</h3>
                <ul className="space-y-2 text-sm text-gray-400 font-mono">
                  <li>📞 হটলাইন: <span className="text-brand-accent font-semibold">+8801711281880</span></li>
                  <li>📍 ঢাকা, বাংলাদেশ (সমগ্র বাংলাদেশে ক্যাশ অন ডেলিভারি প্রযোজ্য)</li>
                  <li>🕒 সকাল ০৯:০০ - রাত ১০:০০</li>
                </ul>
              </div>
            </div>
            
            <hr className="border-white/10 my-8" />
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-wider">
              <p>&copy; {new Date().getFullYear()} MR Shop BD. All Rights Reserved.</p>
              <p className="flex items-center gap-1">
                <span>Premium Quality Lifestyle</span>
                <span className="text-brand-accent">•</span>
                <span>WhatsApp Checkout Secured</span>
              </p>
            </div>
          </div>
        </footer>

      </div>

      {/* 4. Product Detail Modal */}
      <ProductModal
        product={selectedDetailProduct}
        onClose={() => setSelectedDetailProduct(null)}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* 5. Checkout / Form Modal */}
      <CheckoutModal
        product={selectedCheckoutProduct}
        onClose={() => setSelectedCheckoutProduct(null)}
        onSuccess={handleOrderSuccess}
      />

      {/* 6. Subtle floating WhatsApp support icon in the bottom corner */}
      <FloatingWhatsApp />

      {/* Order Redirection Success Toast Notification */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#1E293B] border-2 border-brand-accent text-white px-5 py-4 rounded-sm shadow-2xl flex items-center gap-3.5 max-w-sm sm:max-w-md w-[90vw]"
          >
            <div className="w-10 h-10 rounded-sm rotate-45 bg-brand-accent/20 text-brand-accent flex items-center justify-center shrink-0">
              <CheckCircle className="-rotate-45 w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">অর্ডার প্রক্রিয়া সফল হয়েছে!</p>
              <p className="text-xs text-gray-400 mt-0.5">
                আপনাকে হোয়াটসঅ্যাপে রিডাইরেক্ট করা হচ্ছে। অনুগ্রহ করে অর্ডারটি নিশ্চিত করতে মেসেজটি সেন্ড করুন।
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
