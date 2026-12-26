import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoMetadata } from '@/data/seo';
import { getSeoForPath, buildStructuredData } from '@/utils/seoBuilder';

interface SEOHeadProps {
  customSeo?: Partial<SeoMetadata>;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ customSeo }) => {
  const location = useLocation();
  const seoConfig = getSeoForPath(location.pathname, customSeo);
  const schemaData = buildStructuredData(location.pathname, seoConfig);

  useEffect(() => {
    // 1. Update Title
    document.title = seoConfig.title;

    // 2. Helper to set or create meta tag
    const setMetaTag = (attrName: string, attrVal: string, content: string) => {
      let meta = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attrName, attrVal);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Remove legacy property="twitter:*" tags if any exist
    document.querySelectorAll('meta[property^="twitter:"]').forEach((el) => el.remove());

    // 3. Standard SEO meta tags
    setMetaTag('name', 'title', seoConfig.title);
    setMetaTag('name', 'description', seoConfig.description);
    if (seoConfig.keywords) {
      setMetaTag('name', 'keywords', seoConfig.keywords);
    }

    // 4. Open Graph
    setMetaTag('property', 'og:type', seoConfig.ogType);
    setMetaTag('property', 'og:title', seoConfig.title);
    setMetaTag('property', 'og:description', seoConfig.description);
    setMetaTag('property', 'og:url', seoConfig.canonical);
    setMetaTag('property', 'og:image', seoConfig.ogImage);

    // 5. Twitter (name="twitter:*")
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', seoConfig.canonical);
    setMetaTag('name', 'twitter:title', seoConfig.title);
    setMetaTag('name', 'twitter:description', seoConfig.description);
    setMetaTag('name', 'twitter:image', seoConfig.ogImage);

    // 6. Update Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seoConfig.canonical);

    // 7. Inject Structured Data JSON-LD (@graph)
    let script = document.getElementById('seo-structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaData);
  }, [seoConfig, schemaData]);

  return null;
};
