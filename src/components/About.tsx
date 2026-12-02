import type { SiteContent } from '../types';
export default function About({ copy }: { copy: SiteContent['about'] }) {
  return <section id="about" className="about" aria-labelledby="about-title"><div className="container section"><p className="eyebrow">{copy.label}</p><div className="about-layout"><div><h2 id="about-title">{copy.title}</h2></div><div className="about-copy"><p className="about-introduction">{copy.introduction}</p><p>{copy.description}</p></div></div></div></section>;
}
