import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../constants/site.js';

function setMeta(selector, attributes) {
  let node = document.querySelector(selector);
  if (!node) {
    node = document.createElement(attributes.property || attributes.name ? 'meta' : 'link');
    document.head.appendChild(node);
  }
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

/**
 * Sets the document title, meta description, canonical URL and
 * Open Graph / Twitter tags for the current route.
 * @param {string} title full page title (already includes the brand)
 * @param {string} description meta description for search engines
 */
export function usePageMeta(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const ogImage = `${SITE_URL}/og-image.jpg`;

    setMeta('link[rel="canonical"]', { rel: 'canonical', href: url });
    if (!description) return;

    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage });
  }, [title, description, pathname]);
}

export default usePageMeta;
