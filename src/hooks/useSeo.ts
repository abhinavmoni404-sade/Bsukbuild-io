import { useEffect } from 'react';

interface SeoOptions {
  title: string;
  description: string;
  noIndex?: boolean;
}

export function useSeo({ title, description, noIndex = false }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string, createTag?: () => HTMLElement) => {
      let element = document.querySelector(selector);
      if (!element && createTag) {
        element = createTag();
        document.head.appendChild(element);
      }
      if (element) {
        element.setAttribute(attribute, value);
      }
    };

    setMeta('meta[name="description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      return m;
    });
    setMeta('meta[property="og:title"]', 'content', title, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      return m;
    });
    setMeta('meta[property="og:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      return m;
    });
    setMeta('meta[name="twitter:title"]', 'content', title, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:title');
      return m;
    });
    setMeta('meta[name="twitter:description"]', 'content', description, () => {
      const m = document.createElement('meta');
      m.setAttribute('name', 'twitter:description');
      return m;
    });

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    setMeta('link[rel="canonical"]', 'href', canonicalUrl, () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    });
    setMeta('meta[property="og:url"]', 'content', canonicalUrl, () => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:url');
      return m;
    });
    setMeta(
      'meta[name="robots"]',
      'content',
      noIndex ? 'noindex, nofollow' : 'index, follow',
      () => {
        const m = document.createElement('meta');
        m.setAttribute('name', 'robots');
        return m;
      },
    );
  }, [title, description, noIndex]);
}
