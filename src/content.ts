import type { Language, SiteContent } from './types';

// Shared company details used by both language versions.
export const company = {
  name: 'Qaavio Oy', person: 'Juha-Matti Niiranen', email: 'juha-matti@qaavio.fi', phone: '+358 44 068 1897', personalEmail: 'juha-matti@qaavio.fi',
  linkedinUrl: 'https://fi.linkedin.com/in/juha-matti-niiranen', businessId: '3671463-8', domicile: 'Kuopio',
};

export const content: Record<Language, SiteContent> = {
  fi: {
    navigation: { expertise: 'Palvelut', about: 'Qaavio', contact: 'Yhteystiedot', label: 'Päänavigaatio', language: 'Sivuston kieli', skip: 'Siirry sisältöön', home: 'Qaavio – etusivu' },
    hero: { eyebrow: 'Laadunvarmistus · Konsultointi', title: 'Laatua ohjelmistoihin. Selkeyttä kehitykseen.', description: 'Autamme yrityksiä ja organisaatioita kehittämään tarpeitaan vastaavia ohjelmistoja. Tuomme laadunvarmistuksen osaksi kehitystyötä ja autamme varmistamaan, että asiakkaan tarpeet välittyvät toimiviksi ratkaisuiksi.', primary: 'Ota yhteyttä' },
    expertise: {
      label: '01 / Palvelut', title: 'Palvelut', introduction: 'Asiantuntija-apua ohjelmistojen laadun parantamiseen ja kehitystyön sujuvoittamiseen.',
      items: [
        { title: 'Laadunvarmistuksen suunnittelu', description: 'Suunnittelemme testauksen ja toimintatavat asiakkaan tavoitteiden pohjalta. Näin laatu huomioidaan kehitystyön alusta asti.' },
        { title: 'Testauksen johtaminen', description: 'Autamme tiimejä organisoimaan testauksen ja viemään sitä eteenpäin. Pidämme tavoitteet selkeinä ja muodostamme kokonaiskuvan ohjelmiston laadusta.' },
        { title: 'Testaus ja automaatio', description: 'Testaamme ohjelmistojen toimivuutta ja kehitämme tarpeeseen sopivaa testiautomaatiota. Autamme havaitsemaan virheet ja varmistamaan muutosten toimivuuden.' },
        { title: 'Tekninen asiantuntijatyö', description: 'Selkeytämme vaatimuksia ja autamme löytämään toteutuskelpoisia ratkaisuja. Ratkaisemme teknisiä ongelmia yhdessä tiimien kanssa ja arvioimme vaikutuksia koko ohjelmistoon.' },
      ],
    },
    about: { label: '02 / Qaavio', title: 'Asiantuntijamme', introduction: 'Ymmärrämme asiakkaan tarpeet ja ohjelmiston teknisen kokonaisuuden. Siksi pystymme tunnistamaan ongelmia ajoissa ja auttamaan kehitystyötä eteenpäin.', description: 'Asiantuntijallamme on kokemusta laadunvarmistuksen johtamisesta ja käytännön teknisestä työstä. Tämä auttaa viemään suunnitelmia toimiviksi ratkaisuiksi yhdessä asiakkaan tiimien kanssa.' },
    contact: { label: '03 / Yhteystiedot', title: 'Jutellaan.', description: 'Keskustellaan tavoitteistanne ja siitä, miten voimme auttaa kehittämään laadukkaita, tarpeisiinne sopivia ohjelmistoja.', role: 'Perustaja, Seniori QA-konsultti', personHeading: 'Yhteyshenkilö', companyHeading: 'Yrityksen tiedot', domicile: 'Kotipaikka', businessId: 'Y-tunnus', email: 'Sähköposti', phone: 'Puhelin', pending: 'Lisätään myöhemmin' },
    footer: { businessId: 'Y-tunnus', domicile: 'Kotipaikka', pending: 'Lisätään myöhemmin', location: 'Suomi / Finland' },
    seo: { title: 'Qaavio | Ohjelmistojen laadunvarmistus ja IT-konsultointi', description: 'Qaavio Oy tarjoaa asiantuntija-apua ohjelmistojen laadunvarmistukseen, testauksen johtamiseen, automaatioon ja teknisiin ratkaisuihin.' },
  },
  en: {
    navigation: { expertise: 'Services', about: 'About', contact: 'Contact', label: 'Main navigation', language: 'Website language', skip: 'Skip to content', home: 'Qaavio – home' },
    hero: { eyebrow: 'Quality Assurance · Consulting', title: 'Better software quality. Smoother development.', description: 'We help businesses and organisations develop software that meets their needs. We make quality assurance part of development, helping turn your needs into solutions that work.', primary: 'Get in touch' },
    expertise: {
      label: '01 / Services', title: 'Services', introduction: 'Expert support to improve software quality and make development run more smoothly.',
      items: [
        { title: 'Quality Assurance Planning', description: 'We plan testing and establish working practices around your goals, making quality part of development from the start.' },
        { title: 'Test Leadership', description: 'We help teams organise and manage testing, keeping goals clear and providing an overall picture of software quality.' },
        { title: 'Testing & Automation', description: 'We test software and develop test automation that fits your needs, helping identify defects and verify that changes work as intended.' },
        { title: 'Technical Consulting', description: 'We clarify requirements and help find practical technical solutions. We resolve issues with your teams and assess their impact on the software as a whole.' },
      ],
    },
    about: { label: '02 / About Qaavio', title: 'Our consultant', introduction: 'We understand your needs and the wider technical context of your software. This helps us identify issues early and keep development moving forward.', description: 'Our consultant brings experience in quality assurance leadership and hands-on technical work, helping turn plans into working solutions alongside your teams.' },
    contact: { label: '03 / Contact', title: 'Let’s talk.', description: 'Let’s discuss your goals and how we can help you develop high-quality software that meets your needs.', role: 'Founder, Senior QA consultant', personHeading: 'Your contact', companyHeading: 'Company details', domicile: 'Registered domicile', businessId: 'Business ID', email: 'Email', phone: 'Phone', pending: 'To be added' },
    footer: { businessId: 'Business ID', domicile: 'Registered domicile', pending: 'To be added', location: 'Finland / Suomi' },
    seo: { title: 'Qaavio | Quality Assurance & IT Consulting', description: 'Qaavio Oy provides expertise in software quality assurance, test leadership, automation and technical solutions.' },
  },
};
