import { company } from '../content';
import type { Language, SiteContent } from '../types';
import { labels } from '../routes';

export default function Footer({ copy, year, language }: { copy: SiteContent['footer']; year: number; language: Language }) {
  return <footer className="container footer">
    <p>© {year} {company.name}</p>
    <p>{copy.businessId}: {company.businessId || copy.pending}</p>
    <p>{copy.domicile}: {company.domicile || copy.pending}</p>
    <p>{copy.location}</p>
    <a className="footer-link" href={company.companyLinkedinUrl} target="_blank" rel="noopener noreferrer">{labels[language].companyLinkedin}</a>
  </footer>;
}
