import { useEffect } from 'react';
import { getCanonicalUrl, getRouteSeo, SITE_NAME } from '../../config/seo';

interface SEOProps {
  path: string;
  title?: string;
  description?: string;
  robots?: string;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Lightweight client-side head sync matching the build-time prerendered tags.
 * Keeps SPA navigations aligned with canonical URLs, titles, and meta descriptions.
 */
export function SEO({ path, title, description, robots }: SEOProps) {
  const meta = getRouteSeo(path);
  const finalTitle = title ?? meta.title;
  const finalDescription = description ?? meta.description;
  const finalRobots = robots ?? meta.robots ?? 'index, follow';
  const canonical = getCanonicalUrl(path === '/404' ? '/' : path);

  useEffect(() => {
    document.title = finalTitle;
    setMeta('name', 'description', finalDescription);
    setMeta('name', 'robots', finalRobots);
    setMeta('property', 'og:title', finalTitle);
    setMeta('property', 'og:description', finalDescription);
    setMeta('property', 'og:type', meta.ogType ?? 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:title', finalTitle);
    setMeta('name', 'twitter:description', finalDescription);
    if (path !== '/404') {
      setLink('canonical', canonical);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [canonical, finalDescription, finalRobots, finalTitle, meta.ogType, path]);

  return null;
}
