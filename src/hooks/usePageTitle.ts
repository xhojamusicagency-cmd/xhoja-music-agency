import { useEffect } from 'react';

const BASE_TITLE = 'Xhoja Music Agency';
const DEFAULT_DESCRIPTION =
  'Curated live music for events in Boston and Los Angeles. Founded by Alexander Xhoja, Berklee College of Music full-scholarship pianist.';

/**
 * Sets the document title and meta description for a page.
 * - `pageTitle` becomes `{pageTitle} | Xhoja Music Agency`
 * - `description` overrides the default meta description for SEO
 * - `noIndex` (e.g. the 404 page) adds a noindex robots tag and skips the
 *   canonical tag, since a non-existent page shouldn't claim to be canonical.
 * Also updates Open Graph + Twitter description tags so the page renders well when shared.
 */
export default function usePageTitle(pageTitle?: string, description?: string, noIndex?: boolean) {
  useEffect(() => {
    // Title
    document.title = pageTitle
      ? `${pageTitle} | ${BASE_TITLE}`
      : `${BASE_TITLE} | Live Music for Events in Boston & Los Angeles`;

    // Meta description (and OG/Twitter mirrors)
    const desc = description || DEFAULT_DESCRIPTION;
    const tags: Array<[string, string]> = [
      ['name', 'description'],
      ['property', 'og:description'],
      ['name', 'twitter:description'],
    ];
    tags.forEach(([attr, key]) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', desc);
    });

    // Mirror the page title to Open Graph + Twitter title too
    const fullTitle = pageTitle
      ? `${pageTitle} | ${BASE_TITLE}`
      : `${BASE_TITLE} | Live Music for Events in Boston & Los Angeles`;
    ['og:title', 'twitter:title'].forEach((key) => {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', fullTitle);
    });

    // Robots directive — noindex pages that shouldn't be crawled (e.g. 404)
    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (noIndex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.remove();
    }

    // Canonical URL — helps Google de-dupe. Skipped on noindex pages, since a
    // page that doesn't exist shouldn't assert itself as the canonical URL.
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (noIndex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `https://www.xhojamusicagency.com${window.location.pathname}`);
    }
  }, [pageTitle, description, noIndex]);
}
