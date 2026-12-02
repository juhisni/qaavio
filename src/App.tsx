import { useEffect, useState } from 'react';
import { content } from './content';
import type { Language } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const languageKey = 'qaavio-language';
export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem(languageKey) === 'en' ? 'en' : 'fi'; }
    catch { return 'fi'; }
  });
  const copy = content[language];
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.seo.title;
    const metadata: Record<string, string> = {
      'meta[name="description"]': copy.seo.description,
      'meta[property="og:title"]': copy.seo.title,
      'meta[property="og:description"]': copy.seo.description,
      'meta[property="og:locale"]': language === 'fi' ? 'fi_FI' : 'en_GB',
      'meta[name="twitter:title"]': copy.seo.title,
      'meta[name="twitter:description"]': copy.seo.description,
    };
    Object.entries(metadata).forEach(([selector, value]) => document.querySelector(selector)?.setAttribute('content', value));
  }, [language, copy]);
  function changeLanguage(next: Language) {
    setLanguage(next);
    try { localStorage.setItem(languageKey, next); } catch { /* Switching works even if storage is blocked. */ }
  }
  return <>
    <a className="skip-link" href="#main">{copy.navigation.skip}</a>
    <Header copy={copy.navigation} language={language} onLanguageChange={changeLanguage} />
    <main id="main" tabIndex={-1}>
      <Hero copy={copy.hero} /><Expertise copy={copy.expertise} /><About copy={copy.about} />
      <Contact copy={copy.contact} />
    </main><Footer copy={copy.footer} />
  </>;
}
