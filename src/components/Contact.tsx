import { company } from '../content';
import type { SiteContent } from '../types';

export default function Contact({ copy }: { copy: SiteContent['contact'] }) {
  return <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="container section">
      <p className="eyebrow">{copy.label}</p>
      <h2 id="contact-title">{copy.title}</h2>
      <p className="contact-description">{copy.description}</p>
      <div className="contact-details">
        <section aria-labelledby="person-title" className="contact-person">
          <h3 id="person-title">{copy.personHeading}</h3>
          <div className="contact-links">
            <div><p className="contact-person-name">{company.person}</p><p className="contact-role">{copy.role}</p></div>
            <div className="contact-field"><p className="contact-field-label">{copy.email}</p><a className="text-link" href={`mailto:${company.personalEmail}`}>{company.personalEmail}</a></div>
            <div className="contact-field"><p className="contact-field-label">{copy.phone}</p><a className="text-link" href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></div>
            {company.linkedinUrl && <a className="text-link" href={company.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span aria-hidden="true">↗</span></a>}
          </div>
        </section>
        <section aria-labelledby="company-title" className="contact-business">
          <h3 id="company-title">{copy.companyHeading}</h3>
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
