import type { Language, SiteContent } from './types';

// Shared company details used by both language versions.
export const company = {
  name: 'Qaavio Oy', person: 'Juha-Matti Niiranen', email: 'juha-matti@qaavio.fi', phone: '+358 44 068 1897', personalEmail: 'juha-matti@qaavio.fi',
  linkedinUrl: 'https://fi.linkedin.com/in/juha-matti-niiranen', businessId: '3671463-8', domicile: 'Kuopio',
};

export const content: Record<Language, SiteContent> = {
  fi: {
    navigation: { expertise: 'Palvelut', about: 'Qaavio', contact: 'Yhteystiedot', label: 'Päänavigaatio', language: 'Sivuston kieli', skip: 'Siirry sisältöön', home: 'Qaavio – etusivu' },
    hero: { eyebrow: 'Laadunvarmistus · Tekninen konsultointi', title: 'Laatua ohjelmistoihin. Selkeyttä kehitykseen.', description: 'Autamme yrityksiä ja organisaatioita kehittämään laadukkaita, tarpeitaan vastaavia ohjelmistoja. Tuomme laadunvarmistuksen osaksi kehitystyötä ensimmäisistä suunnitelmista toimivaan ratkaisuun.', primary: 'Ota yhteyttä' },
    expertise: {
      label: '01 / Palvelut', title: 'Palvelut', introduction: 'Asiantuntija-apua ohjelmistojen laadun parantamiseen ja kehitystyön sujuvoittamiseen.',
      items: [
        { title: 'Laadunvarmistuksen arviointi ja suunnittelu', description: 'Arvioimme laadunvarmistuksen kokonaisuutena ja suunnittelemme sen asiakkaan tavoitteiden, ohjelmiston vaatimusten ja riskien pohjalta. Huomioimme testauksen lisäksi kehitystyön käytännöt, vastuut ja tekniset edellytykset.\n\nTunnistamme jatkuvasti toimintamallin kehityskohteita ja autamme parantamaan käytäntöjä, jotta ne tukevat ohjelmiston laatua koko kehityksen ajan.' },
        { title: 'Testauksen johtaminen ja koordinointi', description: 'Koordinoimme testauksen etenemistä, ohjaamme testaajien työtä ja kokoamme tulokset ymmärrettäväksi tilannekuvaksi. Nostamme avoimet virheet ja riskit päätöksenteon tueksi.' },
        { title: 'Ohjelmistotestaus ja testiautomaatio', description: 'Suunnittelemme ja toteutamme testausta eri menetelmillä ja kehityksen eri vaiheissa, ensimmäisistä suunnitelmista valmiin ohjelmiston varmistamiseen. Rakennamme ja kehitämme kattavaa testiautomaatiota.\n\nAloitamme laadun varmistamisen mahdollisimman varhain, jotta puutteet havaitaan ennen niiden etenemistä toteutukseen.' },
        { title: 'Määrittelyn ja teknisen suunnittelun tuki', description: 'Tarkastelemme ja tarkennamme vaatimuksia, määrittelyjä ja teknistä dokumentaatiota kehitystyön alusta lähtien. Autamme muuttamaan asiakkaan tarpeet toteutuskelpoisiksi ja testattaviksi ratkaisuiksi sekä arvioimme suunnitteluvaihtoehtoja ja muutosten vaikutuksia.\n\nRatkaisemme teknisiä ongelmia tarvittaessa juurisyihin ja lähdekoodiin asti.' },
      ],
    },
    about: { label: '02 / Qaavio', title: 'Asiantuntijamme', introduction: 'Ymmärrämme asiakkaan tarpeet ja ohjelmiston teknisen kokonaisuuden. Siksi pystymme tunnistamaan ongelmia ajoissa ja auttamaan kehitystyötä eteenpäin.', description: 'Asiantuntijamme on työskennellyt ohjelmistojen laadunvarmistuksen parissa vuodesta 2017 lähtien. Testauksen johtaminen ja käytännön tekninen työ ovat tuoneet vahvan pohjan suunnitelmien viemiselle toimiviksi ratkaisuiksi yhdessä asiakkaan tiimien kanssa.' },
    contact: { label: '03 / Yhteystiedot', title: 'Jutellaan.', description: 'Keskustellaan tavoitteistanne ja siitä, miten voimme auttaa kehittämään laadukkaita, tarpeisiinne sopivia ohjelmistoja.', role: 'Perustaja, Seniori QA-konsultti', personHeading: 'Yhteyshenkilö', companyHeading: 'Yrityksen tiedot', domicile: 'Kotipaikka', businessId: 'Y-tunnus', email: 'Sähköposti', phone: 'Puhelin', pending: 'Lisätään myöhemmin' },
    footer: { businessId: 'Y-tunnus', domicile: 'Kotipaikka', pending: 'Lisätään myöhemmin', location: 'Suomi / Finland' },
    seo: { title: 'Ohjelmistotestaus ja laadunvarmistus | Qaavio Oy', description: 'Qaavio Oy tarjoaa ohjelmistotestausta, testiautomaatiota ja testauksen johtamista sekä tukea laadunvarmistuksen suunnitteluun, määrittelyyn ja tekniseen suunnitteluun.' },
  },
  en: {
    navigation: { expertise: 'Services', about: 'About Qaavio', contact: 'Contact', label: 'Main navigation', language: 'Website language', skip: 'Skip to content', home: 'Qaavio – home' },
    hero: { eyebrow: 'Quality Assurance · Technical Consulting', title: 'Better software quality. Smoother development.', description: 'We help businesses and organisations develop high-quality software that meets their needs. We make quality assurance part of development, from initial plans to a working solution.', primary: 'Get in touch' },
    expertise: {
      label: '01 / Services', title: 'Services', introduction: 'Expert support to improve software quality and make development run more smoothly.',
      items: [
        { title: 'Quality Assurance Assessment & Planning', description: 'We assess quality assurance as a whole and plan it around your goals, software requirements and risks. Alongside testing, we consider development practices, responsibilities and technical prerequisites.\n\nWe continually identify opportunities to improve ways of working and help refine practices to support software quality throughout development.' },
        { title: 'Test Leadership & Coordination', description: 'We coordinate testing, guide testers and bring results together into a clear picture of progress and quality. We highlight unresolved defects and risks to support informed decisions.' },
        { title: 'Software Testing & Test Automation', description: 'We plan and carry out testing using different methods across development stages, from initial plans to verifying the finished software. We build and develop comprehensive test automation.\n\nWe start quality assurance as early as possible to identify gaps before they reach implementation.' },
        { title: 'Requirements & Technical Design Support', description: 'We review and refine requirements, specifications and technical documentation from the start of development. We help turn your needs into feasible, testable solutions and assess design options and the impact of changes.\n\nWe solve technical problems, investigating root causes and source code where needed.' },
      ],
    },
    about: { label: '02 / About Qaavio', title: 'Our consultant', introduction: 'We understand your needs and the wider technical context of your software. This helps us identify issues early and keep development moving forward.', description: 'Our consultant has worked in software quality assurance since 2017. Test leadership and hands-on technical work have provided a strong foundation for turning plans into working solutions alongside your teams.' },
    contact: { label: '03 / Contact', title: 'Let’s talk.', description: 'Let’s discuss your goals and how we can help you develop high-quality software that meets your needs.', role: 'Founder, Senior QA consultant', personHeading: 'Your contact', companyHeading: 'Company details', domicile: 'Registered domicile', businessId: 'Business ID', email: 'Email', phone: 'Phone', pending: 'To be added' },
    footer: { businessId: 'Business ID', domicile: 'Registered domicile', pending: 'To be added', location: 'Finland / Suomi' },
    seo: { title: 'Software Testing & QA Consulting | Qaavio Oy', description: 'Qaavio Oy provides software testing, test automation and test leadership, alongside quality assurance planning, requirements review and technical design support.' },
  },
};
