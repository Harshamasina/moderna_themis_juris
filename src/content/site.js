import { practices } from './practices';

export const SITE_URL = 'https://www.modernathemisjuris.com';
export const SITE_NAME = 'Moderna Themis Juris';
export const CONTACT_EMAIL = 'info@modernathemisjurisopc.com';

export const PRACTICES_PATH = '/practice-areas';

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
