import { COMPANY_INFO, OfficeLocation } from '@/data/company';
import { OFFICES } from '@/data/offices';
import { SERVICES } from '@/data/services';
import { PROJECTS } from '@/data/projects';
import { DEFAULT_SEO, PAGE_SEO, SeoMetadata } from '@/data/seo';

export const SITE_URL = 'https://www.simcon.co.in';

export const CORE_SERVICE_SLUGS = [
  'geotechnical-services',
  'geophysical-survey',
  'ndt-structural-integrity',
  'material-testing-services',
] as const;

export const STATIC_CANONICAL_ROUTES: string[] = [
  '/',
  '/about',
  '/about/team',
  '/services',
  '/expertise',
  '/projects',
  '/accreditations',
  '/approvals',
  '/clients',
  '/reach',
  '/careers',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/cookie-policy',
];

export const CANONICAL_ROUTES: string[] = [
  ...STATIC_CANONICAL_ROUTES,
  ...CORE_SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
];

export const ALIAS_ROUTES: string[] = [
  '/about/leadership',
  '/about/accreditations',
  '/about/approvals',
  '/services/geotechnical-investigation',
  '/services/material-testing',
  '/services/structural-health-assessment',
];

const ROUTE_CANONICAL_MAP: Record<string, string> = {
  '/about/leadership': '/about/team',
  '/about/accreditations': '/accreditations',
  '/about/approvals': '/approvals',
  '/services/geotechnical-investigation': '/services/geotechnical-services',
  '/services/material-testing': '/services/material-testing-services',
  '/services/structural-health-assessment': '/services/ndt-structural-integrity',
};

const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/about': 'About Us',
  '/about/team': 'Our Team',
  '/about/leadership': 'Our Team',
  '/about/accreditations': 'Accreditations',
  '/about/approvals': 'Approvals',
  '/services': 'Services',
  '/expertise': 'Expertise',
  '/projects': 'Projects',
  '/accreditations': 'Accreditations',
  '/approvals': 'Approvals',
  '/clients': 'Clients',
  '/reach': 'Our Reach',
  '/careers': 'Careers',
  '/contact': 'Contact Us',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/cookie-policy': 'Cookie Policy',
};

const OFFICE_STREET_MAP: Record<string, { streetAddress: string; postalCode: string }> = {
  gandhidham: { streetAddress: 'Plot 52, Ward 6 (Industrial)', postalCode: '370201' },
  ahmedabad: { streetAddress: '21, Krishna Park, R.C Technical Road, Chanakyapuri, Gota', postalCode: '382481' },
  lucknow: { streetAddress: 'Khasra No. 1, Sarai Shekh, Satrik Road, Opp. Yadav Market, Chinhat', postalCode: '226028' },
  indore: { streetAddress: 'AG-166, Scheme 54, SICA School Road, Vijay Nagar', postalCode: '452010' },
};

export interface ResolvedSeo extends SeoMetadata {
  ogType: 'website' | 'article';
  ogImage: string;
}

