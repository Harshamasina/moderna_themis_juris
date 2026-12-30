export const SITE_URL = 'https://www.modernathemisjuris.com';
export const SITE_NAME = 'Moderna Themis Juris';
export const CONTACT_EMAIL = 'info@modernathemisjurisopc.com';

export const PRACTICES_PATH = '/practice-areas';

export const practices = [
  {
    slug: 'company-law',
    title: 'Company Law & Corporate Governance',
    tagline: 'From incorporation to resolution — the company as the law sees it.',
  },
  {
    slug: 'mergers-acquisitions',
    title: 'Mergers, Acquisitions & Restructuring',
    tagline: 'Deals engineered to survive diligence, regulators and time.',
  },
  {
    slug: 'intellectual-property',
    title: 'Intellectual Property Law',
    tagline: 'Invention is the asset. Protection is the strategy.',
  },
  {
    slug: 'contracts',
    title: 'Contracts & Commercial Negotiations',
    tagline: 'A contract is a risk allocation. We write it that way.',
  },
  {
    slug: 'civil-disputes',
    title: 'Civil Law & Dispute Resolution',
    tagline: 'Where there is a right, there is a remedy.',
  },
  {
    slug: 'property-real-estate',
    title: 'Property & Real Estate Law',
    tagline: 'Title is a chain. We test every link.',
  },
  {
    slug: 'succession-estate-planning',
    title: 'Succession, Wills & Estate Planning',
    tagline: 'The quietest document a family will ever need.',
  },
  {
    slug: 'banking-finance',
    title: 'Banking, Finance & Negotiable Instruments',
    tagline: 'Credit is confidence, reduced to writing.',
  },
  {
    slug: 'taxation',
    title: 'Taxation Law',
    tagline: 'No tax without the words of the statute.',
  },
  {
    slug: 'healthcare-life-sciences',
    title: 'Healthcare, Pharmaceuticals & Life Sciences',
    tagline: 'Patients first — and the law says so.',
  },
  {
    slug: 'food-consumer-protection',
    title: 'Food Safety, Standards & Consumer Protection',
    tagline: 'What goes on the label is a legal statement.',
  },
  {
    slug: 'legal-epidemiology',
    title: 'Legal Epidemiology & Public Health Policy',
    tagline: 'Law as an instrument of public health.',
  },
];

export const practicePath = (slug) => `${PRACTICES_PATH}/${slug}`;

export const navigation = [
  {
    id: 'firm',
    label: 'The Firm',
    links: [
      { to: '/about', label: 'About the Firm' },
      { to: '/founder', label: 'Founder & Leadership' },
      { to: '/our-approach', label: 'Our Approach' },
    ],
  },
  {
    id: 'practices',
    label: 'Practice Areas',
    wide: true,
    links: [
      { to: PRACTICES_PATH, label: 'All Practice Areas', end: true },
      ...practices.map(({ slug, title }) => ({ to: practicePath(slug), label: title })),
      { to: '/allied-capabilities', label: 'Allied Capabilities' },
    ],
  },
  { to: '/sectors', label: 'Sectors' },
  { to: '/careers', label: 'Careers' },
];

export const footerLinks = [
  { to: '/about', label: 'About the Firm' },
  { to: '/founder', label: 'Founder & Leadership' },
  { to: PRACTICES_PATH, label: 'Practice Areas' },
  { to: '/allied-capabilities', label: 'Allied Capabilities' },
  { to: '/sectors', label: 'Sectors We Serve' },
  { to: '/our-approach', label: 'Our Approach' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export const legalLinks = [
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/privacy-terms', label: 'Privacy & Terms' },
];
