import { company, content } from './content';
import { canonicalUrl, site } from './site';
import type { Language } from './types';
import { serviceKeys, type PageKey } from './routes';
import { consultantContent, overviewContent, serviceContent } from './page-content';
import { breadcrumbItems } from './components/LandingPage';

type Reference = { '@id': string };
type BaseEntity<T extends string> = { '@type': T; '@id': string };
type Organization = BaseEntity<'Organization'> & {
  name: string; legalName: string; url: string; description: string; email: string; telephone: string;
  logo: { '@type': 'ImageObject'; url: string; width: number; height: number };
  identifier: { '@type': 'PropertyValue'; propertyID: string; value: string }; founder: Reference; sameAs: string[];
};
type Person = BaseEntity<'Person'> & { name: string; url: string; jobTitle: string; worksFor: Reference; sameAs: string[]; knowsAbout: string[] };
type Website = BaseEntity<'WebSite'> & { name: string; alternateName: string; url: string; publisher: Reference; inLanguage: string[] };
type Webpage = BaseEntity<'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage'> & { url: string; name: string; description: string; inLanguage: Language; isPartOf: Reference; about: Reference; mainEntity: Reference[]; breadcrumb?: Reference };
type Breadcrumb = BaseEntity<'BreadcrumbList'> & { itemListElement: { '@type': 'ListItem'; position: number; name: string; item: string }[] };
type Service = BaseEntity<'Service'> & { name: string; serviceType: string; description: string; provider: Reference; url: string; areaServed: { '@type': 'Country'; name: string } };
export interface StructuredData { '@context': 'https://schema.org'; '@graph': (Organization | Person | Website | Webpage | Service | Breadcrumb)[] }
export interface PageSeo {
  language: Language; title: string; description: string; canonical: string;
  robots: 'index, follow, max-image-preview:large'; locale: string; alternateLocale: string;
  image: string; imageAlt: string; alternates: { language: Language | 'x-default'; url: string }[]; structuredData: StructuredData;
}
export function getSeo(language: Language, page: PageKey = 'home'): PageSeo {
  const copy = content[language], canonical = canonicalUrl(language, page), root = canonicalUrl('fi');
  const pageCopy = page === 'home' ? copy.seo : page === 'contact' ? { title: language === 'fi' ? 'Yhteystiedot | Qaavio Oy' : 'Contact | Qaavio Oy', description: language === 'fi' ? 'Ota yhteyttä Qaavio Oy:hyn. Juha-Matti Niiranen, seniori QA-konsultti: sähköposti, puhelin sekä yrityksen yhteystiedot ja Y-tunnus.' : 'Get in touch with Qaavio Oy. Contact Juha-Matti Niiranen, Senior QA consultant, by email or phone. View company details and Business ID.' } : page === 'services' ? overviewContent[language] : page === 'consultant' ? consultantContent[language] : serviceContent[language][page];
  const organization = { '@id': `${root}#organization` }, founder = { '@id': `${root}#founder` }, website = { '@id': `${root}#website` };
  const services: Service[] = copy.expertise.items.map((item, index) => ({
    '@type': 'Service', '@id': `${root}#service-${index + 1}`, name: item.title, serviceType: item.title,
    description: serviceContent[language][serviceKeys[index]].introduction, provider: organization, url: canonicalUrl(language, serviceKeys[index]),
    areaServed: { '@type': 'Country', name: 'Finland' },
  }));
  return {
    language, title: pageCopy.title, description: pageCopy.description, canonical,
    robots: 'index, follow, max-image-preview:large', locale: site.locales[language], alternateLocale: site.locales[language === 'fi' ? 'en' : 'fi'],
    image: new URL(site.sharingImages[language], site.origin).href,
    imageAlt: language === 'fi' ? 'Qaavio — Laatua ohjelmistoihin. Selkeyttä kehitykseen.' : 'Qaavio — Better software quality. Smoother development.',
    alternates: [...site.languages.map(lang => ({ language: lang, url: canonicalUrl(lang, page) })), { language: 'x-default', url: canonicalUrl('fi', page) }],
    structuredData: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', ...organization, name: company.name, legalName: company.name, url: root,
        description: copy.seo.description, email: company.email, telephone: company.phone.replace(/\s/g, ''),
        logo: { '@type': 'ImageObject', url: new URL(site.touchIcon, site.origin).href, width: 180, height: 180 },
        identifier: { '@type': 'PropertyValue', propertyID: 'Y-tunnus', value: company.businessId }, founder, sameAs: [company.companyLinkedinUrl] },
      { '@type': 'Person', ...founder, name: company.person, url: canonicalUrl(language, 'consultant'), jobTitle: copy.contact.role, worksFor: organization,
        sameAs: [company.linkedinUrl], knowsAbout: copy.expertise.items.map(item => item.title) },
      { '@type': 'WebSite', ...website, name: site.name, alternateName: company.name, url: root, publisher: organization, inLanguage: [...site.languages] },
      { '@type': page === 'consultant' ? 'AboutPage' : page === 'contact' ? 'ContactPage' : page === 'services' ? 'CollectionPage' : 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: pageCopy.title, description: pageCopy.description,
        inLanguage: language, isPartOf: website, about: page === 'consultant' ? founder : organization,
        mainEntity: page === 'contact' ? [organization] : page === 'consultant' ? [founder] : services.filter((_, index) => page === 'home' || page === 'services' || serviceKeys[index] === page).map(service => ({ '@id': service['@id'] })),
        ...(page !== 'home' ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}) },
      ...services,
      ...(page === 'home' ? [] : [{ '@type': 'BreadcrumbList' as const, '@id': `${canonical}#breadcrumb`, itemListElement: breadcrumbItems(language, page).map((crumb, index) => ({ '@type': 'ListItem' as const, position: index + 1, name: crumb.title, item: new URL(crumb.path, site.origin).href })) }]),
    ] },
  };
}
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}
export function renderSeoHead(language: Language, page: PageKey = 'home'): string {
  const seo = getSeo(language, page);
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
