import { useEffect } from 'react';
import { site } from '../data/site';
import { buildJsonLd, getRouteMeta } from '../data/seo';

export default function usePageMeta({ title, desc, path, robots }) {
  useEffect(() => {
    const meta = getRouteMeta(path, {
      ...(title ? { title } : {}),
      ...(desc ? { desc } : {}),
      ...(robots ? { robots } : {}),
    });

    document.title = meta.title;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', String(content));
    };

    setMeta('name', 'description', meta.desc);
    setMeta('name', 'robots', meta.robots);

    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name);
    setMeta('property', 'og:locale', 'en_IN');
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.desc);
    setMeta('property', 'og:url', meta.url);
    setMeta('property', 'og:image', meta.ogImageUrl);
    setMeta('property', 'og:image:width', meta.ogImageWidth);
    setMeta('property', 'og:image:height', meta.ogImageHeight);
    setMeta('property', 'og:image:type', meta.ogImageType);
    setMeta('property', 'og:image:alt', meta.ogImageAlt);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.desc);
    setMeta('name', 'twitter:image', meta.ogImageUrl);
    setMeta('name', 'twitter:image:alt', meta.ogImageAlt);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', meta.url);

    let ld = document.head.querySelector('script[type="application/ld+json"]');
    if (!ld) {
      ld = document.createElement('script');
      ld.setAttribute('type', 'application/ld+json');
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(buildJsonLd(meta));
  }, [title, desc, path, robots]);
}
