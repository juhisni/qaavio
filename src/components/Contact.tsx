import { company } from '../content';
import type { Language, SiteContent } from '../types';
import { labels } from '../routes';
import { Breadcrumbs } from './LandingPage';

export default function Contact({ copy, standalone = false, language = 'fi' }: { copy: SiteContent['contact']; standalone?: boolean; language?: Language }) {
  const DetailHeading = standalone ? 'h2' : 'h3';
  return <section id="contact" className={standalone ? 'contact-page' : 'contact'} aria-labelledby="contact-title">
    {standalone && <div className="landing-intro"><div className="container">
      <Breadcrumbs language={language} page="contact" />
      <p className="eyebrow">{company.name}</p>
      <h1 id="contact-title">{labels[language].contact}</h1>
      <p className="landing-description">{copy.description}</p>
    </div></div>}
    <div className="container section">
      {!standalone && <><p className="eyebrow">{copy.label}</p>
        <h2 id="contact-title">{copy.title}</h2>
        <p className="contact-description">{copy.description}</p></>}
      <div className="contact-details">
        <section aria-labelledby="person-title" className="contact-person">
          <DetailHeading id="person-title">{copy.personHeading}</DetailHeading>
          <div className="contact-links">
            <div><p className="contact-person-name">{company.person}</p><p className="contact-role">{copy.role}</p></div>
            <div className="contact-field"><p className="contact-field-label">{copy.email}</p><a className="text-link" href={`mailto:${company.personalEmail}`}>{company.personalEmail}</a></div>
            <div className="contact-field"><p className="contact-field-label">{copy.phone}</p><a className="text-link" href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></div>
            {company.linkedinUrl && <a className="text-link" href={company.linkedinUrl} target="_blank" rel="noopener noreferrer"><span className="link-label">LinkedIn</span><span aria-hidden="true">↗</span></a>}
          </div>
        </section>
        <section aria-labelledby="company-title" className="contact-business">
          <DetailHeading id="company-title">{copy.companyHeading}</DetailHeading>
          <p className="contact-person-name">{company.name}</p>
          <dl className="company-details">
            <div><dt>{copy.businessId}</dt><dd>{company.businessId || copy.pending}</dd></div>
            <div><dt>{copy.domicile}</dt><dd>{company.domicile || copy.pending}</dd></div>
            <div><dt>{copy.email}</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
          </dl>
        </section>
      </div>
    </div>
  </section>;
}
