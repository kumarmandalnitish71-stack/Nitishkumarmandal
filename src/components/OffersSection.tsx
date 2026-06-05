/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, Ticket, Sparkles, Percent, Gift, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OffersSectionProps {
  onExploreProducts: () => void;
}

export default function OffersSection({ onExploreProducts }: OffersSectionProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const OFFERS = [
    {
      code: 'FESTIVE15',
      discount: '15% OFF',
      title: 'Grand Festive Splurge',
      description: 'Get an extra flat 15% discount on all Kurtis, sarees, and traditional accessories for our grand boutique festival celebrations!',
      validity: 'Valid till June 30, 2026',
      badge: 'FESTIVAL SPECIAL'
    },
    {
      code: 'WELCOME10',
      discount: '10% OFF',
      title: 'Onboarding Welcome Bonus',
      description: 'New to Mandal Fashion? Take an instant 10% discount across your first garment order. No minimum purchase values restricted.',
      validity: 'Limited Time Offer',
      badge: 'NEW REGISTRATION'
    }
  ];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#B45309] uppercase">
          HOT PROMO RUNS
        </span>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
          Seasonal Offers & Discounts
        </h2>
        <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
          Get exclusive checkout codes, referral bundles, and special deals to lift your style lookbooks up for less.
        </p>
      </div>

      {/* Grid of Coupons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {OFFERS.map((offer, idx) => (
          <motion.div
            key={offer.code}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.15 }}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 p-6 sm:p-8 flex flex-col justify-between"
          >
            {/* Dynamic decorative shapes */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-200/20 blur-xl group-hover:bg-amber-250/30 transition-all duration-500" />
            <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-orange-200/20 blur-xl font-bold" />

            <div>
              {/* Badge row */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-200 px-3 py-1 text-[10px] font-bold font-mono tracking-wider text-amber-800 uppercase">
                  <Ticket className="h-3 w-3 text-amber-700" /> {offer.badge}
                </span>
                <span className="text-xs text-neutral-400 font-mono italic">
                  {offer.validity}
                </span>
              </div>

              {/* Discount math */}
              <div className="flex items-baseline gap-2 mb-2">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">
                  {offer.discount}
                </h3>
                <span className="text-sm font-semibold text-neutral-500">STOREWIDE</span>
              </div>

              <h4 className="text-base font-bold text-neutral-900">{offer.title}</h4>
              <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm">
                {offer.description}
              </p>
            </div>

            {/* Code copying container card */}
            <div className="mt-8 pt-6 border-t border-dashed border-amber-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="bg-white rounded-xl border border-amber-150 px-4 py-3 flex items-center justify-between gap-4 font-mono">
                <div>
                  <span className="block text-[9px] text-neutral-400 font-bold uppercase tracking-widest">
                    PROMO CODE
                  </span>
                  <span className="text-sm font-black text-neutral-905">{offer.code}</span>
                </div>

                <button
                  onClick={() => handleCopyCode(offer.code)}
                  className="rounded-lg bg-amber-50 p-2 text-amber-850 hover:bg-amber-100 transition"
                  aria-label={`Copy code ${offer.code}`}
                >
                  {copiedCode === offer.code ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Status or Toast note */}
              <AnimatePresence>
                {copiedCode === offer.code && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[11px] font-mono font-semibold text-emerald-700 sm:text-right"
                  >
                    Code Copied! Use at checkout.
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Special Tier Bundle and Free Shipping */}
      <div className="bg-neutral-900 rounded-3xl p-8 text-neutral-100 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute left-1/3 bottom-0 h-28 w-28 rounded-full bg-amber-600/10 blur-2xl" />

        <div className="z-10 text-center md:text-left">
          <div className="flex justify-center md:justify-start gap-1 pb-3 text-amber-400">
            <Percent className="h-5 w-5 stroke-[2.5]" />
            <Gift className="h-5 w-5 stroke-[2.5]" />
          </div>
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Free Express Shipping on Orders Above ₹1,500
          </h3>
          <p className="mt-1.5 text-xs text-neutral-300 max-w-lg leading-relaxed">
            Fill your bag with premium collection garments, apply dynamic promo tags, and receive complimentary, tracked door-to-door courier shipping anywhere in India.
          </p>
        </div>

        <button
          onClick={onExploreProducts}
          className="rounded-full bg-amber-500 hover:bg-amber-400 px-6 py-3.5 text-xs font-bold text-neutral-950 transition-all shadow-lg active:scale-95 whitespace-nowrap flex items-center gap-2 font-mono group"
        >
          <ShoppingBag className="h-4 w-4" />
          START SHOPPING
        </button>
      </div>
    </section>
  );
}
