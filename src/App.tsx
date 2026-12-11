import { useEffect } from 'react';
import { content } from './content';
import type { Language } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App({ language, year }: { language: Language; year: number }) {
  const copy = content[language];
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return <>
    <a className="skip-link" href="#main">{copy.navigation.skip}</a>
    <Header copy={copy.navigation} language={language} />
    <main id="main" tabIndex={-1}>
      <Hero copy={copy.hero} /><Expertise copy={copy.expertise} /><About copy={copy.about} />
      <Contact copy={copy.contact} />
    </main><Footer copy={copy.footer} year={year} />
  </>;
}
