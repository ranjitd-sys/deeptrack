import type { ImageMetadata } from 'astro';

import khakhraCholafali from '../assets/products/khakhra-cholafali.png';
import khakhraJeera from '../assets/products/khakhra-jeera.png';
import khakhraMasalaMunch from '../assets/products/khakhra-masala-munch.png';
import khakhraRichMethi from '../assets/products/khakhra-rich-methi.png';
import khakhraPlain from '../assets/products/khakhra-plain.png';
import khakhraShahiAachar from '../assets/products/khakhra-shahi-aachar.png';
import khakhraClassicPaniPuri from '../assets/products/khakhra-classic-pani-puri.png';
import khakhraCheezyCheese from '../assets/products/khakhra-cheezy-cheese.png';

import soanPapdiPlain from '../assets/products/soan-papdi-plain.png';
import soanPapdiMango from '../assets/products/soan-papdi-mango.png';
import soanPapdiChocolate from '../assets/products/soan-papdi-chocolate.png';
import soanPapdiOrange from '../assets/products/soan-papdi-orange.png';
import soan190Plain from '../assets/products/soan-papdi-190-plain.png';
import soan190Mango from '../assets/products/soan-papdi-190-mango.png';
import soan190Chocolate from '../assets/products/soan-papdi-190-chocolate.png';
import soan190Orange from '../assets/products/soan-papdi-190-orange.png';
import soanRs5Plain from '../assets/products/soan-papdi-rs5-plain.png';
import soanRs5Orange from '../assets/products/soan-papdi-rs5-orange.png';

import rasogulla15l from '../assets/products/rasogulla-15l.png';
import rasogulla1l from '../assets/products/rasogulla-1l.png';
import rasogulla750g from '../assets/products/rasogulla-750g.png';
import rasogulla500g from '../assets/products/rasogulla-500g.png';
import gulabJamun15l from '../assets/products/gulab-jamun-15l.png';
import gulabJamun1l from '../assets/products/gulab-jamun-1l.png';
import gulabJamun750g from '../assets/products/gulab-jamun-750g.png';
import gulabJamun500g from '../assets/products/gulab-jamun-500g.png';

import ghee1lYellow from '../assets/products/ghee-1l-yellow.png';
import ghee500mlYellow from '../assets/products/ghee-500ml-yellow.png';
import ghee200mlYellow from '../assets/products/ghee-200ml-yellow.png';
import ghee1lWhite from '../assets/products/ghee-1l-white.png';
import ghee500mlWhite from '../assets/products/ghee-500ml-white.png';
import ghee200mlWhite from '../assets/products/ghee-200ml-white.png';
import ghee100mlWhite from '../assets/products/ghee-100ml-white.png';

import peanutButterChikkiRs5 from '../assets/products/peanut-butter-chikki-rs5.png';
import peanutButterChikkiRs10 from '../assets/products/peanut-butter-chikki-rs10.png';
import peanutChikkiRs5 from '../assets/products/peanut-chikki-rs5.png';
import peanutChikkiRs10 from '../assets/products/peanut-chikki-rs10.png';

import udad30 from '../assets/products/udad-papad-30g.png';
import udad60 from '../assets/products/udad-papad-60g.png';
import udad200 from '../assets/products/udad-papad-200g.png';
import udad500 from '../assets/products/udad-papad-500g.png';
import moong30 from '../assets/products/moong-papad-30g.png';
import moong60 from '../assets/products/moong-papad-60g.png';
import moong200 from '../assets/products/moong-papad-200g.png';
import moong500 from '../assets/products/moong-papad-500g.png';

import pujaOil180 from '../assets/products/puja-oil-180ml.png';
import pujaOil450 from '../assets/products/puja-oil-450ml.png';
import pujaOil900 from '../assets/products/puja-oil-900ml.png';

export type CategorySlug = 'khakhra' | 'sweets' | 'ghee' | 'chikki' | 'papad' | 'puja-oil';
export type BrandSlug = 'deeplite' | 'devak' | 'shuddhi';

export interface ProductImage {
  label: string;
  image: ImageMetadata;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  brand: BrandSlug;
  summary: string;
  description: string;
  variants: string[];
  packSizes: string[];
  formatNote?: string;
  image: ImageMetadata;
  imageAlt: string;
  images: ProductImage[];
  featured?: boolean;
}

