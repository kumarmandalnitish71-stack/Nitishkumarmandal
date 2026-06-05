/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import ShopSection from './components/ShopSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import OffersSection from './components/OffersSection';
import ContactSection from './components/ContactSection';
import FAQSection from './components/FAQSection';
import CustomerReviews from './components/CustomerReviews';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/storeData';
import { Sparkles, ShoppingBag, Eye, Heart, ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedQuickProduct, setSelectedQuickProduct] = useState<Product | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');

  // Add Item to cart state
  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prevItems) => {
      const existingIdx = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const newItems = [...prevItems];
        newItems[existingIdx].quantity += 1;
        return newItems;
      } else {
        return [...prevItems, { product, selectedSize: size, quantity: 1 }];
      }
    });

    // Automatically open cart draw layer for dynamic feedback
    setIsCartOpen(true);
  };

  // Remove individual Item
  const handleRemoveItem = (id: string, size: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((i) => !(i.product.id === id && i.selectedSize === size))
    );
  };

  // Plus and Minus Quantity controls
  const handleUpdateQuantity = (id: string, size: string, change: number) => {
    setCartItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.product.id === id && item.selectedSize === size) {
            const nextQuantity = item.quantity + change;
            return { ...item, quantity: nextQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Clear total cart items
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Navigate to shop focusing on specific filters
  const handleExploreCategory = (categoryName: 'Women' | 'Men' | 'Kids' | 'Kurtis' | 'Traditional' | 'Accessories') => {
    setSelectedCategoryFilter(categoryName);
    setActiveTab('shop');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleActiveTabWithReset = (tab: string) => {
    setActiveTab(tab);
    setSelectedCategoryFilter('All');
  };

  // Subtotal count for shopping bag badge
  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  // Latest trending products (for Home feed highlights)
  const homeTrendingProducts = PRODUCTS.filter(p => p.isTrending).slice(0, 4);

  // Latest products (for New arrivals highlight or general shop sections)
  const newArrivalsProducts = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans select-none antialiased">
      
      {/* Top Header Component Routing */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleActiveTabWithReset}
        cartCount={totalCartCount}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Screen Views Switcher */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {/* 1. HOME SCREEN */}
            {activeTab === 'home' && (
              <div>
                {/* Hero Banner Component */}
                <Hero 
                  onShopNow={() => handleActiveTabWithReset('shop')} 
                  onOffersView={() => handleActiveTabWithReset('offers')} 
                />

                {/* Featured Collections Category Grid */}
                <FeaturedCollections onSelectCategory={handleExploreCategory} />

                {/* Special Section: Trending Items Grid */}
                <section className="bg-white border-y border-neutral-100 py-16">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-10 gap-3">
                      <div>
                        <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
                          Sought After Pieces
                        </span>
                        <h3 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                          Best Selling Couture
                        </h3>
                      </div>
                      <button
                        onClick={() => handleActiveTabWithReset('shop')}
                        className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-700 hover:text-amber-800 transition"
                      >
                        Explore Complete Catalog
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      {homeTrendingProducts.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedQuickProduct(p)}
                          className="group cursor-pointer bg-neutral-50 border border-neutral-100/70 rounded-2xl overflow-hidden hover:shadow-lg transition"
                        >
                          <div className="relative h-72 w-full overflow-hidden bg-neutral-100">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-103"
                            />
                            <div className="absolute top-3 left-3 rounded-full bg-amber-500 px-2.5 py-1 text-[9px] font-bold font-mono text-white flex items-center gap-1 shadow">
                              <Sparkles className="h-3 w-3" /> TRENDING
                            </div>
                          </div>
                          <div className="p-4 bg-white border-t border-neutral-50">
                            <span className="text-[10px] font-mono tracking-wider text-amber-700 uppercase font-bold">
                              {p.category}
                            </span>
                            <h4 className="mt-1 text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-amber-700 transition truncate">
                              {p.name}
                            </h4>
                            <div className="mt-3 flex items-baseline justify-between">
                              <span className="text-sm font-bold text-neutral-950 font-mono">
                                ₹{p.price.toLocaleString('en-IN')}
                              </span>
                              <span className="text-[10px] font-mono text-neutral-500 hover:underline">
                                Quick View
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Inline banner: Special Festival Offers copiers */}
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
                  <div className="relative overflow-hidden rounded-3xl bg-amber-755 bg-gradient-to-br from-amber-600 to-amber-850 p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="absolute right-0 top-0 h-48 w-48 bg-white/5 rounded-full blur-2xl" />
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-bold font-mono tracking-wider uppercase text-amber-200">
                        Limited Festival Sales
                      </span>
                      <h3 className="mt-4 text-2xl font-black text-white sm:text-4xl">
                        Extra Flat 15% Savings Storewide!
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-neutral-200 max-w-lg leading-relaxed">
                        Copy promo code <strong className="font-mono text-white bg-white/15 px-1.5 py-0.5 rounded">FESTIVE15</strong> and paste inside checkout drawer for boutique savings. Free shipping included!
                      </p>
                    </div>

                    <button
                      onClick={() => handleActiveTabWithReset('offers')}
                      className="rounded-full bg-white hover:bg-neutral-100 text-neutral-950 text-xs font-bold px-6 py-3.5 transition shadow"
                    >
                      Browse Savings Coupon Cards
                    </button>
                  </div>
                </section>

                {/* Customer Reviews feeds */}
                <CustomerReviews />
              </div>
            )}

            {/* 2. BOUTIQUE SHOP CATALOG SCREEN */}
            {activeTab === 'shop' && (
              <ShopSection
                initialCategory={selectedCategoryFilter}
                onQuickView={setSelectedQuickProduct}
                onAddToCart={handleAddToCart}
              />
            )}

            {/* 3. NEW ARRIVALS SCREEN */}
            {activeTab === 'new-arrivals' && (
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                <div className="text-center mb-12">
                  <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
                    FRESH OFF THE WEAVES
                  </span>
                  <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-905 sm:text-4xl">
                    New Arrivals
                  </h2>
                  <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
                    Discover recent design samples added to our boutique catalogs. Intricate color combinations, lightweight breathable materials. Let loom begin!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {newArrivalsProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedQuickProduct(p)}
                      className="group cursor-pointer bg-white border border-neutral-150 rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div className="relative h-72 w-full overflow-hidden bg-neutral-100">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-103"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-emerald-600 px-2.5 py-1 text-[9px] font-bold font-mono text-white shadow">
                          NEW COLLECTION
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono tracking-wider text-amber-700 uppercase font-bold">
                            {p.category}
                          </span>
                          <h4 className="mt-1 text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-amber-700 transition truncate">
                            {p.name}
                          </h4>
                        </div>
                        <div className="mt-4 pt-3 border-t border-neutral-100 border-dashed flex items-baseline justify-between">
                          <span className="text-sm font-bold text-neutral-950 font-mono">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-amber-700 hover:underline">Add to Bag</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive conversion path */}
                <div className="mt-16 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
                  <div className="absolute left-0 bottom-0 h-32 w-32 rounded-full bg-amber-500/5 blur-2xl" />
                  <h3 className="text-xl font-bold text-white sm:text-2xl">Want Custom Sizing & Details?</h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-300 max-w-lg mx-auto">
                    We adapt traditional cuts directly to client measurements. Write parameters directly to our support desk.
                  </p>
                  <button
                    onClick={() => handleActiveTabWithReset('contact')}
                    className="mt-6 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-6 py-3 text-xs transition"
                  >
                    Ping Customized Sizing
                  </button>
                </div>
              </div>
            )}

            {/* 4. GALLERY LOOKBOOK SCREEN */}
            {activeTab === 'gallery' && (
              <GallerySection />
            )}

            {/* 5. OFFERS & DISCOUNTS SCREEN */}
            {activeTab === 'offers' && (
              <OffersSection onExploreProducts={() => handleActiveTabWithReset('shop')} />
            )}

            {/* 6. ABOUT US COUTURE STORY SCREEN */}
            {activeTab === 'about' && (
              <AboutSection />
            )}

            {/* 7. FAQ ACCORDION SCREEN */}
            {activeTab === 'faq' && (
              <FAQSection />
            )}

            {/* 8. CONTACT US LOCATION BOX */}
            {activeTab === 'contact' && (
              <ContactSection />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Footer Maps Navigation */}
      <Footer setActiveTab={handleActiveTabWithReset} />

      {/* Slide-over Shopping Cart Draw Module */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Popup Quick View Product Overlay */}
      <QuickViewModal
        product={selectedQuickProduct}
        onClose={() => setSelectedQuickProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
