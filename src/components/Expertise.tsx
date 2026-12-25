import { useEffect, useRef } from 'react';
import type { Language, SiteContent } from '../types';
import { labels, pagePaths, serviceKeys } from '../routes';
export default function Expertise({ copy, language }: { copy: SiteContent['expertise']; language: Language }) {
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!listRef.current || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!motion.matches) entry.target.classList.add('service-arrive');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    listRef.current.querySelectorAll('article').forEach(row => observer.observe(row));
    return () => observer.disconnect();
  }, []);
  return <section id="expertise" className="section container" aria-labelledby="expertise-title">
    <p className="eyebrow">{copy.label}</p><div className="section-intro"><h2 id="expertise-title">{copy.title}</h2><p>{copy.introduction}</p></div>
    <div className="expertise-list" ref={listRef}>{copy.items.map((item, index) => <article id={`service-${index + 1}`} className="expertise-row" key={index}><span className="row-number" aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><div>{item.description.split('\n\n').map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}<a className="text-link content-link" href={pagePaths[serviceKeys[index]][language]} aria-label={`${labels[language].more}: ${item.title}`}><span className="link-label">{labels[language].more}</span><span aria-hidden="true">→</span></a></div></article>)}</div>
    <a className="text-link content-link" href={pagePaths.services[language]}><span className="link-label">{labels[language].all}</span><span aria-hidden="true">→</span></a>
  </section>;
}
