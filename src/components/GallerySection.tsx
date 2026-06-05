/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, X, ZoomIn, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_PHOTOS } from '../data/storeData';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [galleryLikes, setGalleryLikes] = useState<Record<string, boolean>>({});

  const filteredPhotos = GALLERY_PHOTOS.filter(photo => {
    return selectedTag === 'All' || photo.tag === selectedTag;
  });

  const toggleLike = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    setGalleryLikes(prev => ({ ...prev, [url]: !prev[url] }));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Title */}
      <div className="text-center mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
          MANDAL LOOKBOOK
        </span>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
          Photo Gallery
        </h2>
        <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
          Peek inside our boutique ateliers, physical retail spaces, and real customer product styling lookbooks.
        </p>
      </div>

      {/* Tags Filter */}
      <div className="flex justify-center gap-2 mb-10">
        {['All', 'Product Photo', 'Store Photo'].map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              selectedTag === tag
                ? 'bg-neutral-900 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {tag === 'All' ? 'All Images' : `${tag}s`}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo, idx) => (
            <motion.div
              key={photo.url}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() => setSelectedImage(photo.url)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-100 aspect-square border border-neutral-100 shadow-sm hover:shadow-md transition"
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Blur Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white z-10" />

              {/* Float buttons */}
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => toggleLike(e, photo.url)}
                  className={`rounded-full p-2 bg-white/90 hover:bg-white shadow transition-colors ${
                    galleryLikes[photo.url] ? 'text-red-500' : 'text-neutral-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${galleryLikes[photo.url] ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Bottom tag block */}
              <div className="absolute bottom-4 left-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between text-white">
                <div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded-full mb-1 inline-block">
                    {photo.tag}
                  </span>
                  <h4 className="text-sm font-bold truncate pr-2">{photo.title}</h4>
                </div>
                <span className="rounded-full bg-white/20 p-2 text-white backdrop-blur-xs">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal frame */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-neutral-950/95"
            />

            {/* Back button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-neutral-800 p-3 text-white hover:bg-neutral-700 transition"
              aria-label="Close lookbook zoom"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Expansive Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[85vh] px-4 z-10"
            >
              <img
                src={selectedImage}
                alt="Expanded Look"
                className="max-w-full max-h-[80vh] rounded-xl object-contain shadow-2xl mx-auto"
              />
              <p className="mt-3 text-xs text-neutral-400 text-center font-mono">
                Mandal Fashion Lookbook Selection • Pure Linen, Cottons and Weaves.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