function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return `${SITE_URL}/og-image.jpg`;
  if (urlOrPath.startsWith('http://') || urlOrPath.startsWith('https://')) return urlOrPath;
  return `${SITE_URL}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function getCanonicalPath(pathname: string): string {
  const clean = normalizePath(pathname);
  return ROUTE_CANONICAL_MAP[clean] || clean;
}

export function getSeoForPath(pathname: string, customSeo?: Partial<SeoMetadata>): ResolvedSeo {
  const cleanPath = normalizePath(pathname);
  const canonicalPath = getCanonicalPath(cleanPath);

  let dynamicSeo: Partial<SeoMetadata> = {};
  let ogType: 'website' | 'article' = 'website';

  if (canonicalPath.startsWith('/services/')) {
    const slug = canonicalPath.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) {
      dynamicSeo = {
        title: service.seoTitle,
        description: service.seoDescription,
        canonical: `${SITE_URL}/services/${service.slug}`,
        ogImage: toAbsoluteUrl(service.heroImage),
        structuredDataType: 'Service',
      };
    }
  } else if (canonicalPath.startsWith('/projects/')) {
    const slug = canonicalPath.replace('/projects/', '');
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      dynamicSeo = {
        title: project.seoTitle || `${project.title} | SIMCON Technology`,
        description: project.seoDescription || project.description,
        canonical: `${SITE_URL}/projects/${project.slug}`,
        ogImage: toAbsoluteUrl(project.featuredImage),
        structuredDataType: 'Article',
      };
    }
  }

  const baseStatic = PAGE_SEO[canonicalPath] || PAGE_SEO[cleanPath] || {};
  const merged: SeoMetadata = {
    ...DEFAULT_SEO,
    ...baseStatic,
    ...dynamicSeo,
    ...(customSeo || {}),
  };

  // Always enforce canonical host https://www.simcon.co.in and alias canonical mapping
  const resolvedCanonical =
    customSeo?.canonical ||
    dynamicSeo.canonical ||
    baseStatic.canonical ||
    `${SITE_URL}${canonicalPath}`;

  return {
    ...merged,
    canonical: resolvedCanonical.replace(/^https?:\/\/simcon\.co\.in\b/i, SITE_URL),
    ogImage: toAbsoluteUrl(customSeo?.ogImage || merged.ogImage),
    ogType,
  };
}

function buildLocalBusinessSchema(office: OfficeLocation) {
  const parsed = OFFICE_STREET_MAP[office.id] || {
    streetAddress: office.address,
    postalCode: '',
  };

  return {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#office-${office.id}`,
    name: `${COMPANY_INFO.name} - ${office.city}`,
    description: office.nablCode
      ? `${office.role} (NABL ${office.nablCode}, ISO/IEC 17025:2017)`
      : office.role,
    url: `${SITE_URL}/reach`,
    telephone: office.phone,
    email: office.email,
    image: `${SITE_URL}/og-image.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: parsed.streetAddress,
      addressLocality: office.city,
      addressRegion: office.state,
      ...(parsed.postalCode ? { postalCode: parsed.postalCode } : {}),
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: office.coordinates.lat,
      longitude: office.coordinates.lng,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

function buildBreadcrumbList(canonicalPath: string) {
  const items: Array<{ name: string; item: string }> = [
    { name: 'Home', item: `${SITE_URL}/` },
  ];

  if (canonicalPath !== '/') {
    if (canonicalPath === '/about/team') {
      items.push({ name: 'About Us', item: `${SITE_URL}/about` });
      items.push({ name: 'Our Team', item: `${SITE_URL}/about/team` });
    } else if (canonicalPath.startsWith('/services/')) {
      const slug = canonicalPath.replace('/services/', '');
      const service = SERVICES.find((s) => s.slug === slug);
      items.push({ name: 'Services', item: `${SITE_URL}/services` });
      if (service) {
        items.push({ name: service.title, item: `${SITE_URL}/services/${service.slug}` });
      }
    } else if (canonicalPath.startsWith('/projects/')) {
      const slug = canonicalPath.replace('/projects/', '');
      const project = PROJECTS.find((p) => p.slug === slug);
      items.push({ name: 'Projects', item: `${SITE_URL}/projects` });
      if (project) {
        items.push({ name: project.title, item: `${SITE_URL}/projects/${project.slug}` });
      }
    } else if (ROUTE_LABELS[canonicalPath]) {
      items.push({ name: ROUTE_LABELS[canonicalPath], item: `${SITE_URL}${canonicalPath}` });
    }
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${canonicalPath}#breadcrumb`,
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export function buildStructuredData(pathname: string, seo: ResolvedSeo): Record<string, unknown> {
  const canonicalPath = getCanonicalPath(pathname);

  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo/simcon-technology-logo.webp`,
    foundingDate: String(COMPANY_INFO.foundedYear),
    taxID: '24ABDCS1149R1ZY',
    description: COMPANY_INFO.subTagline,
    telephone: COMPANY_INFO.officialPhone,
    email: COMPANY_INFO.officialEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 52, Ward 6 (Industrial)',
      addressLocality: 'Gandhidham',
      addressRegion: 'Gujarat',
      postalCode: '370201',
      addressCountry: 'IN',
    },
    sameAs: [
      COMPANY_INFO.socialLinks.linkedin,
      COMPANY_INFO.socialLinks.facebook,
      COMPANY_INFO.socialLinks.instagram,
    ],
  };

  const graph: Array<Record<string, unknown>> = [
    organization,
    ...OFFICES.map((office) => buildLocalBusinessSchema(office)),
    buildBreadcrumbList(canonicalPath),
  ];

  // Add Service schema on canonical service pages
  if (canonicalPath.startsWith('/services/')) {
    const slug = canonicalPath.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service && (CORE_SERVICE_SLUGS as readonly string[]).includes(slug)) {
      const offerItems = service.subDisciplines
        ? service.subDisciplines.map((sub) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: sub.title,
              description: sub.description,
            },
          }))
        : service.keyCapabilities.map((cap) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: cap,
            },
          }));

      graph.push({
        '@type': 'Service',
        '@id': `${seo.canonical}#service`,
        name: service.title,
        serviceType: service.category,
        description: service.fullDescription,
        url: seo.canonical,
        image: toAbsoluteUrl(service.heroImage),
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} Scope`,
          itemListElement: offerItems,
        },
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderHeadTags(seo: ResolvedSeo, jsonLd: Record<string, unknown>): string {
  const safeJson = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
  const lines = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
  ];
  if (seo.keywords) {
    lines.push(`<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`);
  }
  lines.push(
    `<meta name="author" content="${escapeHtmlAttr(COMPANY_INFO.name)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${escapeHtmlAttr(seo.canonical)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<script id="seo-structured-data" type="application/ld+json">${safeJson}</script>`,
  );
  return lines.join('\n  ');
}
