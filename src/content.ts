import type { Language, SiteContent } from './types';

// Shared company details used by both language versions.
export const company = {
  name: 'Qaavio Oy', person: 'Juha-Matti Niiranen', email: 'juha-matti@qaavio.fi', phone: '+358 44 068 1897', personalEmail: 'juha-matti@qaavio.fi',
  linkedinUrl: 'https://fi.linkedin.com/in/juha-matti-niiranen', companyLinkedinUrl: 'https://www.linkedin.com/company/qaavio/', businessId: '3671463-8', domicile: 'Kuopio',
};

export const content: Record<Language, SiteContent> = {
  fi: {
    navigation: { label: 'Päänavigaatio', language: 'Sivuston kieli', skip: 'Siirry sisältöön', home: 'Qaavio – etusivu' },
    hero: { eyebrow: 'Laadunvarmistus · Tekninen konsultointi', title: 'Laatua ohjelmistoihin. Selkeyttä kehitykseen.', description: 'Autamme yrityksiä ja organisaatioita varmistamaan ohjelmistojen laadun koko kehitystyön ajan. Tunnistamme puutteita jo suunnitelmissa ja selvitämme toteutuksen ongelmia niiden juurisyihin asti, jotta kehitystyö etenee kohti toimivia ratkaisuja.', primary: 'Ota yhteyttä' },
    expertise: {
      label: '01 / Palvelut', title: 'Palvelut', introduction: 'Asiantuntija-apua ohjelmistojen laadun parantamiseen ja kehitystyön sujuvoittamiseen.',
      items: [
        { title: 'Laadunvarmistuksen arviointi ja suunnittelu', description: 'Kun laadunvarmistuksen painopisteet tai kattavuus ovat epäselviä, arvioimme kokonaisuuden ja laadimme tavoitteisiin ja riskeihin perustuvan suunnitelman. Selkeytämme vastuut, tarvittavat ympäristöt ja testidatan sekä tunnistamme jatkuvasti toimintamallin kehityskohteita.' },
        { title: 'Testauksen johtaminen ja koordinointi', description: 'Kun testaus tarvitsee vetäjän ja yhteisen tilannekuvan, huolehdimme etenemisestä ja ohjaamme testaajien työtä. Kokoamme testitulokset, avoimet virheet ja riskit, jotta tiedätte, mitä on varmistettu ja mikä vaatii vielä huomiota.' },
        { title: 'Ohjelmistotestaus ja testiautomaatio', description: 'Kun uuden ominaisuuden toimivuus tai muutosten vaikutukset pitää varmistaa, toteutamme tarvittavan testauksen eri menetelmillä. Aloitamme mahdollisimman varhain ja rakennamme ylläpidettävää testiautomaatiota keskeisten toimintojen ja muutosten testaamiseen.' },
        { title: 'Määrittelyn ja teknisen suunnittelun tuki', description: 'Kun suunnitelmat jättävät tulkinnanvaraa tai ratkaisun vaikutukset ovat epäselviä, tarkennamme vaatimuksia, määrittelyjä ja teknisiä suunnitelmia. Autamme arvioimaan, voidaanko ratkaisu toteuttaa ja sen toimivuus osoittaa. Selvitämme myös teknisten ongelmien juurisyitä.' },
      ],
    },
    about: { label: '02 / Asiantuntija', title: 'Asiantuntijamme', introduction: 'Testausarkkitehdin ja lead-testaajan osaaminen yhdistyy käytännön tekniseen työhön. Näin suunnitelmia, toteutusta ja testausta voidaan arvioida saman tavoitteen pohjalta.', description: 'Asiantuntijamme on työskennellyt ohjelmistojen laadunvarmistuksen parissa vuodesta 2017. Osaaminen kattaa laadunvarmistuksen suunnittelun, testauksen johtamisen, testiautomaation ja teknisen ongelmanratkaisun.' },
    contact: { label: '03 / Yhteystiedot', title: 'Jutellaan.', description: 'Keskustellaan kehitystyönne tilanteesta ja siitä, mihin tarvitsette tukea. Sovitaan yhdessä, miten voimme auttaa parantamaan ohjelmiston laatua.', role: 'Perustaja, Seniori QA-konsultti', personHeading: 'Yhteyshenkilö', companyHeading: 'Yrityksen tiedot', domicile: 'Kotipaikka', businessId: 'Y-tunnus', email: 'Sähköposti', phone: 'Puhelin', pending: 'Lisätään myöhemmin' },
    footer: { businessId: 'Y-tunnus', domicile: 'Kotipaikka', pending: 'Lisätään myöhemmin', location: 'Suomi / Finland' },
    seo: { title: 'Ohjelmistotestaus ja laadunvarmistus | Qaavio Oy', description: 'Qaavio Oy tarjoaa ohjelmistotestausta, testiautomaatiota ja testauksen johtamista sekä tukea laadunvarmistuksen suunnitteluun, määrittelyyn ja tekniseen suunnitteluun.' },
  },
  en: {
    navigation: { label: 'Main navigation', language: 'Website language', skip: 'Skip to content', home: 'Qaavio – home' },
    hero: { eyebrow: 'Quality Assurance · Technical Consulting', title: 'Better software quality. Smoother development.', description: 'We help businesses and organisations build quality into software throughout development. We uncover gaps in plans and investigate implementation problems down to their root causes, helping development progress towards working solutions.', primary: 'Get in touch' },
    expertise: {
      label: '01 / Services', title: 'Services', introduction: 'Expert support to improve software quality and make development run more smoothly.',
      items: [
        { title: 'Quality Assurance Assessment & Planning', description: 'When QA priorities or coverage are unclear, we assess the whole approach and create a plan based on your goals and risks. We clarify responsibilities, environments and test data needs, while continually identifying improvements to ways of working.' },
        { title: 'Test Leadership & Coordination', description: 'When testing needs a lead and a shared view of progress, we coordinate the work and guide testers. We bring together results, unresolved defects and risks, so you know what has been verified and what still needs attention.' },
        { title: 'Software Testing & Test Automation', description: 'When you need to verify a new feature or understand the impact of changes, we carry out the testing using appropriate methods. We start as early as possible and build maintainable automation to test key functions and changes.' },
        { title: 'Requirements & Technical Design Support', description: 'When plans leave room for interpretation or the impact of a solution is unclear, we refine requirements, specifications and technical plans. We help assess whether a solution can be built and how its behaviour can be verified. We also investigate technical root causes.' },
      ],
    },
    about: { label: '02 / Consultant', title: 'Our consultant', introduction: 'Test Architect and Lead Tester expertise, combined with hands-on technical work. This brings a shared goal to the assessment of plans, implementation and testing.', description: 'Our consultant has worked in software quality assurance since 2017. His expertise covers QA planning, test leadership, test automation and technical problem-solving.' },
    contact: { label: '03 / Contact', title: 'Let’s talk.', description: 'Let’s discuss your development work and where you need support. Together, we can agree on how to help improve your software’s quality.', role: 'Founder, Senior QA consultant', personHeading: 'Your contact', companyHeading: 'Company details', domicile: 'Registered domicile', businessId: 'Business ID', email: 'Email', phone: 'Phone', pending: 'To be added' },
    footer: { businessId: 'Business ID', domicile: 'Registered domicile', pending: 'To be added', location: 'Finland / Suomi' },
    seo: { title: 'Software Testing & QA Consulting | Qaavio Oy', description: 'Qaavio Oy provides software testing, test automation and test leadership, alongside quality assurance planning, requirements review and technical design support.' },
  },
};
