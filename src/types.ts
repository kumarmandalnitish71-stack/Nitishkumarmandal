/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'Women' | 'Men' | 'Kids' | 'Kurtis' | 'Traditional' | 'Accessories';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
  sizes: string[];
  isNew?: boolean;
  isTrending?: boolean;
  isOffer?: boolean;
  discountLabel?: string;
  details: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'delivery' | 'returns' | 'payment';
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}
