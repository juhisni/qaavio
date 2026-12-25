import type { SiteContent } from '../types';

export default function Hero({ copy }: { copy: SiteContent['hero'] }) {
  return <div className="hero-surface"><img className="hero-photo" src="/images/hero-pier.webp" width="1672" height="941" alt="" fetchPriority="high" decoding="async" /><section className="hero container" aria-labelledby="hero-title">
    <p className="eyebrow"><span className="accent-square" aria-hidden="true" />{copy.eyebrow}</p>
    <h1 id="hero-title">{copy.title.split(/(?<=\.)\s+/).map((line, index) => <span className="hero-title-line" key={index}>{index > 0 && ' '}{line}</span>)}</h1>
    <div className="hero-bottom">
      <p className="hero-description">{copy.description}</p>
      <a className="hero-contact primary-action" href="#contact"><span className="link-label">{copy.primary}</span><span aria-hidden="true">→</span></a>
    </div>
  </section></div>;
}
