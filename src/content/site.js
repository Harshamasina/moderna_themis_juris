import { practices } from './practices';

export const SITE_URL = 'https://www.modernathemisjuris.com';
export const SITE_NAME = 'Moderna Themis Juris';
export const CONTACT_EMAIL = 'info@modernathemisjurisopc.com';

export const PRACTICES_PATH = '/practice-areas';

// Sections of the home page.
export const CONTACT_PATH = '/#contact';
export const SECTORS_PATH = '/#sectors';
export const APPROACH_PATH = '/#approach';

export const practicePath = (slug) => `${PRACTICES_PATH}/${slug}`;

export const navigation = [
  {
    id: 'firm',
    label: 'The Firm',
    links: [
      { to: '/about', label: 'About the Firm' },
      { to: '/founder', label: 'Founder & Leadership' },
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
  { to: APPROACH_PATH, label: 'Our Approach' },
  { to: SECTORS_PATH, label: 'Sectors' },
  { to: '/careers', label: 'Careers' },
];

export const footerLinks = [
  { to: '/about', label: 'About the Firm' },
  { to: '/founder', label: 'Founder & Leadership' },
  { to: PRACTICES_PATH, label: 'Practice Areas' },
  { to: '/allied-capabilities', label: 'Allied Capabilities' },
  { to: SECTORS_PATH, label: 'Sectors We Serve' },
  { to: APPROACH_PATH, label: 'Our Approach' },
  { to: '/careers', label: 'Careers' },
  { to: CONTACT_PATH, label: 'Contact' },
];

export const legalLinks = [
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/privacy-terms', label: 'Privacy & Terms' },
];
