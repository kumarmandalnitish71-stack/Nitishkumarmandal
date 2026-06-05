/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, FAQItem } from '../types';

export const PRODUCTS: Product[] = [
  // Kurtis Collection
  {
    id: 'k1',
    name: 'Elegance Ivory Handblock Printed Kurti',
    category: 'Kurtis',
    price: 1899,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop',
    description: 'Beautiful cream kurti adorned with traditional artisan handblock prints, crafted from breathable premium cotton. Perfect for daytime elegance and festive gatherings.',
    rating: 4.8,
    reviewsCount: 124,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
    isTrending: true,
    details: [
      '100% Breathable Premium Cotton',
      'Intricate Handblock Jaipur Printwork',
      'Comfort-focused regular fit silhouette',
      'Elegant 3/4 sleeves with decorative borders',
      'Care: Mild wash, iron low inside-out'
    ]
  },
  {
    id: 'k2',
    name: 'Royal Indigo Chikankari Kurti',
    category: 'Kurtis',
    price: 2299,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop',
    description: 'Impeccable handmade Chikankari embroidery straight from the hearts of native artisans on premium soft georgette fabric with a matching inner lining.',
    rating: 4.9,
    reviewsCount: 88,
    sizes: ['M', 'L', 'XL', 'XXL'],
    isTrending: true,
    isOffer: true,
    discountLabel: '23% OFF',
    details: [
      'Georgette body with high-quality comfortable inner slip',
      'Authentic Lucnkawi Chikankari thread embroidery',
      'Slightly A-line shape with delicate side slits',
      'Full wrist sleeves with scalloped cuffs',
      'Care: Dry Clean Recommended'
    ]
  },
  {
    id: 'k3',
    name: 'Mustard Yellow Floral Anarkali Kurti',
    category: 'Kurtis',
    price: 2699,
    image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop',
    description: 'Radiant yellow flared Anarkali style kurti with refreshing floral patterns and a handcrafted sequin border, giving a charming flowy gait.',
    rating: 4.7,
    reviewsCount: 95,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true,
    details: [
      'Soft rayon fabric with a gentle sheen',
      'Floor-sweeping flared silhouette (Anarkali cut)',
      'Handcrafted zari & sequined neckline detailing',
      'Comes with a matching organza dupatta border slip',
      'Care: Gentle machine wash, line dry in shade'
    ]
  },

  // Traditional Wear
  {
    id: 't1',
    name: 'Classic Banarasi Silk Saree',
    category: 'Traditional',
    price: 8499,
    originalPrice: 11999,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
    description: 'Woven with absolute perfection, this timeless Banarasi silk saree features intricate gold zari brocade work along the pallu, symbolizing pure heritage luxury.',
    rating: 5.0,
    reviewsCount: 42,
    sizes: ['Free Size'],
    isTrending: true,
    isOffer: true,
    discountLabel: '29% OFF',
    details: [
      'Pure Katan Silk with gold-dipped zari yarn',
      'Includes unstitched customized blouse piece (80cm)',
      'Traditional floral and paisley butta configurations',
      'Lustrous lightweight drape for ultimate comfort',
      'Care: Professional Dry Clean Only'
    ]
  },
  {
    id: 't2',
    name: 'Blush Pink Embellished Wedding Lehenga',
    category: 'Traditional',
    price: 15499,
    originalPrice: 19999,
    image: 'https://images.unsplash.com/photo-1594552072939-0894b41a5fc1?q=80&w=600&auto=format&fit=crop',
    description: 'An ethereal pastel blush lehenga set featuring fine thread embroidery, bugle beads, and a sheer netted dupatta with matching stone highlights.',
    rating: 4.9,
    reviewsCount: 19,
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    details: [
      'Premium Silk body lining with multi-tier tulle flared layers',
      'Densely embellished with resham and zardozi style highlights',
      'Choli features modern scoop back and padded cups',
      'Organza dupatta with heavy embroidered borders',
      'Care: Expert dry cleaning and keep wrapped in muslin store bags'
    ]
  },
  {
    id: 't3',
    name: 'Ivory Sovereign Designer Sherwani',
    category: 'Traditional',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1611601679655-7c8bc197f0c6?q=80&w=600&auto=format&fit=crop',
    description: 'Dignified ivory bandhgala structure sherwani with self-textured damask hand weaving, paired with matching churidar pajamas for a ceremonial statement.',
    rating: 4.8,
    reviewsCount: 31,
    sizes: ['M', 'L', 'XL', 'XXL'],
    isNew: true,
    details: [
      'Self-jacquard woven premium blend fabric',
      'Antiqued metallic buttons with dynamic gemstone center inlay',
      'Tailored crisp padded shoulders for elegant posture alignment',
      'Set includes: Top Sherwani jacket and elasticized slim pants',
      'Care: Premium dry cleaning only'
    ]
  },

  // Women's Fashion
  {
    id: 'w1',
    name: 'Sage Meadow Prairie Tiered Dress',
    category: 'Women',
    price: 3499,
    originalPrice: 4299,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
    description: 'Crafted from soft organic linen, this tiered midi dress highlights puff shoulders, a smocked back corset fit, and delicate lace pipings.',
    rating: 4.6,
    reviewsCount: 152,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isTrending: true,
    details: [
      '100% Certified Organic Linen',
      'Elastic smocked rear bodice adapting smoothly to body curves',
      'Hidden lateral zip enclosure system',
      'Functional hidden deep side hand pockets',
      'Care: Cold machine wash with similar tones'
    ]
  },
  {
    id: 'w2',
    name: 'Saffron Modern Belted Jumpsuit',
    category: 'Women',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop',
    description: 'Tailored perfectly for the contemporary workspace or chic dinners, featuring a wrapped V-front bust, wide cuffs, and a bold circular buckle belt.',
    rating: 4.5,
    reviewsCount: 74,
    sizes: ['S', 'M', 'L'],
    isOffer: true,
    discountLabel: 'New Season Edit',
    details: [
      'Mid-weight premium crepe weave with structured hold',
      'Flattering wide palazzo trouser cuts',
      'Comes with detachable adjustable fabric eyelet belt',
      'Breathable moisture-wicking synthetic yarn blend',
      'Care: Damp press or steam iron'
    ]
  },

  // Men's Fashion
  {
    id: 'm1',
    name: 'Breeze Resort Linen Casual Shirt',
    category: 'Men',
    price: 1999,
    originalPrice: 2799,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop',
    description: 'Ultra-lightweight premium Italian linen casual shirt with a relaxed band collar, suited exquisitely for warm tropical escapes and casual workdays.',
    rating: 4.7,
    reviewsCount: 210,
    sizes: ['M', 'L', 'XL', 'XXL'],
    isTrending: true,
    isOffer: true,
    discountLabel: '28% OFF',
    details: [
      '70% Pure Linen, 30% Egyptian Long-Staple Cotton',
      'Elegant Mandarin chest band collar',
      'Authentic biodegradable coconut shell button trims',
      'Tailored curve hem suitable for tucking or untucking',
      'Care: Wash normal, shake damp to reduce creases before hanging'
    ]
  },
  {
    id: 'm2',
    name: 'Urban Slate Tailored Utility Chinos',
    category: 'Men',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop',
    description: 'Comfort-stretch luxury cotton twill weave active chinos. Delivers timeless slim tapered modern lines alongside all-day mobility.',
    rating: 4.8,
    reviewsCount: 340,
    sizes: ['30', '32', '34', '36'],
    details: [
      '98% Cotton Twill, 2% High-Response Elastane',
      'Signature hidden coin pocket under front waistband',
      'Smooth premium YKK button/zipper security',
      'Silicon-grip interior waist lining to keep shirts tucked',
      'Care: Machine wash warm'
    ]
  },

  // Kids' Fashion
  {
    id: 'kd1',
    name: 'Joyful Blossom Cotton Toddler Set',
    category: 'Kids',
    price: 1299,
    originalPrice: 1799,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop',
    description: 'A charming duo of printed floral lightweight tunic top with soft, fully-elasticized knit shorts, promising dynamic comfort for play hours.',
    rating: 4.7,
    reviewsCount: 56,
    sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    isNew: true,
    details: [
      '100% hypoallergenic combed cotton',
      'Flat-locked soft interior seams to prevent skin friction',
      'Snug adjustable elastic waistband shorts',
      'Non-toxic organic direct-to-garment plant dyes',
      'Care: Inside-out cold cycle wash'
    ]
  },

  // Accessories
  {
    id: 'a1',
    name: 'Vintage Sterling Silver Jhumka Earrings',
    category: 'Accessories',
    price: 999,
    originalPrice: 1499,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
    description: 'Oxidized solid sterling silver chandelier earrings with beautiful hanging bead drop clusters and classical floral engraved motif discs.',
    rating: 4.9,
    reviewsCount: 162,
    sizes: ['One Size'],
    isTrending: true,
    isOffer: true,
    discountLabel: 'BESTSELLER',
    details: [
      '925 Hallmarked Oxidized Sterling Silver base',
      'Lightweight frame design balancing all-day comfortable wear',
      'Handcrafted antique push-back pin closures',
      'Nickel-free and lead-free hypo-allergic rating',
      'Care: Wipe with silver-polishing cloth, store in dry airtight bags'
    ]
  },
  {
    id: 'a2',
    name: 'Handcrafted Embossed Leather Clutch',
    category: 'Accessories',
    price: 1699,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop',
    description: 'Rich full-grain tan leather compact envelope clutch detailed with floral mandala hand-embossing and modular brass linked shoulder chain.',
    rating: 4.8,
    reviewsCount: 68,
    sizes: ['One Size'],
    details: [
      'Vegetable-tanned full grain cowhide leather',
      'Hand-burnished wax finish borders for aged patina',
      'Polished brass sturdy secure snap lock enclosure',
      'Double slot inner cards layout with satin sleeve division',
      'Care: Use leather conditioner occasionally'
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Shreya Sharma',
    rating: 5,
    date: 'May 18, 2026',
    comment: 'The Indigo Chikankari Kurti is absolutely divine! The fabric is incredibly soft and the embroidery is authentic and intricate. Will definitely order again!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    verified: true
  },
  {
    id: 'r2',
    name: 'Rahul Verma',
    rating: 5,
    date: 'May 24, 2026',
    comment: 'I bought the Ivory Designer Sherwani for my engagement ceremony. The fit was crisp, and the texture stands out beautifully. Received countless compliments!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    verified: true
  },
  {
    id: 'r3',
    name: 'Aisha Patel',
    rating: 4,
    date: 'June 01, 2026',
    comment: 'Ordered the Banarasi Silk Saree for my mother. The gold zari brocade is stunningly radiant. Only minor drawback is it is a bit heavy, which speaks of its genuine silk weight!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
    verified: true
  },
  {
    id: 'r4',
    name: 'Vikram Singh',
    rating: 5,
    date: 'June 02, 2026',
    comment: 'The Resort Linen Shirt has become my ultimate favorite casual shirt. It keeps me incredibly cool in the peak summer hear. Quality stitching and durable buttons!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'What are your delivery timelines and rates?',
    answer: 'We provide free express shipping on all domestic orders across India. Metro cities usually receive deliveries within 2 to 4 business days. Other states and regions are delivered within 4 to 7 business days. A tracking ID is shared via SMS and email as soon as your shipment is dispatched.',
    category: 'delivery'
  },
  {
    id: 'f2',
    question: 'What is your returns and exchange policy?',
    answer: 'We offer a hassle-free, no-questions-asked return and exchange policy within 14 days from the date of delivery. All returned garments must be unworn, unwashed, and bear original tags and packaging intact. You can request a return directly via your client portal or email our care team to schedule a free doorstep pickup.',
    category: 'returns'
  },
  {
    id: 'f3',
    question: 'Which payment methods do you support?',
    answer: 'We secure your checkouts via 128-bit encryption supporting all major methods: UPI (GooglePay, PhonePe, Paytm), Credit & Debit Cards (Visa, Mastercard, RuPay, Amex), Secure Netbanking, and Cash on Delivery (COD) with zero additional handling charges.',
    category: 'payment'
  },
  {
    id: 'f4',
    question: 'Do you offer size customization for Kurtis and Traditional Wear?',
    answer: 'Yes! Most of our traditional wear including our customized Kurtis and Lehengas are designed with friendly 2-inch side margin piping to enable minor custom tailoring. You can specify standard sizes, and use our side drapes for personalized touch alignments.',
    category: 'returns'
  }
];

export const GALLERY_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1561053720-76cd73ff22c3?q=80&w=800&auto=format&fit=crop',
    title: 'Store Front Entrance',
    tag: 'Store Photo'
  },
  {
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
    title: 'Modern Retail Exhibit',
    tag: 'Store Photo'
  },
  {
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    title: 'Premium Festive Apparel Showcase',
    tag: 'Product Photo'
  },
  {
    url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop',
    title: 'Heritage Textile Styling',
    tag: 'Product Photo'
  },
  {
    url: 'https://images.unsplash.com/photo-1441984969893-c53459746e7f?q=80&w=800&auto=format&fit=crop',
    title: 'Apparel Design Atelier',
    tag: 'Store Photo'
  },
  {
    url: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop',
    title: 'Bespoke Curations',
    tag: 'Product Photo'
  }
];
