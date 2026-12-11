import type { Language, SiteContent } from '../types';
import { site } from '../site';
interface Props { copy: SiteContent['navigation']; language: Language }
export default function Header({ copy, language }: Props) {
  return <header className="header" id="top"><div className="container header-inner">
    <a className="wordmark" href="#top" aria-label={copy.home}><img src={site.wordmark} alt="" width="1910" height="540" /></a>
    <nav aria-label={copy.label}><a href="#expertise">{copy.expertise}</a><a href="#about">{copy.about}</a><a href="#contact">{copy.contact}</a></nav>
    <div className="language-switch" role="group" aria-label={copy.language}>
      {site.languages.map((lang, index) => <span className="language-option" key={lang}>
        {index > 0 && <span aria-hidden="true">/</span>}
        <a href={site.paths[lang]} lang={lang} hrefLang={lang} aria-label={lang === 'fi' ? 'FI – Suomeksi' : 'EN – In English'} aria-current={language === lang ? 'page' : undefined}
          onClick={event => { event.currentTarget.href = `${site.paths[lang]}${window.location.hash}`; }}>{lang.toUpperCase()}</a>
      </span>)}
    </div>
  </div></header>;
}
