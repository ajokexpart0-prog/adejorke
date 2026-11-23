export type ProductType = 'Wig' | 'Bundle';

export type HairTierId = 'blend' | 'low-grade' | 'human-100';

export type StyleId =
  | 'pixie-curls'
  | 'straight'
  | 'bouncing'
  | 'bone-straight'
  | 'skull-cap'
  | 'blonde'
  | 'fringe-bob'
  | 'blunt-bob'
  | 'blunt-cut';

export interface HairTierConfig {
  id: HairTierId;
  label: string;
  shortLabel: string;
  badgeText: string;
  basePriceAt10: number;
  incrementPer2Inches: number;
  priceAt20: number;
  description: string;
  highlights: string[];
}

export interface StyleSectionConfig {
  id: StyleId;
  name: string;
  description: string;
  featuredImage: string | null;
}

export interface ProductItem {
  id: string;
  styleId: StyleId;
  styleName: string;
  title: string;
  subtitle: string;
  featuredTier: HairTierId;
  supportedTypes: ProductType[];
  image: string | null;
  imageAlt: string;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  styleTag: string;
  src: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  quote: string;
}

/**
 * ============================================================================
 * EDITABLE STOREFRONT DATA & PRICING CONFIGURATION
 * Update prices, options, styles, products, contact info, or reviews below.
 * ============================================================================
 */
export const STORE_CONFIG = {
  brandName: 'Adejorke Beauty Lounge',
  tagline: 'Hair that makes you glow.',
  whatsappNumber: '2349079077610',
  phoneDisplay: '09161959398',
  phoneHref: 'tel:09161959398',
  email: 'ajokexpart0@gmail.com',
  locationNote: 'Shipping from Ikotun Egbe, Lagos · Nationwide Delivery across Nigeria',
  heroImage: '/assets/aistudio/e80a6926-6a73-4b4e-a3f9-c2f72eacdba8_25c3ba87.jpg',
  heroImageAlt: 'Model wearing long honey-blonde wavy wig at Adejorke Beauty Lounge',
};

export const PRODUCT_OPTIONS = {
  productTypes: ['Wig', 'Bundle'] as ProductType[],
  lengths: [10, 12, 14, 16, 18, 20] as const,
  colors: [
    'Black',
    'Wine',
    'Gold',
    'Brown',
    'Blonde',
    'Other (tell us on WhatsApp)',
  ] as const,
  minStartingPrice: 30000,
};

/**
 * PRICING SCHEDULE (in Nigerian Naira)
 * - Hair Blend: ₦30,000 at 10" up to ₦55,000 at 20" (₦5,000 per 2-inch step / ₦2,500 per inch)
 * - Human Hair (Low Grade): ₦40,000 at 10" up to ₦70,000 at 20" (₦6,000 per 2-inch step / ₦3,000 per inch)
 * - 100% Human Hair: ₦50,000 at 10" up to ₦85,000 at 20" (₦7,000 per 2-inch step / ₦3,500 per inch)
 */
export const HAIR_TIERS: HairTierConfig[] = [
  {
    id: 'human-100',
    label: '100% Human Hair',
    shortLabel: '100% Human Hair',
    badgeText: '100% Human Hair',
    basePriceAt10: 50000,
    incrementPer2Inches: 7000,
    priceAt20: 85000,
    description: 'Our best quality. Softest, longest lasting and most natural.',
    highlights: [
      'Silky cuticle-aligned strands with natural movement',
      'Can be flat-ironed, curled, and restyled effortlessly',
      'Long-lasting investment for brides and everyday luxury',
    ],
  },
  {
    id: 'low-grade',
    label: 'Human Hair (Low Grade)',
    shortLabel: 'Human Hair Low Grade',
    badgeText: 'Human Hair (Low Grade)',
    basePriceAt10: 40000,
    incrementPer2Inches: 6000,
    priceAt20: 70000,
    description:
      'About 80% human hair — great value with a natural look.',
    highlights: [
      'Balanced 80% human hair blend for realistic luster',
      'Full volume from root to tip with low shedding',
      'Popular choice for bridesmaids and everyday slay',
    ],
  },
  {
    id: 'blend',
    label: 'Hair Blend',
    shortLabel: 'Hair Blend',
    badgeText: 'Hair Blend',
    basePriceAt10: 30000,
    incrementPer2Inches: 5000,
    priceAt20: 55000,
    description: 'The most affordable option, trendy and easy to style.',
    highlights: [
      'Lightweight, pre-styled texture ready to wear out of the box',
      'Budget-friendly prices starting from ₦30,000',
      'Great for resellers, students, and quick glam switches',
    ],
  },
];

