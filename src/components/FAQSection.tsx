/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Truck, RefreshCw, CreditCard, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data/storeData';

export default function FAQSection() {
  const [activeFaq, setActiveFaq] = useState<string | null>('f1');
  const [selectedSubTab, setSelectedSubTab] = useState<'all' | 'delivery' | 'returns' | 'payment'>('all');

  const filteredFaqs = FAQS.filter(faq => {
    return selectedSubTab === 'all' || faq.category === selectedSubTab;
  });

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'delivery': return <Truck className="h-4 w-4 text-amber-700" />;
      case 'returns': return <RefreshCw className="h-4 w-4 text-amber-700" />;
      case 'payment': return <CreditCard className="h-4 w-4 text-[#B45309]" />;
      default: return <HelpCircle className="h-4 w-4 text-neutral-500" />;
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      {/* Title */}
      <div className="text-center mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase">
          GOT QUESTIONS?
        </span>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
          Find answers regarding our tailoring drapes, doorstep courier pick-ups, payment gateways, and shipping parameters.
        </p>
      </div>

      {/* Accordion filter categories */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {[
          { id: 'all', label: 'All FAQs' },
          { id: 'delivery', label: 'Deliveries' },
          { id: 'returns', label: 'Exchange & Returns' },
          { id: 'payment', label: 'Secure Payments' },
        ].map((sub) => (
          <button
            key={sub.id}
            onClick={() => setSelectedSubTab(sub.id as any)}
            className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider transition ${
              selectedSubTab === sub.id
                ? 'bg-amber-700 text-white shadow-md'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      {/* Accordion Questions List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, index) => {
          const isOpen = activeFaq === faq.id;
          return (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-2xl border transition-all ${
                isOpen
                  ? 'border-amber-200 bg-amber-50/20'
                  : 'border-neutral-150 bg-white hover:border-neutral-300'
              }`}
            >
              {/* Question Click trigger bar */}
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full flex items-center justify-between p-5 text-left font-sans gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-neutral-150 shadow-sm shrink-0">
                    {getCategoryIcon(faq.category)}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">
                    {faq.question}
                  </span>
                </div>

                <span className="text-neutral-400 shrink-0">
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {/* Answer block */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-600 border-t border-neutral-100/50 leading-relaxed font-sans">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Extra contact box */}
      <div className="mt-12 text-center p-6 bg-neutral-50 rounded-2xl border border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">Still got unanswered doubts?</h4>
          <p className="text-[11px] text-neutral-500 mt-0.5">Drop our custom boutique designers a direct mail.</p>
        </div>
        <div className="flex gap-2 justify-center">
          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-700 bg-amber-50 hover:underline px-4 py-2 rounded-xl border border-amber-100 cursor-pointer">
            mandal@gmail.com
          </span>
        </div>
      </div>
    </section>
  );
}
