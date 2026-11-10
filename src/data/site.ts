export const site = {
  name: 'Deeplite Foods',
  legalName: 'Deeplite Foods Pvt. Ltd.',
  tagline: 'Authentic Indian Foods. Built for India. Ready for the World.',
  shortDescription:
    'A Pune-based Indian food company bringing together authentic products, trusted brands and a growing multi-category portfolio.',
  phone: '1800 210 0599',
  phoneHref: 'tel:+9118002100599',
  email: 'info@devakfoods.com',
  website: 'www.devakfoods.com',
  address: {
    line1: 'Gat No. 109, Dattanagar, Milkcat No. 3348',
    line2: 'Behind Holy Spirit High School, Near Swift Agro Pvt. Ltd.',
    line3: 'Lonikand, Pune - 412216, Maharashtra, India',
    locality: 'Lonikand, Pune',
    region: 'Maharashtra',
    postalCode: '412216',
    country: 'IN',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Gat+No+109+Dattanagar+Lonikand+Pune+412216+Maharashtra',
  forms: {
    distributor: import.meta.env.PUBLIC_DISTRIBUTOR_FORM_ENDPOINT ?? '',
    exports: import.meta.env.PUBLIC_EXPORT_FORM_ENDPOINT ?? '',
    contact: import.meta.env.PUBLIC_CONTACT_FORM_ENDPOINT ?? '',
  },
  catalogue: {
    href: '/downloads/deeplite-foods-product-catalogue.pdf',
    label: 'Download B2B catalogue',
    meta: 'PDF · Product range and pack formats',
  },
} as const;

export const enquiryEmail = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