export const STYLES: StyleSectionConfig[] = [
  {
    id: 'pixie-curls',
    name: 'Pixie Curls',
    description:
      'Chic, cropped, and full of bounce. Effortless short curls that frame your face and keep you glowing all day.',
    featuredImage: '/src/assets/images/pixie_curls_melanin_black_1795390815524.jpg',
  },
  {
    id: 'straight',
    name: 'Straight',
    description:
      'Silky, flowing strands with a natural sheen—sleek enough for the boardroom and soft enough for date night.',
    featuredImage: '/assets/aistudio/70b296a2-9e82-402c-a6fe-007df58afc0b_7644b72a.jpg',
  },
  {
    id: 'bouncing',
    name: 'Bouncing',
    description:
      'Voluminous spiral waves and rich body curls that spring back with every step you take.',
    featuredImage: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_6.30.04_PM_79dcd94c.jpeg',
  },
  {
    id: 'bone-straight',
    name: 'Bone Straight',
    description:
      'Glass-smooth, ultra-sleek tresses with zero frizz and mirror-like shine from root to tip.',
    featuredImage: '/src/assets/images/bone_straight_melanin_royal_1795390815397.jpg',
  },
  {
    id: 'skull-cap',
    name: 'Skull Cap',
    description:
      'Sleek, close-fitting glueless skull cap beauty—attractive contoured side-swoop finish with effortless slip-on comfort.',
    featuredImage: '/src/assets/images/real_skull_cap_black_1795391752600.jpg',
  },
  {
    id: 'blonde',
    name: 'Blonde',
    description:
      'Sun-kissed honey and rooted blonde shades crafted to turn heads and flatter melanated skin tones.',
    featuredImage: '/assets/aistudio/d95b5783-cff2-439a-aa44-578b5891b829_fe56f251.jpg',
  },
  {
    id: 'fringe-bob',
    name: 'Fringe Bob',
    description:
      'Face-framing full bangs paired with a sharp, sleek bob silhouette for instant everyday glamour.',
    featuredImage: '/assets/aistudio/4082ebea-9ceb-47a8-b41f-5d07d70030aa_ccde8d8d.jpg',
  },
  {
    id: 'blunt-bob',
    name: 'Blunt Bob',
    description:
      'Short chin-to-neck bob with razor-sharp even ends and full density for that timeless rich-auntie glow.',
    featuredImage: '/src/assets/images/blunt_blonde_melanin_1795390816881.jpg',
  },
  {
    id: 'blunt-cut',
    name: 'Blunt Cut',
    description:
      'Sleek straight tresses sliced dead-even straight across the bottom for a bold, thick blunt-cut hemline.',
    featuredImage: '/src/assets/images/blunt_black_melanin_1795390814874.jpg',
  },
];

