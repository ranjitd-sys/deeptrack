import type { ImageMetadata } from 'astro';

import deepliteLogo from '../assets/brand/deeplite-logo.png';
import deepliteWordmark from '../assets/brand/deeplite-wordmark.png';
import devakLogo from '../assets/brand/devak-logo.png';
import shuddhiLogo from '../assets/brand/shuddhi-logo.png';

export type BrandSlug = 'deeplite' | 'devak' | 'shuddhi';

export interface Brand {
  slug: BrandSlug;
  name: string;
  positioning: string;
  tagline?: string;
  summary: string;
  story: string[];
  categories: string[];
  logo: ImageMetadata;
  logoAlt: string;
  accent: string;
  panel: string;
  hasCatalogueRange: boolean;
}

export const brands: Brand[] = [
  {
    slug: 'deeplite',
    name: 'Deeplite',
    positioning: 'Authentic Indian food products.',
    tagline: 'A Healthy Food, for a healthy mood',
    summary:
      'The flagship range of everyday Indian favourites — from khakhra and chikki to sweets, papad and puja oil.',
    story: [
      'Deeplite is the flagship food brand within the Deeplite Foods portfolio, created around familiar Indian recipes and everyday food occasions.',
      'The range brings together snack, sweet, pantry and puja essentials under one recognisable brand, with a consistent approach to quality and packaging.',
    ],
    categories: ['Khakhra', 'Sweets', 'Chikki', 'Papad', 'Puja Oil'],
    logo: deepliteWordmark,
    logoAlt: 'Deeplite Foods logo',
    accent: '#7b1f1f',
    panel: '#f5ead9',
    hasCatalogueRange: true,
  },
  {
    slug: 'devak',
    name: 'Devak',
    positioning: 'Premium quality foods for a better life.',
    summary:
      'A premium foods brand within the Deeplite Foods family, positioned around quality-led food choices and modern expectations.',
    story: [
      'Devak represents the group’s premium foods positioning: quality-led products for consumers who value a better everyday food experience.',
      'Product range information for Devak is being developed separately. For range, distribution and partnership enquiries, please contact the Deeplite Foods team.',
    ],
    categories: [],
    logo: devakLogo,
    logoAlt: 'Devak logo',
    accent: '#1d4e8b',
    panel: '#e8f0f6',
    hasCatalogueRange: false,
  },
  {
    slug: 'shuddhi',
    name: 'Shuddhi',
    positioning: 'Purity you can trust, tradition you can taste.',
    tagline: 'शुद्धता का विश्वास',
    summary:
      'A focused range built around desi ghee and the everyday Indian kitchen, presented with a clear emphasis on purity and tradition.',
    story: [
      'Shuddhi is positioned around purity and tradition, with a product identity rooted in the Indian kitchen.',
      'The brand’s catalogue range includes Shuddhi Desi Ghee in 100 ml, 200 ml, 500 ml and 1 litre jar formats.',
    ],
    categories: ['Ghee'],
    logo: shuddhiLogo,
    logoAlt: 'Shuddhi logo',
    accent: '#1b538f',
    panel: '#e6edf4',
    hasCatalogueRange: true,
  },
];

export const deepliteFullLogo = deepliteLogo;

export const getBrandBySlug = (slug: string): Brand | undefined =>
  brands.find((brand) => brand.slug === slug);
