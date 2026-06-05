/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Star, Heart, Check, ShoppingCart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [isAdded, setIsAdded] = useState(false);
  const [favorite, setFavorite] = useState(false);

  if (!product) return null;

  // Select first size by default
  const sizes = product.sizes;
  const showInitialSize = sizes.length > 0 && selectedSize === '';
  if (showInitialSize) {
    setSelectedSize(sizes[0]);
  }

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Center Wrapper */}
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-neutral-100"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-neutral-700 hover:bg-neutral-100 transition shadow-sm border border-neutral-200"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image Frame */}
              <div className="relative bg-neutral-100 h-64 md:h-[480px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
                {product.originalPrice && (
                  <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold font-mono text-white">
                    {product.discountLabel || 'SALES'}
                  </span>
                )}
                {product.isNew && (
                  <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold font-mono text-white">
                    NEW ARRIVAL
                  </span>
                )}
              </div>

              {/* Data Content Frame */}
              <div className="flex flex-col p-6 sm:p-8 justify-between">
                <div>
                  {/* Category */}
                  <span className="text-xs font-mono font-semibold text-amber-700 tracking-wider uppercase">
                    {product.category} COLLECTION
                  </span>

                  {/* Title / Name */}
                  <h4 className="mt-1 text-xl font-extrabold text-neutral-900 sm:text-2xl">
                    {product.name}
                  </h4>

                  {/* Rating */}
                  <div className="mt-2.5 flex items-center gap-1">
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold font-mono text-neutral-700">
                      {product.rating} ({product.reviewsCount} verified reviews)
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-2xl font-black text-neutral-900 font-mono">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm font-medium text-neutral-400 line-through font-mono">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Size selectors */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs font-medium text-neutral-900">
                      <span>SELECT SIZE</span>
                      <span className="text-amber-700 hover:underline cursor-pointer">Size Guide</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`flex h-10 min-w-10 items-center justify-center rounded-lg border text-xs font-bold tracking-wider transition ${
                            selectedSize === sz
                              ? 'border-amber-600 bg-amber-50 text-amber-800 ring-2 ring-amber-600/20'
                              : 'border-neutral-200 text-neutral-800 hover:bg-neutral-50 hover:border-neutral-300'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Features Bullet List */}
                  <div className="mt-6 border-t border-neutral-100 pt-5">
                    <h5 className="text-[11px] font-mono font-bold text-neutral-800 tracking-wider">
                      SPECIFICATIONS & HIGHLIGHTS
                    </h5>
                    <ul className="mt-2 space-y-1.5">
                      {product.details.map((dl, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-neutral-600">
                          <Check className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                          <span>{dl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Adding Actions Grid */}
                <div className="mt-8 flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs sm:text-sm font-bold transition-all active:scale-[0.98] ${
                      isAdded
                        ? 'bg-emerald-600 text-white shadow-lg'
                        : 'bg-amber-700 text-white hover:bg-amber-600 shadow-md hover:shadow-lg'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" /> Added to Bag
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" /> Add to Bag
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setFavorite(!favorite)}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                      favorite 
                        ? 'border-red-200 bg-red-50 text-red-600' 
                        : 'border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50'
                    }`}
                    aria-label="Wishlist Item"
                  >
                    <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
