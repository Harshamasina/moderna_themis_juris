// schema.org descriptions of the firm and its pages, for search engines.
import { founder } from './founder';
import { CONTACT_EMAIL, PRACTICES_PATH, SITE_NAME, SITE_URL, practicePath } from './site';

const FIRM_ID = `${SITE_URL}/#firm`;
const FOUNDER_ID = `${SITE_URL}/founder#person`;

// Add streetAddress, postalCode and telephone here once the firm confirms them.
const firm = {
  '@type': 'LegalService',
  '@id': FIRM_ID,
  name: SITE_NAME,
  legalName: 'Moderna Themis Juris OPC',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/share.jpg`,
  email: CONTACT_EMAIL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  founder: { '@id': FOUNDER_ID },
};

const person = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: founder.title,
  jobTitle: 'Founder',
  url: `${SITE_URL}/founder`,
  worksFor: { '@id': FIRM_ID },
  sameAs: ['https://maheshkandula.com/', 'https://www.kandulamahesh.com/'],
};

const breadcrumbs = (...trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

export const homeData = [
  { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/`, publisher: { '@id': FIRM_ID } },
  firm,
  person,
];

export const founderData = [
  { '@type': 'ProfilePage', url: `${SITE_URL}/founder`, mainEntity: { '@id': FOUNDER_ID } },
  person,
  firm,
  breadcrumbs(['Founder & Leadership', '/founder']),
];

export const pageData = (name, path) => [breadcrumbs([name, path])];

export const practiceData = ({ slug, title, seo }) => [
  {
    '@type': 'Service',
    name: title,
    description: seo.description,
    url: `${SITE_URL}${practicePath(slug)}`,
    provider: { '@id': FIRM_ID },
  },
  firm,
  breadcrumbs(['Practice Areas', PRACTICES_PATH], [title, practicePath(slug)]),
];
