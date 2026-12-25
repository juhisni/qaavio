import type { Language, SiteContent } from '../types';
import { site } from '../site';
import { labels, pagePaths, serviceKeys, type PageKey, type ServiceKey } from '../routes';
interface Props { copy: SiteContent['navigation']; language: Language; page?: PageKey }
export default function Header({ copy, language, page = 'home' }: Props) {
  const text = labels[language];
  return <header className="header" id="top"><div className="container header-inner">
    <a className="wordmark" href={page === 'home' ? '#top' : pagePaths.home[language]} aria-label={copy.home}><img src={site.wordmark} alt="" width="1910" height="540" /></a>
    <nav aria-label={copy.label}>
      <a href={pagePaths.home[language]} aria-current={page === 'home' ? 'page' : undefined}>{text.home}</a>
      <a href={pagePaths.services[language]} aria-current={page === 'services' ? 'page' : serviceKeys.includes(page as ServiceKey) ? 'location' : undefined}>{text.services}</a>
      <a href={pagePaths.consultant[language]} aria-current={page === 'consultant' ? 'page' : undefined}>{text.consultant}</a>
      <a href={pagePaths.contact[language]} aria-current={page === 'contact' ? 'page' : undefined}>{text.contact}</a>
    </nav>
    <div className="language-switch" role="group" aria-label={copy.language}>
      {site.languages.map((lang, index) => <span className="language-option" key={lang}>
        {index > 0 && <span aria-hidden="true">/</span>}
        <a href={pagePaths[page][lang]} lang={lang} hrefLang={lang} aria-label={lang === 'fi' ? 'FI – Suomeksi' : 'EN – In English'} aria-current={language === lang ? 'page' : undefined}
          onClick={event => { event.currentTarget.href = `${pagePaths[page][lang]}${window.location.hash}`; }}>{lang.toUpperCase()}</a>
      </span>)}
    </div>
  </div></header>;
}
