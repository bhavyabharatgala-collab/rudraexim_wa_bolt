export const COMPANY = {
  name: 'RUDRA EXIM',
  tagline: 'Sourcing India. Supplying the World.',
  email: 'bhavyabharatgala@gmail.com',
  phoneDisplay: '+91 70163 56381',
  phoneHref: '+917016356381',
  whatsappHref: 'https://wa.me/917016356381',
  addressLines: [
    'Goyal Commercial-2, 2nd Floor',
    'Plot No. 259, Ward No. 12/B',
    'Gandhidham, Kutch',
  ],
  addressCity: 'Gujarat, India',
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const CATEGORY_LABELS: Record<string, { label: string; blurb: string }> = {
  vegetables: {
    label: 'Dehydrated Vegetables',
    blurb: 'Onion in every cut — kibbled, flakes, granules and powder — dried to lock in flavour.',
  },
  spices: {
    label: 'Spices',
    blurb: 'Lab-tested Indian origin spices with guaranteed colour, pungency and purity.',
  },
  chemicals: {
    label: 'Industrial Chemicals',
    blurb: 'High-assay industrial chemicals with CoA-backed consistency for manufacturing.',
  },
};

export const STATS = [
  { value: 25, suffix: '+', label: 'Countries Served' },
  { value: 1200, suffix: '+', label: 'Containers Shipped' },
  { value: 98, suffix: '%', label: 'On-Time Delivery' },
  { value: 10, suffix: '+', label: 'Years of Experience' },
];

export const CERTIFICATION_NAMES = ['FSSAI', 'APEDA', 'ISO 9001:2015', 'Export Licence (IEC)', 'UDYAM'];
