/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquareCode, Instagram, Facebook, Twitter, Check, Landmark, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactSection() {
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }, 1800);
  };

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, url: '#', label: 'Instagram', handle: '@MandalFashion' },
    { icon: <Facebook className="h-5 w-5" />, url: '#', label: 'Facebook', handle: 'MandalFashionOfficial' },
    { icon: <Twitter className="h-5 w-5" />, url: '#', label: 'Twitter', handle: '@MandalFashionIndia' }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* Title */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono font-bold tracking-widest text-[#B45309] uppercase">
          REACH OUT TO US
        </span>
        <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
          Contact Us
        </h2>
        <p className="mx-auto mt-2 text-sm text-neutral-500 max-w-xl">
          Whether you need assistance with custom measurements, bulk orders, size guides, or delivery updates, we are here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Core details column (ColSpan 4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Card: Contact info */}
          <div className="bg-neutral-900 text-white rounded-2xl p-6 flex flex-col justify-between flex-1 relative overflow-hidden">
            {/* Background glowing sphere shape */}
            <div className="absolute right-0 bottom-0 h-24 w-24 rounded-full bg-amber-500/10 blur-xl" />
            
            <div>
              <h3 className="text-base font-extrabold uppercase tracking-widest text-amber-450 border-b border-neutral-800 pb-3 mb-5">
                Boutique Head Office
              </h3>

              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-850 text-amber-400 border border-neutral-80">
                    <MapPin className="h-5 w-5 shrink-0" />
                  </span>
                  <div>
                    <h5 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wide">PHYSICAL ATELIER</h5>
                    <p className="mt-1 text-xs text-neutral-200 font-sans leading-relaxed">
                      Mandal Fashion Studio House, 104, Craft Ring Road, Opp. Heritage Enclave, Greater Kailash-I, New Delhi - 110048, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-850 text-amber-400 border border-neutral-80">
                    <Phone className="h-5 w-5 shrink-0" />
                  </span>
                  <div>
                    <h5 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wide">HOTLINE DESK</h5>
                    <p className="mt-1 text-xs font-mono text-neutral-200">
                      +91 98106 86405
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Mon - Sat: 10:00 AM to 7:00 PM IST</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-850 text-amber-400 border border-neutral-80">
                    <Mail className="h-5 w-5 shrink-0" />
                  </span>
                  <div>
                    <h5 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wide">EMAIL CORRESPONDENCE</h5>
                    <p className="mt-1 text-xs font-mono text-neutral-200">
                      mandal@gmail.com
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Usually resolves within 12-24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media links rows */}
            <div className="border-t border-neutral-800 pt-5 mt-8">
              <h5 className="text-[10px] font-mono font-bold text-neutral-450 uppercase tracking-wider mb-3">
                FOLLOW OUR COUTURE
              </h5>
              <div className="flex flex-col gap-2.5">
                {socialLinks.map((sc, idx) => (
                  <button
                    key={idx}
                    className="flex items-center gap-3 text-xs text-neutral-300 hover:text-amber-400 transition"
                  >
                    <span className="flex h-7.w-7 items-center justify-center rounded-lg bg-neutral-850 border border-neutral-80 p-1.5">
                      {sc.icon}
                    </span>
                    <span className="font-medium font-mono">{sc.handle}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Message form column (ColSpan 4) */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold uppercase tracking-widest text-[#171717] border-b border-neutral-100 pb-3 mb-5">
              Send Correspondence
            </h3>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="E.g., Shreya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-3 text-xs text-neutral-800 placeholder-neutral-400 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="shreya@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-3 text-xs text-neutral-800 placeholder-neutral-400 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-[#A3A3A3] uppercase tracking-wider mb-1.5">
                  Your Message or Measurements
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can our tailors and support guides help you today?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-3 text-xs text-neutral-800 placeholder-neutral-400 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || success}
                className={`w-full rounded-xl py-3.5 text-xs font-bold text-white transition flex items-center justify-center gap-1.5 active:scale-98 ${
                  success
                    ? 'bg-emerald-600'
                    : 'bg-amber-700 hover:bg-amber-600'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Transmitting Message...
                  </>
                ) : success ? (
                  <>
                    <Check className="h-4 w-4" /> Message Shared!
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" /> Dispatch Inquiry
                  </>
                )}
              </button>
            </form>
          </div>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[10px] font-mono text-emerald-800"
              >
                Thank you! Your message was routed smoothly. Our fashion catalog team will write back inside 24 hours.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Customized Google Map Mock frame (ColSpan 4) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-neutral-50 rounded-2xl border border-neutral-150 p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-extrabold uppercase tracking-widest text-neutral-900 border-b border-neutral-100 pb-3 mb-4">
                Boutique Map Coordinates
              </h3>
              <p className="text-xs text-neutral-600 mb-4 font-sans leading-normal">
                Visit our physical showroom which hosts our premium weaver samples, looms, and customized fitting rooms.
              </p>
            </div>

            {/* Simulated Interactive Map Display */}
            <div className="relative h-64 rounded-xl border border-neutral-200/80 bg-neutral-100 overflow-hidden shadow-inner flex items-center justify-center group flex-1">
              
              {/* Map Layout Grid graphics simulating satellite topography */}
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
              
              {/* Fake road systems on map */}
              <div className="absolute h-full w-2.5 bg-neutral-200 top-0 left-[35%] transform -rotate-12" />
              <div className="absolute h-full w-3 bg-neutral-200 top-0 left-1/2 transform rotate-45" />
              <div className="absolute w-full h-2.5 bg-neutral-200 top-[60%] left-0" />
              
              {/* Landmark names */}
              <span className="absolute left-[8%] top-[25%] text-[9px] font-mono tracking-wider font-semibold text-neutral-400">GK-1 Market</span>
              <span className="absolute right-[12%] bottom-[30%] text-[9px] font-mono tracking-wider font-semibold text-[#8B5CF6]/50">Subway Line 4</span>

              {/* Ping Marker */}
              <div className="absolute top-[48%] left-[45%] flex flex-col items-center z-15">
                {/* Ping rings */}
                <span className="absolute inline-flex h-10 w-10 rounded-full bg-amber-500/30 animate-ping" />
                <span className="absolute inline-flex h-6 w-6 rounded-full bg-amber-600/30 animate-pulse" />
                <MapPin className="h-8 w-8 text-amber-700 drop-shadow-lg animate-bounce" />
                
                {/* Floating tooltip block */}
                <span className="mt-1 whitespace-nowrap rounded bg-neutral-900 px-2 py-1 text-[8px] font-bold font-mono tracking-wider text-white shadow-md">
                  MANDAL STUDIO HOUSE
                </span>
              </div>

              {/* Zoom sliders sidebars on map */}
              <div className="absolute right-3.5 bottom-3.5 flex flex-col gap-1 z-15 bg-white border border-neutral-200 p-1 rounded-lg shadow-sm">
                <button className="h-5 w-5 bg-neutral-50 hover:bg-neutral-100 rounded text-xs text-neutral-800 font-bold">+</button>
                <button className="h-5 w-5 bg-neutral-50 hover:bg-neutral-100 rounded text-xs text-neutral-800 font-bold">-</button>
              </div>

              {/* Map Footer Overlay with actual location coordinates */}
              <div className="absolute bottom-1 left-2 z-15 text-[8px] font-mono text-neutral-400 bg-white/70 px-1.5 py-0.5 rounded">
                Lat: 28.5484° N, Lon: 77.2345° E
              </div>
            </div>

            {/* Driving locator directions buttons */}
            <a
              href="https://maps.google.com/?q=Greater+Kailash+Delhi"
              target="_blank"
              rel="noopener noreferrer referrerPolicy=no-referrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-neutral-200 py-3 text-xs font-bold text-neutral-800 bg-white hover:bg-neutral-55 transition text-center select-none shadow-sm"
            >
              <Landmark className="h-3.5 w-3.5 text-amber-700" />
              Open In Google Maps Navigation
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
