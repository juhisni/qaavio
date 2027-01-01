import { company, content } from '../content';
import { consultantContent, overviewContent, serviceContent } from '../page-content';
import type { ContentSection } from '../page-content';
import { labels, pagePaths, serviceKeys, type PageKey, type ServiceKey } from '../routes';
import type { Language } from '../types';

export function breadcrumbItems(language: Language, page: PageKey) {
  const text = labels[language];
  const items = [{ title: text.home as string, path: pagePaths.home[language] as string }];
  if (page === 'home') return items;
  if (page === 'contact') return [...items, { title: text.contact, path: pagePaths.contact[language] }];
  if (page !== 'consultant') items.push({ title: text.services, path: pagePaths.services[language] });
  if (page === 'consultant') items.push({ title: text.consultant, path: pagePaths.consultant[language] });
  else if (page !== 'services') items.push({ title: serviceContent[language][page].heading, path: pagePaths[page][language] });
  return items;
}
export function Breadcrumbs({ language, page }: { language: Language; page: PageKey }) {
  const crumbs = breadcrumbItems(language, page);
  return <nav className="breadcrumbs" aria-label={labels[language].breadcrumbs}><ol>{crumbs.map((crumb, index) => <li key={crumb.path}>{index === crumbs.length - 1 ? <span aria-current="page">{crumb.title}</span> : <a href={crumb.path}>{crumb.title}</a>}</li>)}</ol></nav>;
}
function Sections({ sections }: { sections: ContentSection[] }) {
  return <div className="detail-sections">{sections.map(section => <section className="detail-section" key={section.title}>
    <h2>{section.title}</h2><div>{section.paragraphs?.map(p => <p key={p}>{p}</p>)}
      {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
    </div></section>)}</div>;
}
export default function LandingPage({ language, page }: { language: Language; page: Exclude<PageKey, 'home' | 'contact'> }) {
  const text = labels[language];
  const isService = serviceKeys.includes(page as ServiceKey);
  const copy = page === 'services' ? overviewContent[language] : page === 'consultant' ? consultantContent[language] : serviceContent[language][page];
  const serviceList = <section className="related-services" aria-labelledby="related-title"><h2 id="related-title">{isService ? text.related : language === 'fi' ? 'Valitse tarpeeseenne sopiva palvelu' : 'Find the right service for your needs'}</h2><div className="service-grid">{serviceKeys.filter(key => key !== page).map(key => {
    const index = serviceKeys.indexOf(key);
    return <article key={key}><a className="service-card" href={pagePaths[key][language]}><h3><span className="link-label">{serviceContent[language][key].heading}</span><span aria-hidden="true">→</span></h3><p>{content[language].expertise.items[index].description.split('\n\n')[0]}</p></a></article>;
  })}</div></section>;
  return <>
    <div className={`landing-intro${page === 'consultant' ? ' consultant-surface' : ''}`}><div className="container">
      <Breadcrumbs language={language} page={page} />
      <div className={page === 'consultant' ? 'consultant-intro' : undefined}>
        <div className="landing-heading"><p className="eyebrow">{page === 'consultant' ? text.consultant : text.services}</p><h1>{copy.heading}</h1></div>
        {page === 'consultant' && <div className="consultant-photo"><img className="consultant-portrait" src="/images/juha-matti-niiranen-480.webp" srcSet="/images/juha-matti-niiranen-480.webp 480w, /images/juha-matti-niiranen-960.webp 960w" sizes="(min-width: 900px) 320px, (min-width: 600px) 200px, 112px" width="960" height="960" alt={company.person} fetchPriority="high" decoding="async" /></div>}
        <div className="landing-summary"><p className="landing-description">{copy.introduction}</p>
          <a className="text-link landing-cta" href={pagePaths.contact[language]}><span className="link-label">{content[language].hero.primary}</span><span aria-hidden="true">→</span></a>
          {page === 'consultant' && <p className="profile-link"><a className="text-link" href={company.linkedinUrl} target="_blank" rel="noopener noreferrer"><span className="link-label">LinkedIn</span><span aria-hidden="true">↗</span></a></p>}
        </div>
      </div>
    </div></div>
    <div className="container section landing-body">
      {page === 'services' && serviceList}
      {isService && <nav className="service-navigation" aria-label={language === 'fi' ? 'Palveluiden navigaatio' : 'Service navigation'}>
        <a className="text-link" href={pagePaths.services[language]}><span className="link-label">{text.all}</span><span aria-hidden="true">→</span></a>
      </nav>}
      <Sections sections={copy.sections} />
      {isService && <aside className="consultant-note"><h2>{text.consultant}</h2><p>{language === 'fi' ? 'Palvelun taustalla on laadunvarmistuksen kokemus vuodesta 2017 sekä testausarkkitehdin ja lead-testaajan osaaminen. Toimimme osana asiakkaan kehitystyötä.' : 'The service draws on software QA experience since 2017 and Test Architect and Lead Tester expertise. We work alongside your development teams.'}</p><a className="text-link content-link" href={pagePaths.consultant[language]}><span className="link-label">{text.profile}</span><span aria-hidden="true">→</span></a></aside>}
      {page !== 'services' && serviceList}
    </div>
  </>;
}
