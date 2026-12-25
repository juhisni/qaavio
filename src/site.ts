import type { Language } from './types';
import { pagePaths, type PageKey } from './routes';

/** Canonical production origin; never infer public URLs from a preview hostname. */
export const site = {
  origin: 'https://qaavio.fi', name: 'Qaavio',
  paths: pagePaths.home, locales: { fi: 'fi_FI', en: 'en_GB' },
  wordmark: '/qaavio-wordmark-light-check-4-long10.svg', favicon: '/favicon-check-4-long10.svg',
  iconPng: '/favicon-check-4-long10.png', touchIcon: '/apple-touch-icon-check-4-long10.png',
  sharingImages: { fi: '/social-preview-check-4-long10.png', en: '/social-preview-en.png' },
  languages: ['fi', 'en'],
} as const;
export function canonicalUrl(language: Language, page: PageKey = 'home'): string { return new URL(pagePaths[page][language], site.origin).href; }
export function languageForPath(pathname: string): Language { return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fi'; }
