export interface Leader {
  name: string;
  role: string;
  initials: string;
  bio: string[];
  quote?: string;
  focus: string;
}

export const leadership: Leader[] = [
  {
    name: 'Jyot Poojara',
    role: 'Founder & Director',
    initials: 'JP',
    focus: 'Brand building · Sales & distribution',
    bio: [
      'An FMCG professional turned entrepreneur, Jyot Poojara brings extensive experience in sales, distribution and brand building, with professional exposure to PepsiCo, Godfrey Phillips, Marico and Hindustan Unilever.',
      'His understanding of the Indian FMCG market and its consumers led him to establish a food business built around a simple philosophy — quality products, authentic taste and strong distribution.',
      'Today, through Devak Foods and Deeplite Foods, his vision is to build trusted Indian food brands that bring traditional favourites to consumers in a modern, hygienic and accessible format.',
    ],
    quote: 'Quality. Trust. Taste.',
  },
  {
    name: 'Tejas Poojara',
    role: 'Director',
    initials: 'TP',
    focus: 'Operations · Supply chain · Technology',
    bio: [
      'With a background in Engineering, Tejas Poojara brings a combination of technology, supply-chain expertise and operational management to Devak Foods and Deeplite Foods.',
      'His role focuses on strengthening the company’s manufacturing, procurement, supply chain and technology-driven business processes, with an emphasis on efficiency, consistency and scalability.',
      'With a structured and technology-oriented approach, he works towards integrating systems, data and processes across the organisation — from raw-material procurement and production planning to inventory management and distribution.',
    ],
    quote: 'Technology creates the systems; people and processes turn them into results.',
  },
];

export const whyDeeplite = [
  {
    icon: 'flame',
    title: 'Authentic Taste',
    text: 'Traditional recipes, thoughtfully made for familiar Indian food occasions.',
  },
  {
    icon: 'wheat',
    title: 'Premium Ingredients',
    text: 'A focus on carefully selected ingredients and consistent raw-material standards.',
  },
  {
    icon: 'shield',
    title: 'Hygienic Production',
    text: 'Made in a hygienic environment with strict quality standards.',
  },
  {
    icon: 'grid',
    title: 'Wide Product Range',
    text: 'Multiple categories and formats for everyday kitchens and retail shelves.',
  },
  {
    icon: 'heart',
    title: 'Customer Satisfaction',
    text: 'Your trust is our greatest reward — a principle carried into every relationship.',
  },
  {
    icon: 'sparkle',
    title: 'Quality Assurance',
    text: 'Checks from raw-material sourcing through packing and dispatch.',
  },
];

export const qualityPillars = [
  {
    number: '01',
    icon: 'wheat',
    title: 'Ingredient sourcing',
    text: 'Raw materials are selected with a focus on consistency, quality and the requirements of each product category.',
    image: 'sourcing',
  },
  {
    number: '02',
    icon: 'factory',
    title: 'Manufacturing process',
    text: 'Production follows defined processes designed for consistency, hygiene and dependable output.',
    image: 'production',
  },
  {
    number: '03',
    icon: 'microscope',
    title: 'Quality control',
    text: 'Quality checks are built into the production flow rather than treated as a final step.',
    image: 'lab',
  },
  {
    number: '04',
    icon: 'check',
    title: 'Testing and QA',
    text: 'Products are monitored through testing and quality-assurance checks before they move forward.',
    image: 'lab',
  },
  {
    number: '05',
    icon: 'box',
    title: 'Packaging',
    text: 'Packaging formats are chosen to protect the product and suit the needs of different trade channels.',
    image: 'product',
  },
  {
    number: '06',
    icon: 'truck',
    title: 'Storage and dispatch',
    text: 'Careful storage and dispatch practices help maintain product condition through the supply chain.',
    image: 'production',
  },
];

export const manufacturingPoints = [
  'Carefully sourced ingredients',
  'Advanced processing',
  'Hygienic production',
  'Lab-tested quality focus',
  'Safe and secure packaging',
];

