import { useEffect } from 'react';

interface SeoConfig {
  title: string;
  ogTitle?: string;
  description: string;
  ogDescription?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | null;
}

const PRODUCTION_SITE_URL = 'https://tmsolution.in';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSeo({
  title,
  ogTitle,
  description,
  ogDescription,
  canonicalPath,
  ogType = 'website',
  ogImage,
  jsonLd,
}: SeoConfig) {
  useEffect(() => {
    document.title = title;

    const currentOrigin =
      window.location.hostname === 'tmsolution.in' ||
      window.location.hostname === 'www.tmsolution.in'
        ? PRODUCTION_SITE_URL
        : window.location.origin;

    const resolvedPath = canonicalPath ?? window.location.pathname;
    const resolvedUrl = `${currentOrigin}${resolvedPath}`;
    const resolvedImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${currentOrigin}${ogImage}`
      : `${currentOrigin}/og.jpg`;

    const socialTitle = ogTitle || title;
    const socialDescription = ogDescription || description;

    upsertCanonical(resolvedUrl);
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', socialTitle);
    upsertMeta('property', 'og:description', socialDescription);
    upsertMeta('property', 'og:url', resolvedUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:secure_url', resolvedImage);
    upsertMeta('name', 'twitter:title', socialTitle);
    upsertMeta('name', 'twitter:description', socialDescription);
    upsertMeta('name', 'twitter:image', resolvedImage);

    // Optional Google Search Console & Bing Webmaster HTML tag tokens via Vite env
    const googleToken = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined;
    if (googleToken && googleToken.trim()) {
      upsertMeta('name', 'google-site-verification', googleToken.trim());
    }

    const bingToken = import.meta.env.VITE_BING_SITE_VERIFICATION as string | undefined;
    if (bingToken && bingToken.trim()) {
      upsertMeta('name', 'msvalidate.01', bingToken.trim());
    }

    // Inject or clean up dynamic route-specific JSON-LD script
    const scriptId = 'tm-dynamic-jsonld';
    const existing = document.getElementById(scriptId);
    if (jsonLd) {
      const scriptEl = existing || document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.textContent = JSON.stringify(jsonLd);
      if (!existing) {
        document.head.appendChild(scriptEl);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [title, ogTitle, description, ogDescription, canonicalPath, ogType, ogImage, jsonLd]);
}
