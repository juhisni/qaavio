import { company, content } from './content';
import { canonicalUrl, site } from './site';
import type { Language } from './types';

type Reference = { '@id': string };
type BaseEntity<T extends string> = { '@type': T; '@id': string };
type Organization = BaseEntity<'Organization'> & {
  name: string; legalName: string; url: string; description: string; email: string; telephone: string;
  logo: { '@type': 'ImageObject'; url: string; width: number; height: number };
  identifier: { '@type': 'PropertyValue'; propertyID: string; value: string }; founder: Reference;
};
type Person = BaseEntity<'Person'> & { name: string; jobTitle: string; worksFor: Reference; sameAs: string[]; knowsAbout: string[] };
type Website = BaseEntity<'WebSite'> & { name: string; alternateName: string; url: string; publisher: Reference; inLanguage: string[] };
type Webpage = BaseEntity<'WebPage'> & { url: string; name: string; description: string; inLanguage: Language; isPartOf: Reference; about: Reference; mainEntity: Reference[] };
type Service = BaseEntity<'Service'> & { name: string; serviceType: string; description: string; provider: Reference; url: string; areaServed: { '@type': 'Country'; name: string } };
export interface StructuredData { '@context': 'https://schema.org'; '@graph': (Organization | Person | Website | Webpage | Service)[] }
export interface PageSeo {
  language: Language; title: string; description: string; canonical: string;
  robots: 'index, follow, max-image-preview:large'; locale: string; alternateLocale: string;
  image: string; imageAlt: string; alternates: { language: Language | 'x-default'; url: string }[]; structuredData: StructuredData;
}
export function getSeo(language: Language): PageSeo {
  const copy = content[language], canonical = canonicalUrl(language), root = canonicalUrl('fi');
  const organization = { '@id': `${root}#organization` }, founder = { '@id': `${root}#founder` }, website = { '@id': `${root}#website` };
  const services: Service[] = copy.expertise.items.map((item, index) => ({
    '@type': 'Service', '@id': `${root}#service-${index + 1}`, name: item.title, serviceType: item.title,
    description: item.description.replace(/\n\n/g, ' '), provider: organization, url: `${canonical}#service-${index + 1}`,
    areaServed: { '@type': 'Country', name: 'Finland' },
  }));
  return {
    language, title: copy.seo.title, description: copy.seo.description, canonical,
    robots: 'index, follow, max-image-preview:large', locale: site.locales[language], alternateLocale: site.locales[language === 'fi' ? 'en' : 'fi'],
    image: new URL(site.sharingImages[language], site.origin).href,
    imageAlt: language === 'fi' ? 'Qaavio — Laatua ohjelmistoihin. Selkeyttä kehitykseen.' : 'Qaavio — Better software quality. Smoother development.',
    alternates: [...site.languages.map(lang => ({ language: lang, url: canonicalUrl(lang) })), { language: 'x-default', url: root }],
    structuredData: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', ...organization, name: company.name, legalName: company.name, url: root,
        description: copy.seo.description, email: company.email, telephone: company.phone.replace(/\s/g, ''),
        logo: { '@type': 'ImageObject', url: new URL(site.touchIcon, site.origin).href, width: 180, height: 180 },
        identifier: { '@type': 'PropertyValue', propertyID: 'Y-tunnus', value: company.businessId }, founder },
      { '@type': 'Person', ...founder, name: company.person, jobTitle: copy.contact.role, worksFor: organization,
        sameAs: [company.linkedinUrl], knowsAbout: copy.expertise.items.map(item => item.title) },
      { '@type': 'WebSite', ...website, name: site.name, alternateName: company.name, url: root, publisher: organization, inLanguage: [...site.languages] },
      { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: copy.seo.title, description: copy.seo.description,
        inLanguage: language, isPartOf: website, about: organization, mainEntity: services.map(service => ({ '@id': service['@id'] })) },
      ...services,
    ] },
  };
}
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}
export function renderSeoHead(language: Language): string {
  const seo = getSeo(language);
  const meta = (key: string, value: string, property = false) => `<meta ${property ? 'property' : 'name'}="${key}" content="${escapeHtml(value)}" />`;
  return [
    `<title>${escapeHtml(seo.title)}</title>`, meta('description', seo.description), meta('robots', seo.robots),
    `<link rel="canonical" href="${seo.canonical}" />`,
    ...seo.alternates.map(alternate => `<link rel="alternate" hreflang="${alternate.language}" href="${alternate.url}" />`),
    meta('og:type', 'website', true), meta('og:site_name', company.name, true), meta('og:url', seo.canonical, true),
    meta('og:title', seo.title, true), meta('og:description', seo.description, true), meta('og:locale', seo.locale, true), meta('og:locale:alternate', seo.alternateLocale, true),
    meta('og:image', seo.image, true), meta('og:image:type', 'image/png', true), meta('og:image:width', '1200', true), meta('og:image:height', '630', true), meta('og:image:alt', seo.imageAlt, true),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', seo.title), meta('twitter:description', seo.description), meta('twitter:image', seo.image), meta('twitter:image:alt', seo.imageAlt),
    `<script type="application/ld+json">${JSON.stringify(seo.structuredData).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}
