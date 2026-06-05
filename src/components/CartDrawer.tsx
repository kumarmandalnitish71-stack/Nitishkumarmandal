/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, ArrowRight, ShieldCheck, CreditCard, Sparkles, AlertCircle, Home, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, size: string, change: number) => void;
  onRemoveItem: (id: string, size: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  
  // Checkout simulator states
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [deliveryName, setDeliveryName] = useState('');
  const [deliveryPhone, setDeliveryPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentOption, setPaymentOption] = useState('cod'); // cod or online
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Math totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const shippingCharge = subtotal > 1500 || subtotal === 0 ? 0 : 99;
  const grandTotal = subtotal - discountAmount + shippingCharge;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'FESTIVE15') {
      setDiscountPercent(15);
      setPromoSuccess('Promo Applied! Enjoy 15% OFF your entire Order!');
    } else if (code === 'WELCOME10') {
      setDiscountPercent(10);
      setPromoSuccess('Promo Applied! Enjoy 10% OFF onboarding bonus!');
    } else if (code === '') {
      setPromoError('Please enter a valid coupon code.');
    } else {
      setPromoError('Invalid coupon. Try "FESTIVE15" or "WELCOME10"');
    }
  };

  const handleStartCheckout = () => {
    setIsCheckoutMode(true);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryName || !deliveryPhone || !deliveryAddress) {
      alert('Please fill out all billing and delivery information.');
      return;
    }

    setIsSubmitting(true);

    // Simulate order placement phase
    setTimeout(() => {
      const generatedId = 'MF-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setIsSubmitting(false);
      setIsCompleted(true);
    }, 2500);
  };

  const handleResetCart = () => {
    onClearCart();
    setIsCheckoutMode(false);
    setIsCompleted(false);
    setOrderId('');
    setPromoCode('');
    setDiscountPercent(0);
    setPromoSuccess('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Slider Panel Container */}
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-neutral-150"
            >
              {/* Header */}
              <div className="flex h-20 items-center justify-between border-b border-neutral-100 px-6 bg-neutral-900 text-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-amber-500" />
                  <h3 className="text-base font-extrabold tracking-wide uppercase font-sans">
                    {isCheckoutMode ? 'Billing & Delivery' : 'Your Shopping Bag'}
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full bg-neutral-800 p-2 text-neutral-400 hover:text-white hover:bg-neutral-700 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Multi-staged Draw Contents */}
              <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
                {isCompleted ? (
                  // STAGE 3: ORDER SUCCESS ANIMATION
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6 border-4 border-emerald-50">
                      <Check className="h-10 w-10 stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-[#059669] uppercase font-bold bg-emerald-50 px-3 py-1 rounded-full">
                      Success Code Received
                    </span>
                    <h4 className="mt-4 text-xl font-black text-neutral-900 leading-snug">
                      Thank You, Order Stitched!
                    </h4>
                    <p className="mt-2 text-xs text-neutral-500 max-w-xs leading-relaxed">
                      We have received your apparel selections. Your boutique booking is locked in. Ready to loom!
                    </p>

                    {/* Order ID Panel */}
                    <div className="mt-6 w-full rounded-2xl bg-neutral-50 border border-neutral-150 p-5 text-left">
                      <div className="flex justify-between border-b border-neutral-150 pb-2 mb-2">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase">Order Identity</span>
                        <span className="text-xs font-mono font-bold text-amber-700">{orderId}</span>
                      </div>
                      <div className="flex justify-between text-xs my-1">
                        <span className="text-neutral-500">Deliver To:</span>
                        <span className="font-semibold text-neutral-900">{deliveryName}</span>
                      </div>
                      <div className="flex justify-between text-xs my-1">
                        <span className="text-neutral-500">Contact Num:</span>
                        <span className="font-mono">{deliveryPhone}</span>
                      </div>
                      <div className="flex justify-between text-xs my-1">
                        <span className="text-neutral-500">Total Invoice:</span>
                        <span className="font-bold font-mono text-neutral-900">₹{grandTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-xs my-1">
                        <span className="text-neutral-500">Payment:</span>
                        <span className="font-semibold text-neutral-900 uppercase">{paymentOption === 'cod' ? 'Cash on Delivery' : 'Secure Online Uplink'}</span>
                      </div>
                    </div>

                    <p className="mt-5 text-[10px] text-neutral-400 font-mono leading-relaxed">
                      A tracking summary was messaged to your phone. Expected handoff inside 3 business days.
                    </p>

                    <button
                      onClick={handleResetCart}
                      className="mt-8 w-full rounded-xl bg-neutral-900 py-3.5 text-xs font-bold text-white hover:bg-neutral-800 transition"
                    >
                      Return To Boutique
                    </button>
                  </motion.div>
                ) : isCheckoutMode ? (
                  // STAGE 2: SHIPPING CHECKOUT DETAILS FORM
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="mb-5 bg-amber-50 rounded-xl p-4 border border-amber-200 text-xs text-amber-800 flex gap-2.5">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                      <div>
                        <strong className="font-semibold">Simulated Secure Checkout</strong>
                        <p className="mt-1 text-neutral-600 leading-normal">
                          Feel free to input testing values. No true payment gateways or credit cards will be billed.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                      {/* Name */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                          Recipient Full Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Shreya Sharma"
                          value={deliveryName}
                          onChange={(e) => setDeliveryName(e.target.value)}
                          className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-800 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                          Phone Number (+91)
                        </label>
                        <input
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          placeholder="Your 10-digit mobile number"
                          value={deliveryPhone}
                          onChange={(e) => setDeliveryPhone(e.target.value)}
                          className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-800 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Delivery Address */}
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                          Complete Address & PIN Code
                        </label>
                        <textarea
                          required
                          rows={3}
                          placeholder="House No, Street, Landmark, District, State & Pin"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-800 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Payment Toggle Box */}
                      <div className="border-t border-neutral-100 pt-4">
                        <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider mb-2.5">
                          Method of Settlement
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setPaymentOption('cod')}
                            className={`flex flex-col items-start p-3.5 rounded-xl border transition ${
                              paymentOption === 'cod'
                                ? 'border-amber-600 bg-amber-50/50 text-amber-850'
                                : 'border-neutral-200 hover:bg-neutral-50 text-neutral-600'
                            }`}
                          >
                            <Home className="h-4 w-4 mb-1.5" />
                            <span className="text-xs font-semibold">Cash On Delivery</span>
                            <span className="text-[9px] text-neutral-400 font-mono">No extra cost</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setPaymentOption('card')}
                            className={`flex flex-col items-start p-3.5 rounded-xl border transition ${
                              paymentOption === 'card'
                                ? 'border-amber-600 bg-amber-50/50 text-amber-850'
                                : 'border-neutral-200 hover:bg-neutral-50 text-neutral-600'
                            }`}
                          >
                            <CreditCard className="h-4 w-4 mb-1.5" />
                            <span className="text-xs font-semibold">UPLINK / Card Demo</span>
                            <span className="text-[9px] text-neutral-400 font-mono">Simulated portal</span>
                          </button>
                        </div>
                      </div>

                      {/* Order Summary list card */}
                      <div className="rounded-xl bg-neutral-50 border border-neutral-150 p-4 font-sans">
                        <h5 className="text-[10px] font-mono font-bold text-neutral-700 uppercase tracking-widest mb-1.5">
                          Final Verification
                        </h5>
                        <div className="flex justify-between text-xs my-1 text-neutral-600">
                          <span>Items ordered</span>
                          <span className="font-bold">{cartItems.length} Products</span>
                        </div>
                        <div className="flex justify-between text-xs my-1 text-neutral-600">
                          <span>Subtotal</span>
                          <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {discountAmount > 0 && (
                          <div className="flex justify-between text-xs my-1 text-emerald-600">
                            <span>Discount</span>
                            <span className="font-mono">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between border-t border-neutral-200 mt-2.5 pt-2.5 text-sm font-bold text-black font-sans">
                          <span>Grand Total</span>
                          <span className="font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      {/* Submit Trigger Actions */}
                      <div className="flex gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setIsCheckoutMode(false)}
                          className="flex-1 rounded-xl border border-neutral-200 py-3 text-xs font-bold text-neutral-700 hover:bg-neutral-50 transition"
                        >
                          Back To Bag
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 rounded-xl bg-amber-700 py-3 text-xs font-bold text-white hover:bg-amber-600 transition flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                              Placing Order...
                            </>
                          ) : (
                            <>
                              Confirm Purchase
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : cartItems.length === 0 ? (
                  // STANDARD EMPTY STATE
                  <div className="flex flex-col items-center justify-center text-center py-20">
                    <ShoppingBag className="h-12 w-12 text-neutral-300 stroke-[1.5] mb-4" />
                    <h5 className="font-sans text-sm font-bold text-neutral-800">Your bag is empty</h5>
                    <p className="text-xs text-neutral-500 mt-1 max-w-xs leading-normal">
                      Looks like you haven't added anything here yet. Step over to our catalog page to find beautiful designs.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 rounded-full bg-amber-750 hover:bg-amber-700 px-5 py-2.5 text-xs font-bold text-white select-none shadow"
                    >
                      Continue Window Shopping
                    </button>
                  </div>
                ) : (
                  // STAGE 1: CARD ITEMS RETAINED LIST
                  <div className="space-y-4">
                    {cartItems.map((item, index) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedSize}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-4 bg-neutral-50 border border-neutral-100 p-3.5 rounded-xl"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-16 w-16 rounded-lg object-cover object-center shrink-0 border border-neutral-150"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-neutral-900 truncate">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5 block">
                            Size: <span className="font-bold text-neutral-700">{item.selectedSize}</span>
                          </span>
                          <span className="text-[11px] font-semibold text-neutral-900 font-mono mt-1 block">
                            ₹{item.product.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                        {/* Adjust and delete buttons */}
                        <div className="flex flex-col items-end gap-2.5">
                          <button
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                            className="text-neutral-400 hover:text-red-500 p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          
                          <div className="flex items-center border border-neutral-200 rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                              className="px-1.5 py-0.5 text-neutral-500 hover:bg-neutral-50"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-mono font-bold px-2.5 text-neutral-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                              className="px-1.5 py-0.5 text-neutral-500 hover:bg-neutral-50"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Bottom Math Section (Only visible during list stage) */}
              {!isCheckoutMode && !isCompleted && cartItems.length > 0 && (
                <div className="border-t border-neutral-100 px-6 py-6 bg-neutral-50">
                  {/* Coupon Application Frame */}
                  <div className="mb-5">
                    <label className="block text-[10px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-2">
                      Coupon Promotion
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-3 h-3.5 w-3.5 text-neutral-400" />
                        <input
                          type="text"
                          placeholder="FESTIVE15 or WELCOME10"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="w-full rounded-xl border border-neutral-200 pl-9 pr-3 py-2 text-xs uppercase focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                      <button
                        onClick={handleApplyPromo}
                        className="rounded-xl border border-neutral-300 hover:border-black px-4 py-2 text-xs font-bold text-neutral-700 transition active:scale-95 whitespace-nowrap bg-white"
                      >
                        Apply
                      </button>
                    </div>

                    {/* Verification messages */}
                    {promoError && (
                      <p className="mt-1.5 text-[10px] text-red-600 font-mono flex items-center gap-1">
                        <AlertCircle className="h-3.w-3" /> {promoError}
                      </p>
                    )}
                    {promoSuccess && (
                      <p className="mt-1.5 text-[11px] text-emerald-600 font-semibold font-mono flex items-center gap-1 leading-normal">
                        <Sparkles className="h-3 w-3 animate-bounce" /> {promoSuccess}
                      </p>
                    )}
                  </div>

                  {/* Math breakdowns */}
                  <div className="space-y-1.5 font-sans text-xs text-neutral-600 border-b border-neutral-200 pb-4 mb-4">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="font-mono text-neutral-900 font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#047857] font-semibold bg-emerald-50 px-2 py-0.5 rounded-lg">
                        <span>Coupon Savings ({discountPercent}%)</span>
                        <span className="font-mono">- ₹{discountAmount.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Shipping Fee</span>
                      <span className="font-mono text-neutral-900 font-semibold">
                        {shippingCharge === 0 ? (
                          <span className="text-[#047857]">FREE SHIPPING</span>
                        ) : (
                          `₹${shippingCharge}`
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Grand total */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-sm font-bold text-neutral-900">Total Invoice</span>
                    <span className="text-xl font-black text-neutral-900 font-mono">
                      ₹{grandTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={handleStartCheckout}
                    className="group w-full flex items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-amber-700 transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    <span>Secure Checkout</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <div className="mt-3 flex items-center justify-center gap-1 text-[10px] text-neutral-500 select-none">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
                    <span>Safe Payment Guarantee • 100% Secure Encryptions</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