export const distributorSteps = [
  {
    number: '01',
    title: 'Apply',
    text: 'Share your company details, territory and distribution experience through the application form.',
  },
  {
    number: '02',
    title: 'Evaluation',
    text: 'The team reviews your profile against the needs of the relevant market and product range.',
  },
  {
    number: '03',
    title: 'Territory discussion',
    text: 'Discuss the proposed territory, channel coverage and portfolio fit.',
  },
  {
    number: '04',
    title: 'Appointment',
    text: 'Agree the commercial and operational terms for the partnership.',
  },
  {
    number: '05',
    title: 'Launch',
    text: 'Plan stock, listing and activation for the agreed range and territory.',
  },
  {
    number: '06',
    title: 'Growth',
    text: 'Build the partnership with ongoing support, reviews and portfolio expansion.',
  },
];

export const distributorBenefits = [
  {
    icon: 'grid',
    title: 'Multi-category portfolio',
    text: 'A range spanning khakhra, sweets, ghee, chikki, papad and puja oil.',
  },
  {
    icon: 'sparkle',
    title: 'Established brand identities',
    text: 'Work with Deeplite, Shuddhi and the wider brand family.',
  },
  {
    icon: 'handshake',
    title: 'Partnership approach',
    text: 'A relationship-led approach to territory and channel development.',
  },
  {
    icon: 'chart',
    title: 'Expansion potential',
    text: 'Multiple categories create repeat-purchase and cross-selling opportunities.',
  },
  {
    icon: 'users',
    title: 'Business support',
    text: 'Support around product knowledge, trade communication and launch planning.',
  },
  {
    icon: 'truck',
    title: 'Supply continuity',
    text: 'A manufacturing-led business model focused on dependable supply.',
  },
];

export const exportPartnerTypes = [
  {
    icon: 'globe',
    title: 'International importers',
    text: 'Build a long-term Indian food supply relationship around a defined portfolio.',
  },
  {
    icon: 'truck',
    title: 'Food distributors',
    text: 'Add Indian food categories to a distributor portfolio with consumer and bulk formats.',
  },
  {
    icon: 'box',
    title: 'Wholesalers',
    text: 'Explore volume-led supply across snacks, sweets, pantry and puja categories.',
  },
  {
    icon: 'grid',
    title: 'Retail chains',
    text: 'Discuss range selection and pack formats suited to organised retail.',
  },
  {
    icon: 'shop',
    title: 'Indian grocery networks',
    text: 'Serve South Asian communities with familiar Indian food brands.',
  },
  {
    icon: 'utensils',
    title: 'Foodservice partners',
    text: 'Explore bulk formats for kitchens, caterers and hospitality businesses.',
  },
];

export const capabilities = [
  {
    icon: 'grid',
    title: 'Portfolio breadth',
    text: 'Six product categories and multiple flavours, formats and pack sizes.',
  },
  {
    icon: 'factory',
    title: 'Manufacturing & quality',
    text: 'A manufacturing-led business with defined production and quality processes.',
  },
  {
    icon: 'box',
    title: 'Packaging formats',
    text: 'Pouches, boxes, tins, jars and bottles across consumer and bulk sizes.',
  },
  {
    icon: 'globe',
    title: 'Distribution & exports',
    text: 'A partnership-led approach to domestic distribution and international enquiries.',
  },
];

export const journey = [
  {
    number: '01',
    label: 'Roots',
    title: 'Rooted in Indian food',
    text: 'The business is built around familiar Indian food products, traditional recipes and everyday kitchen occasions.',
  },
  {
    number: '02',
    label: 'Brands',
    title: 'Building brands with a point of view',
    text: 'Deeplite, Devak and Shuddhi bring distinct positioning to a shared portfolio and a common quality standard.',
  },
  {
    number: '03',
    label: 'Horizons',
    title: 'Preparing for what comes next',
    text: 'Modern manufacturing, domestic distribution partnerships and international enquiries are shaping the next phase.',
  },
];

export const partnerTypes = [
  'Importers',
  'Food distributors',
  'Wholesalers',
  'Retail chains',
  'Indian grocery networks',
  'Foodservice businesses',
];

export const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Other',
];
