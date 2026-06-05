/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  setIsCartOpen: (open: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, cartCount, setIsCartOpen }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'new-arrivals', label: 'New Arrivals' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'offers', label: 'Offers & Discounts' },
    { id: 'about', label: 'About Us' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Bar with subtle contact & branding */}
      <div className="bg-neutral-900 py-2.5 text-neutral-300 text-[11px] font-mono tracking-wider sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1 sm:flex hover:text-white transition">
              <Phone className="h-3.5 w-3.5" /> +91 98106 86405
            </span>
            <span className="flex items-center gap-1 hover:text-white transition">
              <Mail className="h-3 w-3" /> mandal@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-red-400" /> New Delhi, India
            </span>
            <span className="hidden text-neutral-400 md:inline">|</span>
            <span className="hidden text-amber-300 hover:underline md:inline cursor-pointer" onClick={() => handleNavClick('offers')}>
              Festival Offer: Extra 15% OFF on code 'FESTIVE15'
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-neutral-100 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6">
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex cursor-pointer flex-col items-start select-none"
          >
            <h1 className="font-sans text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              MANDAL<span className="font-light text-amber-600"> FASHION</span>
            </h1>
            <p className="text-[9px] font-mono tracking-[0.3em] uppercase text-neutral-500">Traditional & Modern Heritage</p>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 font-sans text-sm font-medium transition-colors ${
                    isActive ? 'text-amber-700' : 'text-neutral-600 hover:text-black font-normal'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-amber-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Cart Icon & Mobile Hamburg Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full p-2.5 text-neutral-800 hover:bg-neutral-50 transition-all border border-neutral-150 hover:border-neutral-300"
              aria-label="Toggle Shopping Cart"
            >
              <ShoppingBag className="h-5 w-5 stroke-[1.8]" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-[10px] font-semibold text-white ring-2 ring-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex rounded-full p-2.5 text-neutral-800 hover:bg-neutral-50 lg:hidden border border-neutral-150 hover:border-neutral-300"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[110px] z-30 bg-black/50 lg:hidden"
            />

            {/* Mobile Menu Content Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 z-30 border-b border-neutral-100 bg-white px-4 py-4 shadow-xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {menuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-start rounded-lg px-4 py-3 font-sans text-sm font-medium transition ${
                        isActive
                          ? 'bg-amber-50 text-amber-800 border-l-4 border-amber-600'
                          : 'text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 border-t border-neutral-100 pt-4 text-center">
                <p className="text-xs text-neutral-400 font-mono">© {new Date().getFullYear()} Mandal Fashion • Pure Elegance</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
