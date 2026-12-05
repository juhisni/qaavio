import type { Language, SiteContent } from '../types';
interface Props { copy: SiteContent['navigation']; language: Language; onLanguageChange: (language: Language) => void }
export default function Header({ copy, language, onLanguageChange }: Props) {
  return <header className="header" id="top"><div className="container header-inner">
    <a className="wordmark" href="#top" aria-label={copy.home}><img src="/qaavio-wordmark-light-check-4-long10.svg" alt="" width="1910" height="540" /></a>
    <nav aria-label={copy.label}><a href="#expertise">{copy.expertise}</a><a href="#about">{copy.about}</a><a href="#contact">{copy.contact}</a></nav>
    <div className="language-switch" role="group" aria-label={copy.language}>
      <button type="button" lang="fi" aria-label="Suomeksi" aria-pressed={language === 'fi'} onClick={() => onLanguageChange('fi')}>FI</button><span aria-hidden="true">/</span>
      <button type="button" lang="en" aria-label="In English" aria-pressed={language === 'en'} onClick={() => onLanguageChange('en')}>EN</button>
    </div>
  </div></header>;
}
