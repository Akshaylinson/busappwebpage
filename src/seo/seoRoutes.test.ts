import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAllIndexableRoutes,
  isPrivateOrExcludedPath,
  normalizePathname,
  resolveSeoRoute,
} from './seoRoutes';
import { getPublishedBlogPosts } from './blogPosts';
import { getSiteConfig } from './siteConfig';
import { buildStructuredData } from './structuredData';
import { injectSeoIntoTemplate } from './ssrHtml';

test('all indexable SEO routes have unique titles, descriptions, and canonical paths', () => {
  const routes = getAllIndexableRoutes();
  assert.ok(routes.length >= 19, `Expected >= 19 indexable routes, got ${routes.length}`);

  const paths = new Set<string>();
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    assert.ok(route.title.trim().length > 15, `Title too short for ${route.path}`);
    assert.ok(route.description.trim().length > 60, `Description too short for ${route.path}`);
    assert.ok(route.h1.trim().length > 5, `H1 missing for ${route.path}`);
    assert.equal(paths.has(route.path), false, `Duplicate canonical path: ${route.path}`);
    assert.equal(titles.has(route.title), false, `Duplicate title: ${route.title}`);
    assert.equal(
      descriptions.has(route.description),
      false,
      `Duplicate description on: ${route.path}`
    );

    paths.add(route.path);
    titles.add(route.title);
    descriptions.add(route.description);
  }
});

test('hreflang pairs are strictly reciprocal and bilingual pages carry correct lang codes', () => {
  const routes = getAllIndexableRoutes();
  const byPath = new Map(routes.map((r) => [r.path, r]));

  for (const route of routes) {
    if (route.path.startsWith('/ml')) {
      assert.equal(route.lang, 'ml-IN', `Expected ml-IN for ${route.path}`);
    }
    if (route.hreflangPair) {
      const enTarget = byPath.get(route.hreflangPair.enPath);
      const mlTarget = byPath.get(route.hreflangPair.mlPath);
      assert.ok(enTarget, `Missing enPath target ${route.hreflangPair.enPath}`);
      assert.ok(mlTarget, `Missing mlPath target ${route.hreflangPair.mlPath}`);
      assert.deepEqual(enTarget.hreflangPair, mlTarget.hreflangPair);
    }
  }
});

test('private routes and unpublished blog drafts are excluded from public resolution', () => {
  assert.equal(isPrivateOrExcludedPath('/admin'), true);
  assert.equal(isPrivateOrExcludedPath('/admin/users'), true);
  assert.equal(isPrivateOrExcludedPath('/dashboard'), true);
  assert.equal(isPrivateOrExcludedPath('/track/school-01'), true);
  assert.equal(isPrivateOrExcludedPath('/driver'), true);
  assert.equal(isPrivateOrExcludedPath('/api/enquiries'), true);

  assert.equal(resolveSeoRoute('/admin'), null);
  assert.equal(resolveSeoRoute('/track/secret-token'), null);
  assert.equal(resolveSeoRoute('/blog/draft-upcoming-district-onboarding-notes'), null);
  assert.equal(resolveSeoRoute('/does-not-exist'), null);
});

test('trailing slash and query normalization resolves routes cleanly', () => {
  assert.equal(normalizePathname('/school-bus-tracking/'), '/school-bus-tracking');
  assert.equal(normalizePathname('/ml/?utm_source=google'), '/ml');
  assert.equal(normalizePathname('/'), '/');
  assert.equal(resolveSeoRoute('/school-bus-tracking/')?.id, 'school-bus-tracking');
});

test('structured data builder emits valid truthful JSON-LD schemas', () => {
  const config = getSiteConfig('https://evidenow.in');
  for (const route of getAllIndexableRoutes()) {
    const schemas = buildStructuredData(route, config);
    assert.ok(schemas.length >= 3, `Expected Organization, WebSite, WebPage for ${route.path}`);
    const serialized = JSON.stringify(schemas);
    assert.equal(serialized.includes('aggregateRating'), false, 'Must not fabricate ratings');
    assert.equal(serialized.includes('Fake'), false);
  }
});

test('SSR template injection produces semantic HTML, canonical URL, and noindex on 404', () => {
  const baseTemplate = `<!doctype html><html lang="en"><head><title>Old</title></head><body><div id="root"></div></body></html>`;
  const config = getSiteConfig('https://evidenow.in');

  const schoolRoute = resolveSeoRoute('/school-bus-tracking')!;
  const schoolHtml = injectSeoIntoTemplate(baseTemplate, schoolRoute, config);
  assert.ok(schoolHtml.includes('<html lang="en-IN"'));
  assert.ok(schoolHtml.includes('<link rel="canonical" href="https://evidenow.in/school-bus-tracking" />'));
  assert.ok(schoolHtml.includes('hreflang="ml-IN" href="https://evidenow.in/ml/school-bus-tracking"'));
  assert.ok(schoolHtml.includes('<h1>Smarter School Bus Tracking for Kerala Schools</h1>'));

  const notFoundHtml = injectSeoIntoTemplate(baseTemplate, null, config);
  assert.ok(notFoundHtml.includes('<meta name="robots" content="noindex, nofollow" />'));
  assert.ok(notFoundHtml.includes('<h1>Page Not Found</h1>'));

  assert.ok(getPublishedBlogPosts().length >= 5);
});
