import { QUINK_CAPABILITIES, QUINK_FAQS } from '../data/quinkData';
import { COMPANY_INFO, FOUNDING_TEAM, SOCIAL_LINKS } from '../data/siteData';
import { getCanonicalUrl, SITE_NAME, SITE_URL } from './seo';

export interface BreadcrumbEntry {
  name: string;
  item: string;
}

export interface BlogPostingInput {
  path: string;
  headline: string;
  description: string;
  datePublished: string; // ISO 8601, e.g. '2026-12-21'
  dateModified?: string;
  authorName: string;
  authorUrl?: string;
  imageUrl?: string;
}

type JsonLdNode = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const QUINK_ID = `${SITE_URL}/products/quink#app`;

/**
 * Breadcrumb definitions matching visible <Breadcrumbs /> on every inner route.
 */
const ROUTE_BREADCRUMBS: Record<string, BreadcrumbEntry[]> = {
  '/about': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'About', item: getCanonicalUrl('/about') },
  ],
  '/services': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'Services', item: getCanonicalUrl('/services') },
  ],
  '/products/quink': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'Products', item: getCanonicalUrl('/products/quink') },
    { name: 'Quink', item: getCanonicalUrl('/products/quink') },
  ],
  '/team': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'Team', item: getCanonicalUrl('/team') },
  ],
  '/contact': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'Contact', item: getCanonicalUrl('/contact') },
  ],
  '/blog': [
    { name: 'Home', item: getCanonicalUrl('/') },
    { name: 'Blog', item: getCanonicalUrl('/blog') },
  ],
};

export function buildOrganizationNode(): JsonLdNode {
  const sameAs = SOCIAL_LINKS.map((s) => s.url).filter(Boolean);

  const founders: JsonLdNode[] = FOUNDING_TEAM.map((member) => {
    const node: JsonLdNode = {
      '@type': 'Person',
      name: member.name,
      jobTitle: member.role,
    };
    if (member.linkedInUrl) {
      node.sameAs = [member.linkedInUrl];
    }
    return node;
  });

  // TODO: Add verified foundingDate (ISO 8601, e.g. 'YYYY-MM-DD') once confirmed.
  // TODO: Add streetAddress / PostalAddress only if a public business address is provided.
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: getCanonicalUrl('/'),
    description:
      'Emerging, unincorporated technology startup based in Kerala, India focused on software development, product engineering, automation, AI, and UI/UX design.',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.png`,
      width: 192,
      height: 192,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
    founder: founders,
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: COMPANY_INFO.contactEmail,
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
    ],
  };
}

export function buildWebSiteNode(): JsonLdNode {
  // No SearchAction because the site does not currently expose a search feature.
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: getCanonicalUrl('/'),
    name: SITE_NAME,
    description: COMPANY_INFO.tagline,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function buildQuinkWebAppNode(): JsonLdNode {
  // No aggregateRating or offers included because no verified public ratings/pricing exist yet.
  return {
    '@type': 'WebApplication',
    '@id': QUINK_ID,
    name: 'Quink',
    url: getCanonicalUrl('/products/quink'),
    description:
      'Quink is a print automation platform built by Beecon Solutions that simplifies printing with online document upload, print configuration, digital payments, automated job management, multi-printer allocation, real-time status tracking, and streamlined pickup.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript. Modern web browser.',
    featureList: QUINK_CAPABILITIES.map((c) => c.title),
    provider: { '@id': ORG_ID },
  };
}

export function buildBreadcrumbNode(routePath: string): JsonLdNode | null {
  const entries = ROUTE_BREADCRUMBS[routePath];
  if (!entries || entries.length === 0) return null;

  return {
    '@type': 'BreadcrumbList',
    '@id': `${getCanonicalUrl(routePath)}#breadcrumb`,
    itemListElement: entries.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function buildQuinkFaqNode(): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${getCanonicalUrl('/products/quink')}#faq`,
    mainEntity: QUINK_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Reusable helper for future blog posts on /blog/<slug>.
 * Not emitted on the empty /blog index page.
 */
export function buildBlogPostingSchema(input: BlogPostingInput): JsonLdNode {
  const url = getCanonicalUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: 'en-IN',
    author: {
      '@type': 'Person',
      name: input.authorName,
      ...(input.authorUrl ? { url: input.authorUrl } : {}),
    },
    publisher: { '@id': ORG_ID },
    ...(input.imageUrl ? { image: input.imageUrl } : {}),
  };
}

/**
 * Returns the full Schema.org @graph payload for a given route, or null for /404.
 */
export function getPageJsonLd(pathname: string): JsonLdNode | null {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/404') return null;

  const graph: JsonLdNode[] = [buildOrganizationNode(), buildWebSiteNode()];

  const breadcrumb = buildBreadcrumbNode(clean);
  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  if (clean === '/products/quink') {
    graph.push(buildQuinkWebAppNode(), buildQuinkFaqNode());
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Safely serializes JSON-LD so it can never prematurely close a <script> tag.
 */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
