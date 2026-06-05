/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '../data/storeData';

export default function CustomerReviews() {
  return (
    <section className="bg-neutral-900 py-16 text-white overflow-hidden relative">
      {/* Absolute decorative backdrops */}
      <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-amber-500/5 blur-3xl z-0" />
      <div className="absolute left-0 bottom-0 h-44 w-44 rounded-full bg-orange-500/5 blur-3xl z-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
            REAL CUSTOMER STATEMENTS
          </span>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            What Our Customers Say
          </h3>
          <p className="mx-auto mt-2 text-sm text-neutral-400 max-w-xl">
            With thousands of orders custom adjusted and delivered, we take proud responsibility in keeping our buyers delighted.
          </p>
        </div>

        {/* Grid mapping */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-neutral-850 border border-neutral-800 p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                {/* Visual quote icon */}
                <Quote className="h-6 w-6 text-amber-500/20 mb-4" />

                {/* Stars Row */}
                <div className="flex text-amber-400 mb-2.5">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`h-3.5 w-3.5 ${
                        sIdx < review.rating ? 'fill-current' : 'text-neutral-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment body */}
                <p className="text-xs text-neutral-300 leading-relaxed font-sans italic">
                  "{review.comment}"
                </p>
              </div>

              {/* User Identity foot */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-neutral-800">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="h-10 w-10 rounded-full object-cover shrink-0 border border-neutral-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-white font-sans">{review.name}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="h-3 w-3 text-emerald-500" />
                    <span className="text-[10px] text-neutral-400 font-mono">Verified Buyer</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
