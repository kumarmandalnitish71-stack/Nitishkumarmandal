/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, ShieldCheck, Heart, MapPin, Phone, Landmark } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [emailValue, setEmailValue] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue) return;
    setSubscribed(true);
    setEmailValue('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerNavLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Boutique Shop' },
    { id: 'new-arrivals', label: 'New Arrivals' },
    { id: 'gallery', label: 'Lookbook Gallery' },
    { id: 'offers', label: 'Offers & Sales' },
    { id: 'about', label: 'Our Story' },
    { id: 'faq', label: 'FAQs & Returns' },
    { id: 'contact', label: 'Pin Locator & Contact' },
  ];

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-900 font-sans">
      
      {/* Top Newsletter banner section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 border-b border-neutral-900 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
            Subscribe To Our Couture Digest
          </h4>
          <p className="mt-1.5 text-xs text-neutral-400 leading-normal max-w-sm">
            Get first access warnings on seasonal launches, premium silk drapes restocking, and customized promo coupon codes.
          </p>
        </div>

        <div>
          <form onSubmit={handleSubscribe} className="flex gap-2 text-xs">
            <input
              type="email"
              required
              placeholder="shreya.sharma@gmail.com"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              className="flex-1 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 px-4 py-3 placeholder:text-neutral-500 focus:outline-none focus:border-amber-600 font-mono"
            />
            <button
              type="submit"
              disabled={subscribed}
              className={`rounded-xl px-5 font-bold transition text-neutral-950 active:scale-95 whitespace-nowrap ${
                subscribed 
                  ? 'bg-emerald-500 text-neutral-950' 
                  : 'bg-amber-500 hover:bg-amber-400'
              }`}
            >
              {subscribed ? 'Joined!' : 'Join Boutique'}
            </button>
          </form>
          {subscribed && (
            <p className="text-[10px] text-emerald-400 font-mono mt-1.5 animate-pulse">
              ✓ Subscribed! Welcome to Mandal Fashion Elite catalog letters.
            </p>
          )}
        </div>
      </div>

      {/* Main site maps section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand information */}
        <div className="md:col-span-1.5">
          <h3 className="font-sans text-lg font-bold text-white tracking-tight">
            MANDAL<span className="font-light text-amber-500"> FASHION</span>
          </h3>
          <p className="text-[9px] font-mono tracking-[0.3em] uppercase text-neutral-500 mt-1">
            Traditional & Modern Boutique
          </p>
          <p className="mt-4 text-xs text-neutral-400 leading-relaxed font-sans">
            Timeless fabrics sourced from local weavers, combined with modern boutique tailoring metrics. Celebrating the craft of our ancestors in luxury drapes.
          </p>
        </div>

        {/* Quick link map */}
        <div>
          <h5 className="text-[10px] font-mono font-bold text-neutral-200 uppercase tracking-widest mb-4">
            Boutique Map links
          </h5>
          <ul className="space-y-2.5 text-xs">
            {footerNavLinks.slice(0, 4).map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="hover:text-amber-500 transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Policy links */}
        <div>
          <h5 className="text-[10px] font-mono font-bold text-neutral-200 uppercase tracking-widest mb-4">
            Support & Resources
          </h5>
          <ul className="space-y-2.5 text-xs">
            {footerNavLinks.slice(4).map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="hover:text-amber-500 transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Short contacts highlight */}
        <div>
          <h5 className="text-[10px] font-mono font-bold text-neutral-200 uppercase tracking-widest mb-4">
            Physical Outlet
          </h5>
          <div className="space-y-3 text-xs text-neutral-400 font-sans leading-relaxed">
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <span>GK-1 Circle, Studio Building 104, New Delhi - 110048</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="font-mono">+91 98106 86405</span>
            </p>
          </div>
          <div className="mt-5 border-t border-neutral-900 pt-4 flex gap-2.5 items-center">
            <ShieldCheck className="h-4 w-4 text-amber-500" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              Approved Artisan Partner
            </span>
          </div>
        </div>

      </div>

      {/* Copyright branding footer lock */}
      <div className="bg-neutral-980 py-6 text-center text-neutral-550 border-t border-neutral-920">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-wider">
          <p>© {new Date().getFullYear()} Mandal Fashion Private Limited. All Rights Stitched.</p>
          <p className="flex items-center gap-1 hover:text-white transition">
            Made with <Heart className="h-3 w-3 text-red-500 fill-current" /> supporting India weavers
          </p>
        </div>
      </div>
    </footer>
  );
}
