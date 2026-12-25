export const pagePaths = {
  home: { fi: '/', en: '/en/' },
  services: { fi: '/palvelut/', en: '/en/services/' },
  qa: { fi: '/palvelut/laadunvarmistus/', en: '/en/services/quality-assurance/' },
  leadership: { fi: '/palvelut/testauksen-johtaminen/', en: '/en/services/test-management/' },
  testing: { fi: '/palvelut/ohjelmistotestaus-ja-testiautomaatio/', en: '/en/services/software-testing-and-test-automation/' },
  requirements: { fi: '/palvelut/vaatimusmaarittely-ja-tekninen-suunnittelu/', en: '/en/services/requirements-engineering-and-technical-design/' },
  consultant: { fi: '/asiantuntija/', en: '/en/consultant/' },
  contact: { fi: '/yhteystiedot/', en: '/en/contact/' },
} as const;
export type PageKey = keyof typeof pagePaths;
export const serviceKeys = ['qa', 'leadership', 'testing', 'requirements'] as const;
export type ServiceKey = typeof serviceKeys[number];
export const pageKeys = Object.keys(pagePaths) as PageKey[];
export const allRoutes = pageKeys.flatMap(page => (['fi', 'en'] as const).map(language => ({ page, language, path: pagePaths[page][language] })));
export function pageForPath(pathname: string): PageKey | undefined {
  const normalized = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  return allRoutes.find(route => route.path === normalized)?.page;
}
export const labels = {
  fi: { home: 'Etusivu', services: 'Palvelut', consultant: 'Asiantuntija', contact: 'Yhteystiedot', more: 'Tutustu palveluun', profile: 'Tutustu asiantuntijaan', all: 'Kaikki palvelut', related: 'Muut palvelut', breadcrumbs: 'Murupolku', companyLinkedin: 'Qaavio Oy LinkedInissä' },
  en: { home: 'Home', services: 'Services', consultant: 'Consultant', contact: 'Contact', more: 'Explore the service', profile: 'Meet our consultant', all: 'All services', related: 'Related services', breadcrumbs: 'Breadcrumbs', companyLinkedin: 'Qaavio Oy on LinkedIn' },
} as const;
