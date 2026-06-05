/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface FeaturedCollectionsProps {
  onSelectCategory: (category: 'Women' | 'Men' | 'Kids' | 'Kurtis' | 'Traditional' | 'Accessories') => void;
}

const COLLECTIONS = [
  {
    id: 'kurtis',
    title: 'The Artisanal Kurti Suite',
    subtitle: 'LUCKNOWI & JAIPURI CHIKANKARI',
    description: 'Immaculate blockprints on breathable natural fibers, matching modern styles with deep traditional roots.',
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop',
    categoryName: 'Kurtis' as const,
    badge: 'Popular'
  },
  {
    id: 'traditional',
    title: 'Heritage Traditional Wear',
    subtitle: 'ROYAL SILK SAREES & ACCENTS',
    description: 'Vibrant Banarasi silk sarees and intricately stitched wedding lehengas with premium silver borders.',
    image: 'https://images.unsplash.com/photo-1594552072939-0894b41a5fc1?q=80&w=600&auto=format&fit=crop',
    categoryName: 'Traditional' as const,
    badge: 'Exclusive'
  },
  {
    id: 'accessories',
    title: 'Sovereign Accessories',
    subtitle: 'OXIDIZED SILVER & LEATHER',
    description: 'Beautiful 925 sterling silver jhumkas and hand-burnished tan leather clutches for ethnic coordinates.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
    categoryName: 'Accessories' as const,
    badge: 'Handcrafted'
  }
];

export default function FeaturedCollections({ onSelectCategory }: FeaturedCollectionsProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="text-center md:text-left mb-12">
        <span className="text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase">
          Curated Exclusives
        </span>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
          Featured Collections
        </h3>
        <p className="mt-2 text-sm text-neutral-500 max-w-xl">
          Explore the finest, locally sourced fabrics and hand-detailed designs, celebrating generations of premium regional artisan craftsmanship.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {COLLECTIONS.map((col, index) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            onClick={() => onSelectCategory(col.categoryName)}
            className="group cursor-pointer relative overflow-hidden rounded-2xl bg-white border border-neutral-100 shadow-md hover:shadow-xl transition-all h-[420px]"
          >
            {/* Background Image Zoom effect */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-transparent z-10" />
              <img
                src={col.image}
                alt={col.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Float Badge */}
            <span className="absolute top-4 left-4 z-20 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-semibold text-white uppercase tracking-wider font-mono">
              {col.badge}
            </span>

            {/* Bottom Content Frame */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 flex flex-col justify-end text-white">
              <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">
                {col.subtitle}
              </span>
              <h4 className="mt-1.5 text-lg font-bold leading-snug cursor-pointer group-hover:text-amber-300 transition-colors">
                {col.title}
              </h4>
              <p className="mt-2 text-xs text-neutral-300 line-clamp-2">
                {col.description}
              </p>
              
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Browse Collection</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
