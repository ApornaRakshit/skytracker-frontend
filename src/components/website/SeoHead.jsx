import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { resolveMediaUrl } from '../../services/api';

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead() {
  const { pathname } = useLocation();
  const { settings } = useSite();

  useEffect(() => {
    const seoGlobal = settings.seo_global || {};
    const seoPages = settings.seo_pages || {};
    const general = settings.general || {};
    const social = settings.social || {};

    const pageMeta = seoPages[pathname] || {};
    const siteName = seoGlobal.site_name || general.company_name || 'AI Workspace Center';
    const siteUrl = (seoGlobal.site_url || window.location.origin).replace(/\/$/, '');

    const title = pageMeta.title || seoGlobal.site_name || general.seo_title || siteName;
    const description = pageMeta.description || general.seo_description || '';
    const keywords = pageMeta.keywords || '';
    const canonical = pageMeta.canonical || `${siteUrl}${pathname}`;
    const ogImage = resolveMediaUrl(pageMeta.og_image || seoGlobal.default_og_image || '');
    const robots = pageMeta.noindex ? 'noindex, nofollow' : 'index, follow';

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'google-site-verification', seoGlobal.google_verification || '');
    upsertMeta('name', 'msvalidate.01', seoGlobal.bing_verification || '');

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', siteName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);

    upsertLink('canonical', canonical);

    // Organization & Website JSON-LD Structured Data
    const sameAs = Object.values(social).filter(Boolean);
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: seoGlobal.organization_name || siteName,
          url: siteUrl,
          ...(seoGlobal.organization_logo ? { logo: resolveMediaUrl(seoGlobal.organization_logo) } : {}),
          ...(sameAs.length ? { sameAs } : {})
        },
        {
          '@type': 'WebSite',
          name: siteName,
          url: siteUrl
        }
      ]
    };

    let script = document.getElementById('seo-json-ld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-json-ld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, [pathname, settings]);

  return null;
}
