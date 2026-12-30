import { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_NAME, SITE_URL } from '../content/site';
import HeadContext from './headContext';

const setMeta = (attribute, key, value) => {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
};

const setCanonical = (href) => {
  let tag = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', 'canonical');
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
};

const setStructuredData = (json) => {
  let tag = document.getElementById('structured-data');
  if (!json) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('script');
    tag.id = 'structured-data';
    tag.type = 'application/ld+json';
    document.head.appendChild(tag);
  }
  tag.textContent = json;
};

/**
 * Page metadata. scripts/prerender.js writes it into each built page; the effect
 * keeps it right as visitors move between pages.
 */
const SEO = ({ title, description, structuredData, noindex = false }) => {
  const { pathname } = useLocation();
  const collect = useContext(HeadContext);

  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const url = noindex ? null : `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;
  const robots = noindex ? 'noindex' : 'index, follow, max-snippet:-1, max-image-preview:large';
  const json = structuredData
    ? JSON.stringify({ '@context': 'https://schema.org', '@graph': structuredData })
    : null;

  collect?.({ title: fullTitle, description, url, robots, json });

  useEffect(() => {
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', robots);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    if (url) setMeta('property', 'og:url', url);
    setCanonical(url);
    setStructuredData(json);
  }, [fullTitle, description, robots, url, json]);

  return null;
};

export default SEO;