export const PRODUCTS: ProductItem[] = [
  // Pixie Curls
  {
    id: 'pixie-curls-signature',
    styleId: 'pixie-curls',
    styleName: 'Pixie Curls',
    title: 'Signature Pixie Curls Unit',
    subtitle: 'Soft defined short black curls with bouncy volume and effortless everyday slay.',
    featuredTier: 'blend',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/pixie_curls_melanin_black_1795390815524.jpg',
    imageAlt: 'Glamorous mannequin bust wearing short glossy black curly pixie cut wig',
  },
  {
    id: 'pixie-curls-luxury',
    styleId: 'pixie-curls',
    styleName: 'Pixie Curls',
    title: 'Bridal & Glam Pixie Curls',
    subtitle: 'Ultra-soft tapered espresso-brown curls that stay defined and lightweight.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/pixie_curls_melanin_brown_1795390814976.jpg',
    imageAlt: 'Glamorous mannequin bust wearing rich brown tapered curly pixie wig',
  },

  // Straight
  {
    id: 'straight-silky-black',
    styleId: 'straight',
    styleName: 'Straight',
    title: 'Silky Flow Straight',
    subtitle: 'Soft, brushable strands with natural lustre and full ends.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/assets/aistudio/70b296a2-9e82-402c-a6fe-007df58afc0b_7644b72a.jpg',
    imageAlt: 'Long glossy black silky hair wig on mannequin',
  },
  {
    id: 'straight-everyday',
    styleId: 'straight',
    styleName: 'Straight',
    title: 'Everyday Straight Bundles & Wig',
    subtitle: 'Sleek everyday straight hair available as silky weft bundles or a custom wig.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/straight_everyday_bundles_1795390179731.jpg',
    imageAlt: 'Three silky black straight hair bundles tied with blush ribbon',
  },

  // Bouncing
  {
    id: 'bouncing-chocolate-waves',
    styleId: 'bouncing',
    styleName: 'Bouncing',
    title: 'Chocolate Bouncing Waves',
    subtitle: 'Rich warm brown spiral curls with full 360-degree volume.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_6.30.04_PM_79dcd94c.jpeg',
    imageAlt: 'Front and back view of rich brown bouncing waves wig',
  },
  {
    id: 'bouncing-jet-black',
    styleId: 'bouncing',
    styleName: 'Bouncing',
    title: 'Jet Black Bouncing Curls',
    subtitle: 'Lively body waves with soft touchable curls that hold all week.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/assets/aistudio/5fd30b59-ba91-47e1-b329-6ed51ab2a467_db031173.jpg',
    imageAlt: 'Medium black bouncing curls wig with side part',
  },

  // Bone Straight
  {
    id: 'bone-straight-royal',
    styleId: 'bone-straight',
    styleName: 'Bone Straight',
    title: 'Royal Bone Straight',
    subtitle: 'Pin-straight luxury hair that glides effortlessly through your fingers.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/bone_straight_melanin_royal_1795390815397.jpg',
    imageAlt: 'Glamorous mannequin bust wearing sleek 20-inch jet black bone straight frontal wig',
  },
  {
    id: 'bone-straight-value',
    styleId: 'bone-straight',
    styleName: 'Bone Straight',
    title: 'Classic Bone Straight',
    subtitle: 'Sleek, tangle-free finish for everyday elegance and resellers.',
    featuredTier: 'blend',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/bone_straight_bundles_1795390179844.jpg',
    imageAlt: 'Thick silky bone straight espresso-black hair bundles',
  },

  // Skull Cap
  {
    id: 'skull-cap-glueless',
    styleId: 'skull-cap',
    styleName: 'Skull Cap',
    title: 'Sleek Jet Black Skull Cap',
    subtitle: 'Attractive contoured glueless skull cap with a glossy molded side-swoop finish.',
    featuredTier: 'blend',
    supportedTypes: ['Wig'],
    image: '/src/assets/images/real_skull_cap_black_1795391752600.jpg',
    imageAlt: 'Glamorous mannequin bust wearing sleek cropped jet-black molded skull cap wig',
  },
  {
    id: 'skull-cap-human',
    styleId: 'skull-cap',
    styleName: 'Skull Cap',
    title: 'Chocolate Swoop Skull Cap',
    subtitle: 'Rich espresso-brown fitted skull cap designed for chic, slip-on everyday beauty.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig'],
    image: '/src/assets/images/real_skull_cap_chocolate_1795391752524.jpg',
    imageAlt: 'Glamorous mannequin bust wearing chocolate-brown fitted side-swoop skull cap wig',
  },

  // Blonde
  {
    id: 'blonde-rooted-bob',
    styleId: 'blonde',
    styleName: 'Blonde',
    title: 'Dark-Rooted Honey Blonde',
    subtitle: 'Seamless dark roots melting into radiant golden blonde.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/assets/aistudio/d95b5783-cff2-439a-aa44-578b5891b829_fe56f251.jpg',
    imageAlt: 'Blonde bob wig with dark roots on mannequin',
  },
  {
    id: 'blonde-glow-waves',
    styleId: 'blonde',
    styleName: 'Blonde',
    title: 'Golden Glow Blonde Waves',
    subtitle: 'Long luminous honey-blonde waves tailored for bridal showers and glow-ups.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/blonde_waves_melanin_clean_1795390851217.jpg',
    imageAlt: 'Glamorous mannequin bust wearing long honey-blonde wavy lace wig',
  },

  // Fringe Bob
  {
    id: 'fringe-bob-sleek',
    styleId: 'fringe-bob',
    styleName: 'Fringe Bob',
    title: 'Sleek Black Fringe Bob',
    subtitle: 'Precision-cut bangs with silky chin-to-shoulder sleekness.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig'],
    image: '/assets/aistudio/4082ebea-9ceb-47a8-b41f-5d07d70030aa_ccde8d8d.jpg',
    imageAlt: 'Sleek black fringe bob wig with full bangs on mannequin',
  },
  {
    id: 'fringe-bob-everyday',
    styleId: 'fringe-bob',
    styleName: 'Fringe Bob',
    title: 'Wine Chic Fringe Bob',
    subtitle: 'Playful deep wine fringe unit—zero lace glue needed, instant slay.',
    featuredTier: 'blend',
    supportedTypes: ['Wig'],
    image: '/src/assets/images/fringe_bob_melanin_wine_1795390814560.jpg',
    imageAlt: 'Glamorous mannequin bust wearing deep burgundy wine sleek fringe bob wig',
  },

  // Blunt Bob
  {
    id: 'blunt-bob-blonde',
    styleId: 'blunt-bob',
    styleName: 'Blunt Bob',
    title: 'Golden Blonde Blunt Bob',
    subtitle: 'Short jaw-length bob with crisp, razor-even blunt ends in radiant golden blonde.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/blunt_blonde_melanin_1795390816881.jpg',
    imageAlt: 'Glamorous mannequin bust wearing short golden blonde razor-sharp blunt bob wig',
  },
  {
    id: 'blunt-bob-chinese-bone-straight',
    styleId: 'blunt-bob',
    styleName: 'Chinese Bone Straight',
    title: 'Chinese Bone Straight',
    subtitle: 'Ultra-sleek, glossy jet-black Chinese bone straight unit with mirror shine and clean straight ends.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/chinese_bone_straight_melanin_1795393084617.jpg',
    imageAlt: 'Glamorous mannequin bust wearing sleek glossy jet-black Chinese bone straight wig',
  },

  // Blunt Cut
  {
    id: 'blunt-cut-classic-black',
    styleId: 'blunt-cut',
    styleName: 'Blunt Cut',
    title: 'Classic Jet Black Blunt Cut',
    subtitle: 'Thick, razor-straight jet-black blunt cut hemline that swings smoothly with every turn.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/blunt_black_melanin_1795390814874.jpg',
    imageAlt: 'Glamorous mannequin bust wearing jet-black center-part Classic Jet Black Blunt Cut wig',
  },
  {
    id: 'blunt-cut-brown',
    styleId: 'blunt-cut',
    styleName: 'Blunt Cut',
    title: 'Chestnut Brown Blunt Cut',
    subtitle: 'Full, heavy straight-across blunt cut in rich warm chestnut brown—sleek from root to tip.',
    featuredTier: 'low-grade',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/long_blunt_cut_brown_1795391753322.jpg',
    imageAlt: 'Glamorous mannequin bust wearing long chestnut-brown straight blunt-cut wig',
  },
  {
    id: 'blunt-cut-ponytail',
    styleId: 'blunt-cut',
    styleName: 'Ponytail',
    title: 'Luxury Sleek Ponytail',
    subtitle: 'Glamorous high-wrap jet-black ponytail with a sleek slicked crown and flowing silky waves.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/src/assets/images/sleek_ponytail_melanin_1795393085286.jpg',
    imageAlt: 'Glamorous mannequin bust wearing sleek high jet-black wrap ponytail',
  },
  {
    id: 'blunt-cut-curly-frontal',
    styleId: 'blunt-cut',
    styleName: '100% Human Hair Frontal',
    title: '100% Human Hair Curly Frontal',
    subtitle: 'Full-density bouncy curls with a seamless 100% human hair HD lace frontal and natural center part.',
    featuredTier: 'human-100',
    supportedTypes: ['Wig', 'Bundle'],
    image: '/assets/aistudio/abd13abd-7881-4b7c-a8e1-99ed3f8404f3_9e8df680.jpg',
    imageAlt: '100% human hair curly lace frontal wig with center part on mannequin bust',
  },
];

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'vid-fringe-duo',
    title: 'Long Sleek Fringe Showcase',
    styleTag: 'Fringe Bob',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-12_at_2.30.45_PM_1c86ca63.mp4',
  },
  {
    id: 'vid-blonde-bob',
    title: 'Blonde Blunt Cut Comb-Through',
    styleTag: 'Blonde',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-11_at_6.29.12_PM_76a3872d.mp4',
  },
  {
    id: 'vid-bouncing-curls',
    title: 'Full Volume Kinky Curly Bounce',
    styleTag: 'Bouncing',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-21_at_6.10.43_PM_865718ce.mp4',
  },
  {
    id: 'vid-blunt-movement',
    title: 'Silky Blunt Bob in Motion',
    styleTag: 'Blunt Bob',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-18_at_9.41.08_PM_789600da.mp4',
  },
  {
    id: 'vid-headband-bounce',
    title: 'Bouncy Curly Headband Unit',
    styleTag: 'Bouncing',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-18_at_9.39.59_PM_8aac89a3.mp4',
  },
  {
    id: 'vid-pixie-restock',
    title: 'Pixie Fringe Glam Vibe',
    styleTag: 'Pixie Curls',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-19_at_6.29.05_PM_a9848d40.mp4',
  },
  {
    id: 'vid-blunt-bob-live',
    title: 'Sharp Classic Blunt Bob',
    styleTag: 'Blunt Bob',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-19_at_7.07.22_PM_757432a5.mp4',
  },
  {
    id: 'vid-blonde-bundles',
    title: 'Blonde Wig & Bundles Set',
    styleTag: 'Blonde',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-13_at_7.23.32_AM_5ce9d6ec.mp4',
  },
  {
    id: 'vid-bundles-gloss',
    title: 'Glossy Straight Hair Bundles',
    styleTag: 'Bone Straight',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-13_at_3.07.56_PM_dada8eb2.mp4',
  },
  {
    id: 'vid-skull-cap',
    title: 'Sleek Throw-On Skull Cap',
    styleTag: 'Skull Cap',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-20_at_4.47.52_PM_33dcc1d0.mp4',
  },
  {
    id: 'vid-bridal-updo',
    title: 'Bridal Curls & Ponytail Glam',
    styleTag: 'Bouncing',
    src: '/assets/aistudio/WhatsApp_Video_2026-11-20_at_11.16.08_PM__2__8d2740cc.mp4',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-elizabeth',
    name: 'Elizabeth',
    rating: 5,
    quote:
      "I absolutely love my hair. The quality is amazing, soft, beautiful and exactly what I wanted. Adejorke Beauty Lounge never disappoints. I'll definitely be ordering again.",
  },
  {
    id: 'rev-pricilian',
    name: 'Pricilian',
    rating: 5,
    quote:
      "Excellent customer service. The hair is beautiful, full and worth every penny. I'm so happy with my purchase. Highly recommended.",
  },
  {
    id: 'rev-debby',
    name: 'Debby',
    rating: 5,
    quote:
      "I'm really impressed with the quality of the hair. It looks so natural, feels soft and is absolutely gorgeous. Thank you, Adejorke Beauty Lounge.",
  },
  {
    id: 'rev-endurance',
    name: 'Endurance',
    rating: 5,
    quote:
      'Adejorke Beauty Lounge is definitely a place to get beautiful hair. Amazing products, lovely service and affordable prices. I love everything about my experience.',
  },
];

/**
 * Helper functions for live pricing and formatting
 */
export function getTierById(tierId: HairTierId): HairTierConfig {
  const found = HAIR_TIERS.find((t) => t.id === tierId);
  return found || HAIR_TIERS[0];
}

export function calculateHairPrice(tierId: HairTierId, lengthInches: number): number {
  const tier = getTierById(tierId);
  const stepsAbove10 = Math.max(0, (lengthInches - 10) / 2);
  return tier.basePriceAt10 + stepsAbove10 * tier.incrementPer2Inches;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
