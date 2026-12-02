export type Language = 'fi' | 'en';
export interface SiteContent {
  navigation: { expertise: string; about: string; contact: string; label: string; language: string; skip: string; home: string };
  hero: { eyebrow: string; title: string; description: string; primary: string };
  expertise: { label: string; title: string; introduction: string; items: { title: string; description: string }[] };
  about: { label: string; title: string; introduction: string; description: string };
  contact: { label: string; title: string; description: string; role: string; personHeading: string; companyHeading: string; domicile: string; businessId: string; email: string; phone: string; pending: string };
  footer: { businessId: string; domicile: string; pending: string; location: string };
  seo: { title: string; description: string };
}
