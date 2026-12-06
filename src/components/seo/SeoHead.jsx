import React, { useEffect } from 'react';

/**
 * Componente SeoHead: gerencia dinamicamente meta tags, Open Graph,
 * Twitter Cards, tags canônicas e JSON-LD Schema.org para indexação
 * no Google e citação em AI Overviews (GEO).
 */
export default function SeoHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80',
  ogType = 'website',
  schemaData = null
}) {
  const fullTitle = title.includes('Grão de Luz') 
    ? title 
    : `${title} | Grão de Luz Ateliê Botânico`;

  const baseUrl = 'https://ateliegraodeluz.com.br';
  const fullCanonical = canonicalUrl ? `${baseUrl}${canonicalUrl}` : baseUrl;

  useEffect(() => {
    // 1. Título do Documento
    document.title = fullTitle;

    // Helper para atualizar ou criar meta tags
    const setMetaTag = (selector, attributeName, attributeValue, content) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Metadados Básicos
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    // 3. Open Graph
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullCanonical);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'Grão de Luz Ateliê Botânico');
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'pt_BR');

    // 4. Twitter Card
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // 5. Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullCanonical);

    // 6. JSON-LD Schema.org Injection
    const existingScript = document.getElementById('seo-schema-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (schemaData) {
      const script = document.createElement('script');
      script.id = 'seo-schema-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaData);
      document.head.appendChild(script);
    }

    return () => {
      // Limpeza se necessário
    };
  }, [fullTitle, description, keywords, fullCanonical, ogImage, ogType, schemaData]);

  return null;
}

