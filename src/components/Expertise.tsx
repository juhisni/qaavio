import { useEffect, useRef } from 'react';
import type { SiteContent } from '../types';
export default function Expertise({ copy }: { copy: SiteContent['expertise'] }) {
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
    <div className="expertise-list" ref={listRef}>{copy.items.map((item, index) => <article id={`service-${index + 1}`} className="expertise-row" key={index}><span className="row-number" aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><div>{item.description.split('\n\n').map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div></article>)}</div>
  </section>;
}
