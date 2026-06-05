/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid, List, Eye, ShoppingCart, ShoppingBag, Star, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { PRODUCTS } from '../data/storeData';

interface ShopSectionProps {
  initialCategory?: string | null;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ShopSection({ initialCategory, onQuickView, onAddToCart }: ShopSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState<number>(16000);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);

  // Sync category if initialCategory changes externally
  React.useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const categories = ['All', 'Kurtis', 'Traditional', "Women", "Men", 'Kids', 'Accessories'];

  // Handle direct item cart add
  const handleDirectAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    // Default to first size of product
    const size = product.sizes[0] || 'Free Size';
    onAddToCart(product, size);
  };

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Search matches
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Category matches
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

      // Price limit
      const matchesPrice = product.price <= maxPrice;

      // Offers only filter
      const matchesOffers = !onlyOffers || !!product.isOffer;

      // New arrivals filter
      const matchesNew = !onlyNew || !!product.isNew;

      return matchesSearch && matchesCategory && matchesPrice && matchesOffers && matchesNew;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // 'featured' defaults: trending/new on top
      const valA = (a.isTrending ? 2 : 0) + (a.isNew ? 1 : 0);
      const valB = (b.isTrending ? 2 : 0) + (b.isNew ? 1 : 0);
      return valB - valA;
    });
  }, [searchTerm, selectedCategory, sortBy, maxPrice, onlyOffers, onlyNew]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortBy('featured');
    setMaxPrice(16000);
    setOnlyOffers(false);
    setOnlyNew(false);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Dynamic Promotion Header */}
      <div className="mb-10 text-center">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
          MANDAL BOUTIQUE EXPERIENCES
        </span>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
          Shop Our Collections
        </h2>
        <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
          Discover traditional silhouettes combined with contemporary modern updates. Premium cottons, silks, and customized boutique cuts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar (Desktop) */}
        <div className="lg:block border border-neutral-100 rounded-2xl p-6 bg-white h-fit shadow-md">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-5">
            <h4 className="flex items-center gap-2 font-sans text-sm font-bold text-neutral-900 uppercase tracking-wider">
              <SlidersHorizontal className="h-4 w-4 text-amber-700" />
              Filter Panel
            </h4>
            <button
              onClick={clearAllFilters}
              className="text-xs font-mono text-neutral-500 hover:text-amber-800 hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Search Box */}
          <div className="mb-6">
            <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Kurti, Silk, Chinos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 pl-10 pr-4 py-2.5 text-xs text-neutral-800 placeholder-neutral-450 focus:border-amber-500 focus:outline-none"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-neutral-400" />
            </div>
          </div>

          {/* Categories Pill List */}
          <div className="mb-6">
            <span className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2.5">
              Product Category
            </span>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => {
                const count = PRODUCTS.filter(p => cat === 'All' || p.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition ${
                      selectedCategory === cat
                        ? 'bg-amber-50 text-amber-800 font-bold border-l-4 border-amber-600'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-black font-normal'
                    }`}
                  >
                    <span>{cat} Fashion</span>
                    <span className="text-[10px] font-mono text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6 border-t border-neutral-100 pt-5">
            <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2.5">
              Maximum Price: ₹{maxPrice.toLocaleString('en-IN')}
            </label>
            <input
              type="range"
              min="500"
              max="20000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-amber-700 h-1 bg-neutral-100 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400 font-mono mt-2">
              <span>₹500</span>
              <span>₹20,000</span>
            </div>
          </div>

          {/* Special Toggle Options */}
          <div className="border-t border-neutral-100 pt-5 space-y-3">
            <span className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1">
              Refinement Filters
            </span>
            <label className="flex items-center gap-3.5 cursor-pointer text-xs text-neutral-700 hover:text-black select-none">
              <input
                type="checkbox"
                checked={onlyOffers}
                onChange={(e) => setOnlyOffers(e.target.checked)}
                className="rounded text-amber-600 focus:ring-amber-500 accent-amber-600 h-4 w-4"
              />
              <span>With Offers / Discounts</span>
            </label>
            <label className="flex items-center gap-3.5 cursor-pointer text-xs text-neutral-700 hover:text-black select-none">
              <input
                type="checkbox"
                checked={onlyNew}
                onChange={(e) => setOnlyNew(e.target.checked)}
                className="rounded text-amber-600 focus:ring-amber-500 accent-amber-600 h-4 w-4"
              />
              <span>New Arrivals Only</span>
            </label>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-neutral-100 pb-4 mb-6 gap-4">
            <p className="text-xs text-neutral-500 font-sans">
              Showing <span className="font-bold text-neutral-800">{filteredProducts.length}</span> Products found
            </p>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 font-sans shrink-0">Sort By</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 bg-white focus:outline-none focus:border-amber-500"
                >
                  <option value="featured">Featured / Trending</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Main Grid mapping products */}
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
              >
                {filteredProducts.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => onQuickView(p)}
                    className="group relative cursor-pointer flex flex-col bg-white border border-neutral-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
                  >
                    {/* Image View frame with hover zoom and quick-add buttons */}
                    <div className="relative h-72 md:h-80 w-full overflow-hidden bg-neutral-50">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      
                      {/* Hover action bar overlays */}
                      <div className="absolute inset-x-0 bottom-3 z-15 flex justify-center gap-2 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickView(p);
                          }}
                          className="flex h-9 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-semibold text-neutral-800 shadow-md hover:bg-neutral-50 border border-neutral-100 transition whitespace-nowrap active:scale-95"
                        >
                          <Eye className="h-3.5 w-3.5 text-neutral-600" />
                          Quick View
                        </button>
                        <button
                          onClick={(e) => handleDirectAdd(e, p)}
                          className="flex h-9 items-center gap-1.5 rounded-full bg-amber-700 px-3.5 text-xs font-semibold text-white shadow-md hover:bg-amber-600 transition whitespace-nowrap active:scale-95"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Add To Bag
                        </button>
                      </div>

                      {/* Display floating badges */}
                      {p.isTrending && (
                        <span className="absolute top-3 left-3 rounded-full bg-amber-500 px-2.5 py-1 text-[9px] font-bold font-mono text-white flex items-center gap-1 shadow-sm">
                          <Sparkles className="h-3 w-3" /> TRENDING
                        </span>
                      )}
                      {p.isOffer && !p.isTrending && (
                        <span className="absolute top-3 left-3 rounded-full bg-red-600 px-2.5 py-1 text-[9px] font-bold font-mono text-white shadow-sm">
                          {p.discountLabel || 'OFFER'}
                        </span>
                      )}
                    </div>

                    {/* Meta data frame */}
                    <div className="flex flex-col p-4 flex-1">
                      <span className="text-[10px] font-mono tracking-wider text-amber-700 uppercase font-bold">
                        {p.category}
                      </span>
                      <h4 className="mt-1 text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-amber-700 transition-colors line-clamp-1">
                        {p.name}
                      </h4>

                      {/* Star feedback */}
                      <div className="mt-1.5 flex items-center gap-1">
                        <div className="flex text-amber-400">
                          <Star className="h-3 w-3 fill-current" />
                        </div>
                        <span className="text-[11px] font-mono text-neutral-500 font-bold">
                          {p.rating} ({p.reviewsCount})
                        </span>
                      </div>

                      {/* Bottom Pricing Row */}
                      <div className="mt-auto pt-3 border-t border-dashed border-neutral-100 flex items-baseline justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold text-neutral-950 font-mono">
                            ₹{p.price.toLocaleString('en-IN')}
                          </span>
                          {p.originalPrice && (
                            <span className="text-[11px] text-neutral-400 line-through font-mono">
                              ₹{p.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono text-neutral-400 uppercase">
                          {p.sizes[0] === 'Free Size' ? 'Free Size' : `${p.sizes.length} Sizes`}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              // Empty search/filter state gracefully handled
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-neutral-100 rounded-3xl bg-neutral-50/50"
              >
                <ShoppingBag className="h-12 w-12 text-neutral-300 stroke-[1.5] mb-4" />
                <h4 className="font-sans text-sm font-bold text-neutral-800">No Matching Styles Found</h4>
                <p className="text-xs text-neutral-500 text-center mt-1 max-w-xs">
                  We couldn't find any products fitting your specified search or filter layout. Try updating your tags or relaxing price limits.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-5 rounded-full bg-amber-700 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-600 transition shadow"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
