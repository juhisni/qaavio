import { company } from '../content';
import type { SiteContent } from '../types';

export default function Footer({ copy }: { copy: SiteContent['footer'] }) {
  return <footer className="container footer">
    <p>© {new Date().getFullYear()} {company.name}</p>
    <p>{copy.businessId}: {company.businessId || copy.pending}</p>
    <p>{copy.domicile}: {company.domicile || copy.pending}</p>
    <p>{copy.location}</p>
  </footer>;
}
