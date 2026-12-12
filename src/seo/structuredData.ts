import { FAQ_ITEMS } from '../data/landingContent';
import type { SeoRouteMeta } from './seoRoutes';
import type { SiteConfig } from './siteConfig';

export function buildStructuredData(route: SeoRouteMeta, config: SiteConfig): Record<string, unknown>[] {
  const canonicalUrl = `${config.siteUrl}${route.path === '/' ? '/' : route.path}`;
  const orgId = `${config.siteUrl}/#organization`;
  const websiteId = `${config.siteUrl}/#website`;

  const schemas: Record<string, unknown>[] = [];

  const organization: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: config.business.brandName,
    legalName: config.business.legalName,
    url: `${config.siteUrl}/`,
    logo: `${config.siteUrl}/og/evidenow-og-default.jpg`,
    slogan: config.business.tagline,
    areaServed: {
      '@type': 'State',
      name: 'Kerala',
      containedInPlace: {
        '@type': 'Country',
        name: 'India',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: config.business.email,
        telephone: config.business.phoneDisplay,
        areaServed: 'IN-KL',
        availableLanguage: ['English', 'Malayalam'],
      },
    ],
  };

  if (config.socialProfiles.length > 0) {
    organization.sameAs = config.socialProfiles;
  }

  schemas.push(organization);

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: config.business.brandName,
    url: `${config.siteUrl}/`,
    inLanguage: ['en-IN', 'ml-IN'],
    publisher: {
      '@id': orgId,
    },
  });

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    inLanguage: route.lang,
    isPartOf: {
      '@id': websiteId,
    },
  });

  if (route.breadcrumbs.length > 1) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${config.siteUrl}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  if (
    route.id === 'school-bus-tracking' ||
    route.id === 'school-transport-management' ||
    route.id === 'school-bus-tracking-for-parents' ||
    route.id === 'ml-school-bus-tracking'
  ) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'EvideNow School',
      serviceType: 'School Bus Tracking and Transportation Management',
      provider: { '@id': orgId },
      areaServed: 'Kerala, India',
      audience: {
        '@type': 'Audience',
        audienceType: 'Schools, Parents, and Student Transport Coordinators',
      },
      url: canonicalUrl,
      description: route.description,
    });
  }

  if (
    route.id === 'private-bus-tracking' ||
    route.id === 'bus-fleet-management' ||
    route.id === 'passengers' ||
    route.id === 'ml-private-bus-tracking'
  ) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'EvideNow Transit',
      serviceType: 'Private Bus Live Tracking and Fleet Management',
      provider: { '@id': orgId },
      areaServed: 'Kerala, India',
      audience: {
        '@type': 'Audience',
        audienceType: 'Daily Bus Commuters and Private Bus Operators',
      },
      url: canonicalUrl,
      description: route.description,
    });
  }

  if (
    route.id === 'school-bus-tracking' ||
    route.id === 'private-bus-tracking' ||
    route.id === 'passengers'
  ) {
    const appData: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: route.id === 'school-bus-tracking' ? 'EvideNow School' : 'EvideNow Transit',
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Android, iOS, Web',
      publisher: { '@id': orgId },
      url: canonicalUrl,
      description: route.description,
    };

    const installUrls = [
      config.appLinks.androidAppUrl,
      config.appLinks.iosAppUrl,
    ].filter((u): u is string => Boolean(u));

    if (installUrls.length === 1) {
      appData.installUrl = installUrls[0];
    } else if (installUrls.length > 1) {
      appData.installUrl = installUrls;
    }

    schemas.push(appData);
  }

  if (route.id === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (route.id === 'blog-post' && route.blogPost) {
    const post = route.blogPost;
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription,
      image: `${config.siteUrl}${post.featuredImage}`,
      datePublished: post.publishedDate,
      dateModified: post.modifiedDate,
      inLanguage: post.lang,
      author: {
        '@type': 'Organization',
        name: post.author.name,
      },
      publisher: {
        '@id': orgId,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    });
  }

  return schemas;
}
