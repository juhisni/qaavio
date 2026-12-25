import { useEffect } from 'react';
import { content } from './content';
import type { Language } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import { labels, pagePaths, type PageKey } from './routes';

export default function App({ language, year, page = 'home' }: { language: Language; year: number; page?: PageKey }) {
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
    <Header copy={copy.navigation} language={language} page={page} />
    <main id="main" tabIndex={-1}>
      {page === 'home' ? <><Hero copy={copy.hero} /><Expertise copy={copy.expertise} language={language} /><About copy={copy.about} language={language} /><Contact copy={copy.contact} /></> : page === 'contact' ? <Contact copy={copy.contact} standalone language={language} /> : <>
        <LandingPage language={language} page={page} />
        <section id="contact" className="contact" aria-labelledby="contact-title"><div className="container section"><p className="eyebrow">{labels[language].contact}</p><h2 id="contact-title">{copy.contact.title}</h2><p className="contact-description">{copy.contact.description}</p><a className="primary-action contact-action" href={pagePaths.contact[language]}><span className="link-label">{copy.hero.primary}</span><span aria-hidden="true">→</span></a></div></section>
      </>}
    </main><Footer copy={copy.footer} year={year} language={language} />
  </>;
}
