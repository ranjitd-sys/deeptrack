export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
  highlight?: boolean;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  {
    label: 'Our Brands',
    href: '/brands/',
    children: [
      { label: 'All brands', href: '/brands/', description: 'Three brands, one standard' },
      { label: 'Deeplite', href: '/brands/deeplite/', description: 'Authentic Indian food products' },
      { label: 'Devak', href: '/brands/devak/', description: 'Premium quality foods for a better life' },
      { label: 'Shuddhi', href: '/brands/shuddhi/', description: 'Purity you can trust, tradition you can taste' },
    ],
  },
  { label: 'Products', href: '/products/' },
  { label: 'Distributor', href: '/distributor/', highlight: true },
  { label: 'Exports', href: '/exports/', highlight: true },
  { label: 'Quality', href: '/quality/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerNavigation = [
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about/' },
      { label: 'Quality & manufacturing', href: '/quality/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Our brands', href: '/brands/' },
      { label: 'Deeplite', href: '/brands/deeplite/' },
      { label: 'Devak', href: '/brands/devak/' },
      { label: 'Shuddhi', href: '/brands/shuddhi/' },
      { label: 'All products', href: '/products/' },
    ],
  },
  {
    title: 'Business',
    links: [
      { label: 'Become a distributor', href: '/distributor/' },
      { label: 'Export with us', href: '/exports/' },
      { label: 'Download catalogue', href: '/downloads/deeplite-foods-product-catalogue.pdf' },
      { label: 'Product enquiry', href: '/contact/' },
    ],
  },
];