const khakhraImages: ProductImage[] = [
  { label: 'Cholafali', image: khakhraCholafali, alt: 'Deeplite Cholafali Khakhra 200 g pack' },
  { label: 'Jeera', image: khakhraJeera, alt: 'Deeplite Jeera Khakhra 200 g pack' },
  { label: 'Masala Munch', image: khakhraMasalaMunch, alt: 'Deeplite Masala Munch Khakhra 200 g pack' },
  { label: 'Rich Methi', image: khakhraRichMethi, alt: 'Deeplite Rich Methi Khakhra 200 g pack' },
  { label: 'Plain', image: khakhraPlain, alt: 'Deeplite Plain Khakhra 200 g pack' },
  { label: 'Shahi Aachar', image: khakhraShahiAachar, alt: 'Deeplite Shahi Aachar Khakhra 200 g pack' },
  {
    label: 'Classic Pani Puri',
    image: khakhraClassicPaniPuri,
    alt: 'Deeplite Classic Pani Puri Khakhra 200 g pack',
  },
  { label: 'Cheezy Cheese', image: khakhraCheezyCheese, alt: 'Deeplite Cheezy Cheese Khakhra 200 g pack' },
];

export const products: Product[] = [
  {
    slug: 'khakhra',
    name: 'Khakhra',
    category: 'khakhra',
    brand: 'deeplite',
    summary: 'Eight savoury khakhra flavours in 200 g packs.',
    description:
      'A range of crisp, savoury Indian flatbreads in eight flavours. Each variant is presented in a 200 g pack for everyday retail and in-home snacking.',
    variants: [
      'Cholafali',
      'Jeera',
      'Masala Munch',
      'Rich Methi',
      'Plain',
      'Shahi Aachar',
      'Classic Pani Puri',
      'Cheezy Cheese',
    ],
    packSizes: ['200 g'],
    image: khakhraMasalaMunch,
    imageAlt: 'Deeplite Masala Munch Khakhra 200 g pack',
    images: khakhraImages,
    featured: true,
  },
  {
    slug: 'soan-papdi',
    name: 'Soan Papdi',
    category: 'sweets',
    brand: 'deeplite',
    summary: 'Traditional soan papdi in four flavours and multiple pack formats.',
    description:
      'A traditional Indian sweet in Plain, Mango, Chocolate and Orange flavours. The range is shown in 250 g boxes, 190 g packs and ₹5 pack formats.',
    variants: ['Plain', 'Mango', 'Chocolate', 'Orange'],
    packSizes: ['250 g', '190 g', '₹5 pack'],
    formatNote: 'The smaller 190 g and ₹5 formats are shown in the supplied catalogue.',
    image: soanPapdiPlain,
    imageAlt: 'Deeplite Soan Papdi Plain 250 g box',
    images: [
      { label: 'Plain · 250 g', image: soanPapdiPlain, alt: 'Deeplite Soan Papdi Plain 250 g box' },
      { label: 'Mango · 250 g', image: soanPapdiMango, alt: 'Deeplite Soan Papdi Mango 250 g box' },
      { label: 'Chocolate · 250 g', image: soanPapdiChocolate, alt: 'Deeplite Soan Papdi Chocolate 250 g box' },
      { label: 'Orange · 250 g', image: soanPapdiOrange, alt: 'Deeplite Soan Papdi Orange 250 g box' },
      { label: 'Plain · 190 g', image: soan190Plain, alt: 'Deeplite Soan Papdi Plain 190 g pack' },
      { label: 'Mango · 190 g', image: soan190Mango, alt: 'Deeplite Soan Papdi Mango 190 g pack' },
      {
        label: 'Chocolate · 190 g',
        image: soan190Chocolate,
        alt: 'Deeplite Soan Papdi Chocolate 190 g pack',
      },
      { label: 'Orange · 190 g', image: soan190Orange, alt: 'Deeplite Soan Papdi Orange 190 g pack' },
      { label: 'Plain · ₹5 pack', image: soanRs5Plain, alt: 'Deeplite Soan Papdi Plain ₹5 pack' },
      { label: 'Orange · ₹5 pack', image: soanRs5Orange, alt: 'Deeplite Soan Papdi Orange ₹5 pack' },
    ],
    featured: true,
  },
  {
    slug: 'sponge-rasogulla',
    name: 'Sponge Rasogulla',
    category: 'sweets',
    brand: 'deeplite',
    summary: 'Traditional sponge rasogulla in consumer and bulk formats.',
    description:
      'A traditional Indian sweet presented in tins for retail and foodservice. Available in 500 g, 750 g, 1 litre and 15 litre formats.',
    variants: [],
    packSizes: ['500 g', '750 g', '1 L', '15 L'],
    image: rasogulla1l,
    imageAlt: 'Deeplite Sponge Rasogulla 1 litre tin',
    images: [
      { label: '500 g', image: rasogulla500g, alt: 'Deeplite Sponge Rasogulla 500 g tin' },
      { label: '750 g', image: rasogulla750g, alt: 'Deeplite Sponge Rasogulla 750 g tin' },
      { label: '1 L', image: rasogulla1l, alt: 'Deeplite Sponge Rasogulla 1 litre tin' },
      { label: '15 L', image: rasogulla15l, alt: 'Deeplite Sponge Rasogulla 15 litre tin' },
    ],
    featured: true,
  },
  {
    slug: 'gulab-jamun',
    name: 'Gulab Jamun',
    category: 'sweets',
    brand: 'deeplite',
    summary: 'Traditional gulab jamun in consumer and bulk tin formats.',
    description:
      'A traditional Indian sweet presented in tins for retail and foodservice. Available in 500 g, 750 g, 1 litre and 15 litre formats.',
    variants: [],
    packSizes: ['500 g', '750 g', '1 L', '15 L'],
    image: gulabJamun1l,
    imageAlt: 'Deeplite Gulab Jamun 1 litre tin',
    images: [
      { label: '500 g', image: gulabJamun500g, alt: 'Deeplite Gulab Jamun 500 g tin' },
      { label: '750 g', image: gulabJamun750g, alt: 'Deeplite Gulab Jamun 750 g tin' },
      { label: '1 L', image: gulabJamun1l, alt: 'Deeplite Gulab Jamun 1 litre tin' },
      { label: '15 L', image: gulabJamun15l, alt: 'Deeplite Gulab Jamun 15 litre tin' },
    ],
    featured: true,
  },
  {
    slug: 'desi-ghee',
    name: 'Desi Ghee',
    category: 'ghee',
    brand: 'shuddhi',
    summary: 'Shuddhi Desi Ghee in four jar sizes.',
    description:
      'Desi ghee under the Shuddhi brand, presented in a range of jar sizes for everyday kitchens and family use.',
    variants: [],
    packSizes: ['100 ml', '200 ml', '500 ml', '1 L'],
    image: ghee1lYellow,
    imageAlt: 'Shuddhi Desi Ghee 1 litre jar',
    images: [
      { label: '1 L', image: ghee1lYellow, alt: 'Shuddhi Desi Ghee 1 litre jar' },
      { label: '500 ml', image: ghee500mlYellow, alt: 'Shuddhi Desi Ghee 500 ml jar' },
      { label: '200 ml', image: ghee200mlYellow, alt: 'Shuddhi Desi Ghee 200 ml jar' },
      { label: '1 L · alternate pack', image: ghee1lWhite, alt: 'Shuddhi Desi Ghee 1 litre jar, alternate label' },
      { label: '500 ml · alternate pack', image: ghee500mlWhite, alt: 'Shuddhi Desi Ghee 500 ml jar, alternate label' },
      { label: '200 ml · alternate pack', image: ghee200mlWhite, alt: 'Shuddhi Desi Ghee 200 ml jar, alternate label' },
      { label: '100 ml', image: ghee100mlWhite, alt: 'Shuddhi Desi Ghee 100 ml jar' },
    ],
    featured: true,
  },
  {
    slug: 'peanut-butter-chikki',
    name: 'Peanut Butter Chikki',
    category: 'chikki',
    brand: 'deeplite',
    summary: 'Peanut butter chikki in ₹5 and ₹10 pack formats.',
    description:
      'A crunchy peanut butter chikki, packaged in value pack formats for retail counters and impulse purchase.',
    variants: [],
    packSizes: ['₹5 pack', '₹10 pack'],
    image: peanutButterChikkiRs10,
    imageAlt: 'Deeplite Peanut Butter Chikki ₹10 pack',
    images: [
      { label: '₹5 pack', image: peanutButterChikkiRs5, alt: 'Deeplite Peanut Butter Chikki ₹5 pack' },
      { label: '₹10 pack', image: peanutButterChikkiRs10, alt: 'Deeplite Peanut Butter Chikki ₹10 pack' },
    ],
    featured: true,
  },
  {
    slug: 'peanut-chikki',
    name: 'Peanut Chikki',
    category: 'chikki',
    brand: 'deeplite',
    summary: 'Peanut chikki in ₹5 and ₹10 pack formats.',
    description:
      'A crunchy peanut chikki, packaged in value pack formats for retail counters and impulse purchase.',
    variants: [],
    packSizes: ['₹5 pack', '₹10 pack'],
    image: peanutChikkiRs10,
    imageAlt: 'Deeplite Peanut Chikki ₹10 pack',
    images: [
      { label: '₹5 pack', image: peanutChikkiRs5, alt: 'Deeplite Peanut Chikki ₹5 pack' },
      { label: '₹10 pack', image: peanutChikkiRs10, alt: 'Deeplite Peanut Chikki ₹10 pack' },
    ],
    featured: true,
  },
  {
    slug: 'udad-special-papad',
    name: 'Udad Special Papad',
    category: 'papad',
    brand: 'deeplite',
    summary: 'Udad papad in four pack sizes.',
    description:
      'Traditional udad papad in a range of pack sizes for retail and foodservice requirements.',
    variants: [],
    packSizes: ['30 g', '60 g', '200 g', '500 g'],
    image: udad500,
    imageAlt: 'Deeplite Udad Special Papad 500 g pack',
    images: [
      { label: '30 g', image: udad30, alt: 'Deeplite Udad Special Papad 30 g pack' },
      { label: '60 g', image: udad60, alt: 'Deeplite Udad Special Papad 60 g pack' },
      { label: '200 g', image: udad200, alt: 'Deeplite Udad Special Papad 200 g pack' },
      { label: '500 g', image: udad500, alt: 'Deeplite Udad Special Papad 500 g pack' },
    ],
    featured: true,
  },
  {
    slug: 'moong-papad',
    name: 'Moong Papad',
    category: 'papad',
    brand: 'deeplite',
    summary: 'Moong papad in four pack sizes.',
    description:
      'Traditional moong papad in a range of pack sizes for retail and foodservice requirements.',
    variants: [],
    packSizes: ['30 g', '60 g', '200 g', '500 g'],
    image: moong500,
    imageAlt: 'Deeplite Moong Papad 500 g pack',
    images: [
      { label: '30 g', image: moong30, alt: 'Deeplite Moong Papad 30 g pack' },
      { label: '60 g', image: moong60, alt: 'Deeplite Moong Papad 60 g pack' },
      { label: '200 g', image: moong200, alt: 'Deeplite Moong Papad 200 g pack' },
      { label: '500 g', image: moong500, alt: 'Deeplite Moong Papad 500 g pack' },
    ],
    featured: true,
  },
  {
    slug: 'puja-oil',
    name: 'Puja Oil',
    category: 'puja-oil',
    brand: 'deeplite',
    summary: 'Puja oil in three bottle sizes.',
    description:
      'A dedicated puja oil range presented in 180 ml, 450 ml and 900 ml bottles for everyday household use.',
    variants: [],
    packSizes: ['180 ml', '450 ml', '900 ml'],
    image: pujaOil900,
    imageAlt: 'Deeplite Puja Oil 900 ml bottle',
    images: [
      { label: '180 ml', image: pujaOil180, alt: 'Deeplite Puja Oil 180 ml bottle' },
      { label: '450 ml', image: pujaOil450, alt: 'Deeplite Puja Oil 450 ml bottle' },
      { label: '900 ml', image: pujaOil900, alt: 'Deeplite Puja Oil 900 ml bottle' },
    ],
    featured: true,
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug);

export const getProductsByBrand = (brand: BrandSlug): Product[] =>
  products.filter((product) => product.brand === brand);

export const getProductsByCategory = (category: CategorySlug): Product[] =>
  products.filter((product) => product.category === category);

export const getRelatedProducts = (product: Product, limit = 3): Product[] => {
  const sameCategory = products.filter((item) => item.category === product.category && item.slug !== product.slug);
  const remaining = products.filter(
    (item) => item.category !== product.category && item.slug !== product.slug,
  );
  return [...sameCategory, ...remaining].slice(0, limit);
};
