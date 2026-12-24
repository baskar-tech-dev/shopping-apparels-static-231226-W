import { useEffect } from 'react';
import { brandConfig } from '../config/brand.config';

export function toAbsoluteUrl(urlOrPath) {
  if (!urlOrPath) return `${brandConfig.siteUrl}${brandConfig.defaultOgImage}`;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const clean = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${brandConfig.siteUrl}${clean}`;
}

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (!href) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Manages document title, canonical URL, Open Graph, and Twitter Card metadata cleanly
 * without duplicating tags.
 */
export function usePageMeta({
  title,
  description,
  image,
  imageAlt,
  path = '/',
  type = 'website',
}) {
  useEffect(() => {
    const resolvedTitle = title || 'Color Nova | Discover Your Style';
    const resolvedDesc =
      description ||
      'Explore stylish apparel, fresh collections, and everyday fashion with Color Nova. Color Your Style. Define Your Identity.';
    const resolvedUrl = toAbsoluteUrl(path);
    const resolvedImage = toAbsoluteUrl(image || brandConfig.defaultOgImage);
    const resolvedAlt = imageAlt || 'Color Nova — Color Your Style. Define Your Identity.';

    document.title = resolvedTitle;
    upsertCanonical(resolvedUrl);

    upsertMeta('name', 'description', resolvedDesc);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'Color Nova');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', resolvedDesc);
    upsertMeta('property', 'og:url', resolvedUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:secure_url', resolvedImage);
    upsertMeta('property', 'og:image:alt', resolvedAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolvedTitle);
    upsertMeta('name', 'twitter:description', resolvedDesc);
    upsertMeta('name', 'twitter:image', resolvedImage);
    upsertMeta('name', 'twitter:image:alt', resolvedAlt);
  }, [title, description, image, imageAlt, path, type]);
}
