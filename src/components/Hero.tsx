/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onShopNow: () => void;
  onOffersView: () => void;
}

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=1400&auto=format&fit=crop',
    tagline: 'FEEL THE ETHNIC LUXURY',
    title: 'The Artisanal Kurti Collection',
    description: 'Bespoke handblock prints, Lucknowi Chikankari embroidery, and flowy festive cuts crafted in breathable natural fibers.',
    buttonText: 'Explore Kurtis & Sets',
  },
  {
    image: 'https://images.unsplash.com/photo-1594552072939-0894b41a5fc1?q=80&w=1400&auto=format&fit=crop',
    tagline: 'PREMIUM WEDDING HERITAGE',
    title: 'Exquisite Traditional Wear',
    description: 'Drape yourself in royal Banarasi Silks and pastel embellished Lehengas made for the special milestones of life.',
    buttonText: 'View Indian Heritage',
  },
  {
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1400&auto=format&fit=crop',
    tagline: 'SUMMER BREEZE EDIT',
    title: 'Contemporary Western Style',
    description: 'Chic resort linen dresses, belted structured jumpsuits, and smart tailored essentials inspired by global fashion hubs.',
    buttonText: 'Shop New Arrivals',
  }
];

export default function Hero({ onShopNow, onOffersView }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className="relative overflow-hidden bg-neutral-50 border-b border-neutral-100">
      {/* Slide Container */}
      <div className="relative h-[480px] sm:h-[580px] md:h-[650px] w-full bg-neutral-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0.8, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0.8, filter: 'blur(4px)' }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {/* Background Image with Dark Vignette */}
            <div className="absolute inset-0 bg-black/45 z-10" />
            <img
              src={SLIDES[currentSlide].image}
              alt={SLIDES[currentSlide].title}
              className="h-full w-full object-cover object-center"
              onError={(e) => {
                // Fallback elegant color if image fails
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Slide Content Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full text-center md:text-left">
            <div className="max-w-2xl">
              {/* Animated Badges */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/25 px-4 py-1.5 text-amber-300 backdrop-blur-md mb-6"
              >
                <Sparkles className="h-4 w-4 animate-pulse text-amber-400" />
                <span className="text-xs font-semibold font-mono tracking-wider uppercase">
                  {SLIDES[currentSlide].tagline}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, type: 'spring', damping: 25 }}
                className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                {SLIDES[currentSlide].title}
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-base sm:text-lg text-neutral-200"
              >
                {SLIDES[currentSlide].description}
              </motion.p>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
              >
                <button
                  onClick={onShopNow}
                  className="group inline-flex items-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl hover:bg-amber-500 active:scale-95 transition-all w-full sm:w-auto"
                >
                  {SLIDES[currentSlide].buttonText}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={onOffersView}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 active:scale-95 transition-all w-full sm:w-auto"
                >
                  View Promo Coupons
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Carousel buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-25 flex h-11 w-11 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/50 active:scale-95 transition backdrop-blur-sm border border-white/10"
          aria-label="Previous Banner"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-25 flex h-11 w-11 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/50 active:scale-95 transition backdrop-blur-sm border border-white/10"
          aria-label="Next Banner"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-25 flex gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-amber-500' : 'w-2.5 bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Trust Values Section on the bottom outer bar */}
      <div className="bg-amber-50/75 py-8 border-t border-amber-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm border border-amber-100">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-semibold text-neutral-900">Free Express Delivery</h4>
                <p className="mt-1 text-xs text-neutral-600">Free shipping all over India. Handdelivered inside 2-5 days with secure real-time tracking.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm border border-amber-100">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-semibold text-neutral-900">14-Day Easy Returns</h4>
                <p className="mt-1 text-xs text-neutral-600">No questions asked size exchanges and quick returns. Hassle-free home pickup facility.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:col-span-2 lg:col-span-1">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm border border-amber-100">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-semibold text-neutral-900">100% Secure Checkout</h4>
                <p className="mt-1 text-xs text-neutral-600">Encrypted payments supporting UPI, Cards, Netbanking, and trusty Cash on Delivery options.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
