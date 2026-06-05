/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Heart, Users, Award, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const USP_ITEMS = [
    {
      icon: <Award className="h-6 w-6 text-amber-700" />,
      title: 'Artisan Supporting Heritage',
      description: 'We source directly from local native printers and weavers, returning fair wages and promoting global appreciation of cultural handlooms.'
    },
    {
      icon: <Users className="h-6 w-6 text-amber-700" />,
      title: 'Boutique Tailoring Standards',
      description: 'Every kurti and traditional attire comes with adjustable stitch piping, prioritizing dynamic fit customizability for various body styles.'
    },
    {
      icon: <Shield className="h-6 w-6 text-amber-700" />,
      title: 'Pure Sustainable Fibers',
      description: 'We prioritize 100% fine cottons, pure linen blends, and organic Katan silk yarns dyed with plant-based direct-to-garment configurations.'
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Intro block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-[420px] rounded-2xl overflow-hidden shadow-lg border border-neutral-100"
        >
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"
            alt="Mandal Loom Art"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white z-10">
            <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase">
              ESTABLISHED IN INDIA
            </span>
            <p className="mt-1 text-lg font-bold font-sans">
              Hand-loomed with pride, stitched for generation.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
            WHO WE ARE
          </span>
          <h3 className="mt-2 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            Introducing Mandal Fashion
          </h3>
          
          <div className="mt-5 space-y-4 text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
            <p>
              At <strong className="text-amber-805">Mandal Fashion</strong>, we believe clothes are a medium of storytelling. Founded as an exclusive regional textile workshop, Mandal Fashion has flourished into an online sanctuary for luxury handlooms, premium designer Kurtis, festive wedding lehengas and smart daily essentials.
            </p>
            <p>
              We merge the intricate history of classic motifs—such as Lucknowi Chikankari threads or Jaipur Handblock blockworks—with contemporary tailored details, giving you stunning ethnic drapes that look perfectly aligned to modern lifestyles.
            </p>
          </div>

          {/* Mission & Vision cards */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-800 mb-3">
                <Sparkles className="h-4 w-4" />
              </span>
              <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wide">Our Mission</h4>
              <p className="mt-2 text-[11px] text-neutral-600 leading-relaxed">
                To connect modern dressers with heritage craftsmanship, preserving slow fashion and native handweaving traditions.
              </p>
            </div>

            <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-800 mb-3">
                <Heart className="h-4 w-4" />
              </span>
              <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wide">Our Vision</h4>
              <p className="mt-2 text-[11px] text-neutral-600 leading-relaxed">
                To champion organic materials, ethical wages, and absolute tailoring customization in the premium lifestyle domain.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Why Choose Us items */}
      <div className="mt-20 border-t border-neutral-100 pt-16">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
            WHY PEOPLE LOVE US
          </span>
          <h3 className="mt-2 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            Why Choose Mandal Fashion
          </h3>
          <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
            We hold ourselves to strict boutique metrics. Enjoy unmatched fabric feel, precise double-seamed stitching, and custom sizing layers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {USP_ITEMS.map((usp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center sm:text-left"
            >
              <div className="mx-auto sm:mx-0 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-100 mb-4">
                {usp.icon}
              </div>
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wide font-sans">
                {usp.title}
              </h4>
              <p className="mt-2.5 text-xs text-neutral-500 leading-relaxed font-sans">
                {usp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
