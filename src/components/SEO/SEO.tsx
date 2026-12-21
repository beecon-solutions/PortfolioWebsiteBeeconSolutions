import { useEffect } from 'react';
import { getPageJsonLd, serializeJsonLd } from '../../config/schema';
import {
  DEFAULT_LOCALE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  getCanonicalUrl,
  getRouteSeo,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
} from '../../config/seo';

interface SEOProps {
  path: string;
  title?: string;
  description?: string;
  robots?: string;
  ogImage?: string;
  ogImageAlt?: string;
}

const JSON_LD_SCRIPT_ID = 'beecon-jsonld';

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

function setJsonLd(path: string) {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID);
  const data = getPageJsonLd(path);

  if (!data) {
    existing?.remove();
    return;
  }

  const serialized = serializeJsonLd(data);
  if (existing && existing.tagName === 'SCRIPT') {
    existing.textContent = serialized;
    return;
  }

  // Fallback if prerendered tag was absent
  existing?.remove();
  const script = document.createElement('script');
  script.id = JSON_LD_SCRIPT_ID;
  script.type = 'application/ld+json';
  script.textContent = serialized;
  document.head.appendChild(script);
}

/**
 * Lightweight client-side head sync matching the build-time prerendered tags.
 * Keeps SPA navigations aligned with canonical URLs, titles, meta descriptions, OG tags, and JSON-LD.
 */
export function SEO({ path, title, description, robots, ogImage, ogImageAlt }: SEOProps) {
  const meta = getRouteSeo(path);
  const finalTitle = title ?? meta.title;
  const finalDescription = description ?? meta.description;
  const finalRobots = robots ?? meta.robots ?? 'index, follow';
  const finalImage = ogImage ?? meta.ogImage ?? DEFAULT_OG_IMAGE;
  const finalImageAlt = ogImageAlt ?? meta.ogImageAlt ?? DEFAULT_OG_IMAGE_ALT;
  const canonical = getCanonicalUrl(path === '/404' ? '/' : path);

  useEffect(() => {
    document.title = finalTitle;
    setMeta('name', 'description', finalDescription);
    setMeta('name', 'robots', finalRobots);
    setMeta('property', 'og:title', finalTitle);
    setMeta('property', 'og:description', finalDescription);
    setMeta('property', 'og:type', meta.ogType ?? 'website');
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', finalImage);
    setMeta('property', 'og:image:width', OG_IMAGE_WIDTH);
    setMeta('property', 'og:image:height', OG_IMAGE_HEIGHT);
    setMeta('property', 'og:image:alt', finalImageAlt);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', DEFAULT_LOCALE);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', finalTitle);
    setMeta('name', 'twitter:description', finalDescription);
    setMeta('name', 'twitter:image', finalImage);
    setMeta('name', 'twitter:image:alt', finalImageAlt);
    if (path !== '/404') {
      setLink('canonical', canonical);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
    setJsonLd(path);
  }, [canonical, finalDescription, finalImage, finalImageAlt, finalRobots, finalTitle, meta.ogType, path]);

  return null;
}
