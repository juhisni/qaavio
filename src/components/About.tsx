import type { Language, SiteContent } from '../types';
import { labels, pagePaths } from '../routes';
export default function About({ copy, language }: { copy: SiteContent['about']; language: Language }) {
  return <section id="about" className="about" aria-labelledby="about-title"><div className="container section"><p className="eyebrow">{copy.label}</p><div className="about-layout"><div><h2 id="about-title">{copy.title}</h2></div><div className="about-copy"><p className="about-introduction">{copy.introduction}</p><p>{copy.description}</p><a className="text-link content-link" href={pagePaths.consultant[language]}><span className="link-label">{labels[language].profile}</span><span aria-hidden="true">→</span></a></div></div></div></section>;
}
