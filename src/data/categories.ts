import type { ImageMetadata } from 'astro';
import type { CategorySlug } from './products';

import khakhraMasala from '../assets/products/khakhra-masala-munch.png';
import khakhraJeera from '../assets/products/khakhra-jeera.png';
import soanPlain from '../assets/products/soan-papdi-plain.png';
import rasogulla from '../assets/products/rasogulla-1l.png';
import ghee from '../assets/products/ghee-1l-yellow.png';
import chikki from '../assets/products/peanut-chikki-rs10.png';
import udad from '../assets/products/udad-papad-500g.png';
import moong from '../assets/products/moong-papad-500g.png';
import pujaOil from '../assets/products/puja-oil-900ml.png';
import pujaOilSmall from '../assets/products/puja-oil-180ml.png';
import pujaOilMedium from '../assets/products/puja-oil-450ml.png';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  eyebrow: string;
  meta: string;
  images: { image: ImageMetadata; alt: string }[];
  accent: string;
  surface: string;
}

export const categories: Category[] = [
  {
    slug: 'khakhra',
    name: 'Khakhra',
    description: 'Crisp, savoury Indian flatbreads in eight distinct flavours.',
    eyebrow: 'Everyday snacking',
    meta: '8 flavours · 200 g packs',
    images: [
      { image: khakhraMasala, alt: 'Deeplite Masala Munch Khakhra pack' },
      { image: khakhraJeera, alt: 'Deeplite Jeera Khakhra pack' },
    ],
    accent: '#9b3a26',
    surface: '#f3e7d8',
  },
  {
    slug: 'sweets',
    name: 'Sweets',
    description: 'Soan papdi, rasogulla and gulab jamun for everyday and festive tables.',
    eyebrow: 'Traditional favourites',
    meta: '3 product lines · 4 pack formats',
    images: [
      { image: soanPlain, alt: 'Deeplite Soan Papdi box' },
      { image: rasogulla, alt: 'Deeplite Sponge Rasogulla tin' },
    ],
    accent: '#7d4a26',
    surface: '#f4eadc',
  },
  {
    slug: 'ghee',
    name: 'Ghee',
    description: 'Shuddhi Desi Ghee in everyday and family pack sizes.',
    eyebrow: 'Shuddhi range',
    meta: '100 ml · 200 ml · 500 ml · 1 L',
    images: [{ image: ghee, alt: 'Shuddhi Desi Ghee jar' }],
    accent: '#1b538f',
    surface: '#eaf0f5',
  },
  {
    slug: 'chikki',
    name: 'Chikki',
    description: 'Crunchy peanut and peanut butter chikki in value packs.',
    eyebrow: 'Impulse & retail',
    meta: '2 product lines · ₹5 & ₹10 packs',
    images: [{ image: chikki, alt: 'Deeplite Peanut Chikki pack' }],
    accent: '#8b3f1f',
    surface: '#f5e6d7',
  },
  {
    slug: 'papad',
    name: 'Papad',
    description: 'Udad and moong papad in four pack sizes for retail and foodservice.',
    eyebrow: 'Kitchen essentials',
    meta: 'Udad & moong · 4 pack sizes',
    images: [
      { image: udad, alt: 'Deeplite Udad Special Papad pack' },
      { image: moong, alt: 'Deeplite Moong Papad pack' },
    ],
    accent: '#5a6226',
    surface: '#eef0df',
  },
  {
    slug: 'puja-oil',
    name: 'Puja Oil',
    description: 'A dedicated puja oil range in three bottle sizes.',
    eyebrow: 'Household essentials',
    meta: '180 ml · 450 ml · 900 ml',
    images: [
      { image: pujaOil, alt: 'Deeplite Puja Oil 900 ml bottle' },
      { image: pujaOilSmall, alt: 'Deeplite Puja Oil 180 ml bottle' },
      { image: pujaOilMedium, alt: 'Deeplite Puja Oil 450 ml bottle' },
    ],
    accent: '#a06c1f',
    surface: '#f6edda',
  },
];

export const getCategory = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug);
