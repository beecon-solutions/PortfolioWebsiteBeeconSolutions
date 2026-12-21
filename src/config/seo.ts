export const SITE_URL = 'https://beeconsolns.vercel.app';
export const SITE_NAME = 'Beecon Solutions';
export const DEFAULT_LOCALE = 'en_IN';
export const DEFAULT_THEME_COLOR = '#111111';
export const BRAND_AMBER = '#F5A800';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
export const DEFAULT_OG_IMAGE_ALT = 'Beecon Solutions — Innovation. Technology. Solutions. Kerala, India.';
export const QUINK_OG_IMAGE = `${SITE_URL}/og-quink.png`;
export const QUINK_OG_IMAGE_ALT = 'Quink Print Automation Platform by Beecon Solutions';
export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  includeInSitemap?: boolean;
  priority?: string;
  changefreq?: 'weekly' | 'monthly' | 'yearly';
}

/**
 * Single source of truth for per-route metadata.
 * Titles target ~50–60 chars; descriptions target ~140–160 chars.
 * Brand suffix pattern: "Page Title | Beecon Solutions".
 */
export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Beecon Solutions | Innovation. Technology. Solutions.',
    description:
      'Beecon Solutions is an emerging tech startup in Kerala, India building Quink print automation, software products, AI, automation, and UI/UX solutions.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/about': {
    path: '/about',
    title: 'About Us | Beecon Solutions',
    description:
      'Learn about Beecon Solutions, an emerging unincorporated technology venture in Kerala, India turning ideas into practical, impactful digital products.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/services': {
    path: '/services',
    title: 'Services & Expertise | Beecon Solutions',
    description:
      'Software development, product engineering, workflow automation, AI solutions, UI/UX design, and technology innovation from Kerala, India.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/products/quink': {
    path: '/products/quink',
    title: 'Quink Print Automation Platform | Beecon Solutions',
    description:
      'Quink simplifies printing with online document upload, print configuration, digital payments, automated job queues, multi-printer routing, and live tracking.',
    robots: 'index, follow',
    ogType: 'website',
    ogImage: QUINK_OG_IMAGE,
    ogImageAlt: QUINK_OG_IMAGE_ALT,
    includeInSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  },
  '/team': {
    path: '/team',
    title: 'Founding Team | Beecon Solutions',
    description:
      'Meet the five founders behind Beecon Solutions: CEO Sanoj Koshy and co-founders Jagan J. P., Vaishnav S., Allan Varghese Skriah, and Madhav S. Pillai.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '0.7',
    changefreq: 'monthly',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us | Beecon Solutions',
    description:
      'Reach Beecon Solutions in Kerala, India for product engineering, Quink inquiries, collaborations, or technology partnerships at beeconsoln@gmail.com.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/blog': {
    path: '/blog',
    title: 'Insights & Blog | Beecon Solutions',
    description:
      'Practical notes on print automation, software engineering, workflow automation, AI for small teams, and building a tech startup in Kerala, India.',
    robots: 'index, follow',
    ogType: 'website',
    includeInSitemap: true,
    priority: '0.7',
    changefreq: 'weekly',
  },
  '/404': {
    path: '/404',
    title: 'Page Not Found | Beecon Solutions',
    description:
      'The page you requested could not be found on Beecon Solutions. Explore our products, services, team, or get in touch.',
    robots: 'noindex, nofollow',
    ogType: 'website',
    includeInSitemap: false,
  },
};

export const PRERENDER_ROUTES: string[] = Object.keys(ROUTE_SEO);

export function getCanonicalUrl(routePath: string): string {
  if (!routePath || routePath === '/') return `${SITE_URL}/`;
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return ROUTE_SEO[clean] ?? ROUTE_SEO['/404'];
}
