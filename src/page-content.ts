import type { Language } from './types';
import type { ServiceKey } from './routes';

export interface ContentSection { title: string; paragraphs?: string[]; items?: string[] }
export interface LandingContent {
  title: string; description: string; heading: string; introduction: string;
  sections: ContentSection[];
}
export const serviceContent: Record<Language, Record<ServiceKey, LandingContent>> = {
  fi: {
    qa: {
      title: 'Laadunvarmistus ja testausstrategia | Qaavio Oy',
      description: 'Laadunvarmistuksen arviointi ja suunnittelu ohjelmiston tavoitteiden ja riskien pohjalta. Selkeä testausstrategia, vastuut ja jatkuvasti kehittyvät käytännöt.',
      heading: 'Laadunvarmistuksen arviointi ja suunnittelu',
      introduction: 'Kun laadunvarmistuksen kattavuus tai suunta on epäselvä, autamme valitsemaan oikeat painopisteet. Saatte tavoitteisiin ja riskeihin perustuvan suunnitelman siitä, mitä varmistetaan, miten ja kenen vastuulla.',
      sections: [
        { title: 'Kokonaiskuva laadunvarmistuksesta', paragraphs: ['Palvelu sopii uuden kehitystyön käynnistämiseen ja nykyisten käytäntöjen arviointiin. Tarkastelemme laadunvarmistusta kokonaisuutena: ohjelmiston vaatimuksia, laaturiskejä, testauksen kattavuutta, kehitystyön käytäntöjä ja vastuita. Arvioimme myös ympäristöjen, datan ja käyttöoikeuksien tarpeet.'] },
        { title: 'Arviosta toteuttamiskelpoiseksi suunnitelmaksi', items: ['Tunnistamme laaturiskit ja sovimme, millä kriteereillä laatua arvioidaan.', 'Suunnittelemme testausstrategian ja testiarkkitehtuurin: mitä testataan, missä vaiheessa ja millä tasoilla.', 'Arvioimme testiautomaation roolin sekä testiympäristöjen, testidatan ja käyttöoikeuksien tarpeet.', 'Selkeytämme vastuut, prioriteetit ja tulosten seurannan osana kehitystyötä.'] },
        { title: 'Mitä työstä jää käyttöön?', paragraphs: ['Sovimme työn alussa, mitä suunnitelmia ja arvioita tarvitaan. Niitä voivat olla nykytilan arvio, priorisoitu kehityssuunnitelma sekä testausstrategia tai testaussuunnitelma, jossa tavoitteet, vastuut ja tarvittavat ympäristöt, testidata ja käyttöoikeudet on kuvattu.', 'Suunnitelma auttaa kohdentamaan työn merkittävimpiin riskeihin ja tekee jäljellä olevat epävarmuudet näkyviksi. Tunnistamme jatkuvasti toimintamallin kehityskohteita ja tarkennamme käytäntöjä havaintojen perusteella.'] },
      ],
    },
    leadership: {
      title: 'Testauksen johtaminen ja koordinointi | Qaavio Oy',
      description: 'Testauksen koordinointia, testaajien ohjausta ja selkeä tilannekuva laadusta. Tuomme testitulokset, avoimet virheet ja riskit päätöksenteon tueksi.',
      heading: 'Testauksen johtaminen ja koordinointi',
      introduction: 'Kun testaus tarvitsee yhteisen suunnan ja vastuullisen vetäjän, huolehdimme sen käytännön etenemisestä. Saatte ajantasaisen tiedon testauksen kattavuudesta, avoimista virheistä ja riskeistä päätöksenteon tueksi.',
      sections: [
        { title: 'Yhteinen suunta testaukselle', paragraphs: ['Autamme, kun vastuut jakautuvat usealle tekijälle, julkaisu lähestyy tai kehityksen ja testauksen yhteensovittaminen tarvitsee tukea. Test Lead -työssä yhdistämme testaajien ohjauksen tekniseen ymmärrykseen ja huolehdimme yhteistyöstä määrittelyn, kehittäjien ja muiden osapuolten kanssa.'] },
        { title: 'Mitä koordinoimme käytännössä?', items: ['Laadimme ja tarkennamme kokonais- ja muutoskohtaisia testaussuunnitelmia.', 'Priorisoimme testausta riskien ja kehityksen tilanteen mukaan sekä ohjaamme testaajien työtä.', 'Sovitamme yhteen testitapausten, ympäristöjen, datan ja testitunnusten valmistelun.', 'Seuraamme testien etenemistä, käsittelemme virhehavaintoja ja nostamme esteet esiin.', 'Raportoimme tulokset ja jäljellä olevat riskit julkaisua ja muuta päätöksentekoa varten.'] },
        { title: 'Ajantasainen tilannekuva päätöksenteon tueksi', paragraphs: ['Yhteinen testaussuunnitelma ja raportointi kertovat, mitä on testattu, mikä odottaa ja mikä estää etenemistä. Kokoamme avoimet virheet ja jäljellä olevat riskit niin, että niiden merkitys voidaan arvioida yhdessä asiakkaan kanssa.', 'Sovimme työn alussa raportoinnista ja tarvittavista suunnitelmista. Kehitämme samalla yhteisiä toimintatapoja ja tuemme testaajien osaamista. Julkaisuvalmiuden arvio perustuu sovittuihin kriteereihin ja testauksesta saatuun tietoon.'] },
      ],
    },
    testing: {
      title: 'Ohjelmistotestaus ja testiautomaatio | Qaavio Oy',
      description: 'Ohjelmistotestausta kehityksen eri vaiheissa sekä testiautomaation suunnittelua, toteutusta ja ylläpitoa. Laadunvarmistus mukaan mahdollisimman varhain.',
      heading: 'Ohjelmistotestaus ja testiautomaatio',
      introduction: 'Tarvitsetteko tietoa uuden ominaisuuden toimivuudesta tai muutosten vaikutuksista? Toteutamme testausta kehityksen eri vaiheissa ja rakennamme ylläpidettävää automaatiota keskeisten toimintojen toistuvaan varmistamiseen.',
      sections: [
        { title: 'Testaus alkaa kehitystyön alussa', paragraphs: ['Suunnittelemme testauksen mahdollisimman varhain vaatimusten ja riskien pohjalta. Valmistelemme testitapaukset ja tarkennamme niitä toteutuksen edetessä, jotta puutteet voidaan havaita ajoissa.', 'Valitsemme menetelmät kohteen mukaan. Työ kattaa tarpeen mukaan tutkivan testauksen, järjestelmä-, rajapinta- ja integraatiotestauksen sekä muutosten jälkeisen regressiotestauksen. Kehitämme myös olemassa olevaa testiautomaatiota.'] },
        { title: 'Testitapauksista tulosten analyysiin', items: ['Suunnittelemme ja katselmoimme testitapaukset vaatimusten ja riskien pohjalta.', 'Valmistelemme tarvittavan testidatan ja tunnukset sekä selvitämme testiympäristöjen tarpeet.', 'Toteutamme testejä, analysoimme tulokset ja raportoimme toistettavat havainnot.', 'Suunnittelemme, toteutamme ja ylläpidämme testiautomaatiota sekä katselmoimme automaatiokoodia.', 'Tuemme automaation liittämistä kehityksen jatkuvaan integraatioon ja selvitämme epäonnistumisten syitä.'] },
        { title: 'Testituloksia ja toistettavia tarkistuksia', paragraphs: ['Työn tuloksia ovat sovitun rajauksen mukaiset testitapaukset, testitulokset, virhehavainnot ja automaattiset testit. Raportoimme myös kattavuuden ja jäljellä olevat riskit, jotta testitulosten merkitys on selvä.', 'Valitsemme automatisoitavat tarkistukset riskien, toistuvuuden ja ylläpidettävyyden perusteella. Huomioimme datan, ympäristöt ja tulosten analysoinnin. Manuaalinen ja tutkiva testaus täydentävät automaatiota.'] },
      ],
    },
    requirements: {
      title: 'Määrittelyn ja teknisen suunnittelun tuki | Qaavio Oy',
      description: 'Vaatimusten, määrittelyjen ja teknisten suunnitelmien katselmointia ja tarkentamista. Autamme muodostamaan toteutuskelpoisia ja testattavia ratkaisuja.',
      heading: 'Määrittelyn ja teknisen suunnittelun tuki',
      introduction: 'Kun määrittely jättää tulkinnanvaraa tai ratkaisun vaikutukset ovat epäselviä, autamme tarkentamaan suunnitelmia. Arvioimme yhdessä, vastaako ratkaisu tarpeisiin, voidaanko se toteuttaa ja miten sen toimivuus voidaan osoittaa.',
      sections: [
        { title: 'Tarpeesta toteutuskelpoiseksi suunnitelmaksi', paragraphs: ['Tarkastelemme vaatimuksia, toiminnallisia määrittelyjä ja teknistä dokumentaatiota kehitystyön alusta lähtien. Tunnistamme puutteet ja tarkennamme suunnitelmia yhdessä asiakkaan kanssa ennen toteutusta ja sen aikana.', 'Tuemme asiakkaan arkkitehtejä ja kehittäjiä arvioimalla ratkaisujen toimivuutta, vaikutuksia ja testattavuutta. Tekninen ongelmanratkaisu auttaa myös silloin, kun toteutus ei käyttäydy suunnitellusti.'] },
        { title: 'Mitä tarkastelemme?', items: ['Tunnistamme vaatimusten epäselvyydet, ristiriidat ja puuttuvat tiedot.', 'Arvioimme toiminnallisten ja ei-toiminnallisten vaatimusten testattavuutta sekä tarkennamme hyväksymiskriteereitä.', 'Katselmoimme määrittelyjä ja teknisiä suunnitelmia sekä autamme niiden iteroinnissa.', 'Arvioimme suunnitteluvaihtoehtoja, riippuvuuksia ja muutosten vaikutuksia järjestelmätasolla.', 'Selvitämme teknisten ongelmien juurisyitä tarvittaessa lähdekoodiin asti ja ehdotamme korjaustapoja.'] },
        { title: 'Tarkennetut suunnitelmat ja perustellut ratkaisut', paragraphs: ['Sovimme työn alussa, mitä tarkennetaan ja selvitetään. Työstä jää käyttöön esimerkiksi tarkennettu määrittely, katselmointihavainnot, testattavat hyväksymiskriteerit tai arvio ratkaisuvaihtoehdoista ja niiden vaikutuksista.', 'Kirjaamme havainnot asiakkaan käytäntöihin sopivasti ja käymme ne läpi toteutuksesta vastaavien kanssa. Näin tarkennukset tukevat sekä kehitystä että testausta.'] },
      ],
    },
  },
  en: {
    qa: {
      title: 'Quality Assurance & Test Strategy | Qaavio Oy',
      description: 'Assess and plan software quality assurance around your goals and risks. Define a practical test strategy, responsibilities and improvements to QA practices.',
      heading: 'Quality Assurance Assessment & Planning',
      introduction: 'If QA coverage or priorities are unclear, we help establish where to focus. You get a plan based on your goals and risks, setting out what to verify, how and who is responsible.',
      sections: [
        { title: 'Assess quality assurance as a whole', paragraphs: ['This service supports new development initiatives and reviews of existing practices. We consider requirements, quality risks, test coverage, development practices and responsibilities, alongside the environments, data and access rights testing needs.'] },
        { title: 'Turn the assessment into a workable plan', items: ['Identify quality risks and agree on criteria for assessing quality.', 'Define the test strategy and test architecture: what to test, at which stages and at which levels.', 'Assess the role of test automation and the needs for environments, test data and access rights.', 'Clarify responsibilities, priorities and how results will be monitored throughout development.'] },
        { title: 'What you get from the work', paragraphs: ['We agree at the start on the plans and assessments you need. These can include a current-state assessment, a prioritised improvement plan and a test strategy or test plan covering goals, responsibilities, environments, test data and access rights.', 'The plan directs effort towards the most significant risks and makes remaining uncertainty visible. We continually identify improvements to ways of working and refine practices based on findings.'] },
      ],
    },
    leadership: {
      title: 'Test Leadership & Coordination | Qaavio Oy',
      description: 'Coordinate testing, support testers and understand software quality. We bring progress, unresolved defects and risks together to support informed decisions.',
      heading: 'Test Leadership & Coordination',
      introduction: 'When testing needs a shared direction and someone to lead the work, we coordinate execution. Clear reporting on coverage, unresolved defects and risks supports your decisions.',
      sections: [
        { title: 'Give testing a shared direction', paragraphs: ['We help when responsibilities are spread across people, a release is approaching or development and testing need closer coordination. Our Test Lead work combines guidance for testers with technical understanding and collaboration with developers, requirements specialists and other stakeholders.'] },
        { title: 'What we coordinate in practice', items: ['Prepare and refine overall test plans and plans for individual changes.', 'Prioritise testing around risks and development progress, and guide testers in their work.', 'Coordinate preparation of test cases, environments, data and test accounts.', 'Monitor execution, review defect findings and highlight obstacles.', 'Report results and remaining risks to support release and other project decisions.'] },
        { title: 'Clear reporting to support decisions', paragraphs: ['A shared test plan and up-to-date reporting show what has been tested, what is pending and what is blocking progress. We bring unresolved defects and remaining risks together so their impact can be assessed with you.', 'We agree on reporting and the plans you need at the start. We also help improve shared practices and support testers’ skills. Release readiness is assessed against agreed criteria and the evidence provided by testing.'] },
      ],
    },
    testing: {
      title: 'Software Testing & Test Automation | Qaavio Oy',
      description: 'Software testing across development stages, plus test automation design, implementation and maintenance. Bring quality assurance into development early.',
      heading: 'Software Testing & Test Automation',
      introduction: 'Need to understand whether a new feature works or how a change affects your software? We carry out testing across development stages and build maintainable automation for repeatable checks of key functions.',
      sections: [
        { title: 'Start testing early in development', paragraphs: ['We plan testing as early as possible around requirements and risks. Test cases are prepared and refined as implementation progresses, helping identify gaps early.', 'Methods are selected to suit the software. The work covers exploratory, system, API, integration and regression testing as needed. We also improve existing test automation.'] },
        { title: 'From test cases to understanding results', items: ['Design and review test cases based on requirements and risks.', 'Prepare test data and accounts, and identify test environment needs.', 'Run tests, analyse results and report reproducible findings.', 'Design, implement and maintain test automation, including automation code reviews.', 'Support integration of automated tests into continuous integration workflows and investigate failures.'] },
        { title: 'Test evidence and repeatable checks', paragraphs: ['The work provides test cases, results, defect reports and automated tests within the agreed scope. Reporting also covers test coverage and remaining risks, so the results can be interpreted in context.', 'Automation candidates are chosen based on risk, repetition and maintainability. We address data, environments and analysis of results alongside the tests themselves. Manual and exploratory testing complement automation.'] },
      ],
    },
    requirements: {
      title: 'Requirements & Technical Design Support | Qaavio Oy',
      description: 'Review and refine requirements, specifications and technical plans. We help turn business needs into feasible, testable software solutions.',
      heading: 'Requirements & Technical Design Support',
      introduction: 'When specifications leave room for interpretation or the impact of a solution is unclear, we help refine the plans. Together, we assess whether a solution meets your needs, how it can be built and how its behaviour can be verified.',
      sections: [
        { title: 'Turn needs into workable plans', paragraphs: ['We review requirements, functional specifications and technical documentation from the start of development. We identify gaps and refine plans with you before and during implementation.', 'We support your architects and developers by assessing how solutions will work, their impact and their testability. Technical investigation also helps when implementation behaves differently from the design.'] },
        { title: 'What we review and clarify', items: ['Identify ambiguities, contradictions and missing information in requirements.', 'Assess the testability of functional and non-functional requirements and refine acceptance criteria.', 'Review specifications and technical plans and help iterate them.', 'Assess design options, dependencies and the system-wide impact of changes.', 'Investigate technical root causes, down to source code where needed, and suggest ways to resolve them.'] },
        { title: 'Refined plans and reasoned recommendations', paragraphs: ['We agree at the start on what needs to be clarified and investigated. You receive, for example, refined specifications, review findings, testable acceptance criteria or an assessment of design options and their effects.', 'Findings are recorded in line with your practices and reviewed with the people responsible for implementation. This helps carry the refinements into development and testing.'] },
      ],
    },
  },
};

export const overviewContent: Record<Language, LandingContent> = {
  fi: {
    title: 'Laadunvarmistus- ja testauspalvelut | Qaavio Oy',
    description: 'Tutustu Qaavion palveluihin: laadunvarmistuksen suunnittelu, testauksen johtaminen, ohjelmistotestaus ja testiautomaatio sekä määrittelyn ja suunnittelun tuki.',
    heading: 'Laadunvarmistus- ja testauspalvelut',
    introduction: 'Tarvitsetteko kokonaiskuvaa laadunvarmistuksesta, vetäjää testaukselle vai käytännön tekijää? Palvelumme tukevat ohjelmiston kehitystä ensimmäisistä suunnitelmista toteutuksen varmistamiseen.',
    sections: [
      { title: 'Tukea tarpeenne mukaan', paragraphs: ['Voimme auttaa yksittäisessä kehityskohteessa tai toimia mukana koko kehitystyön ajan. Määrittelyssä tunnistetut riskit ohjaavat testausta, ja testihavainnot auttavat tarkentamaan ratkaisuja. Sovimme yhdessä tavoitteet, työn rajauksen ja vastuut.'] },
    ],
  },
  en: {
    title: 'QA & Software Testing Services | Qaavio Oy',
    description: 'Explore QA planning, test leadership, software testing and test automation, and requirements and technical design support from Qaavio Oy.',
    heading: 'Quality Assurance & Software Testing Services',
    introduction: 'Do you need a clearer QA approach, someone to lead testing or hands-on technical support? Our services support development from initial plans to verifying the implementation.',
    sections: [
      { title: 'Support that fits your needs', paragraphs: ['We can help with a specific development need or work alongside you throughout development. Risks identified in requirements guide testing, while test findings help refine solutions. Together, we agree on goals, scope and responsibilities.'] },
    ],
  },
};

export const consultantContent: Record<Language, LandingContent> = {
  fi: {
    title: 'Juha-Matti Niiranen, Seniori QA-konsultti | Qaavio Oy',
    description: 'Tutustu Qaavion perustajaan Juha-Matti Niiraseen. Laadunvarmistuksen kokemusta vuodesta 2017, testausarkkitehdin ja lead-testaajan osaamista sekä teknistä otetta.',
    heading: 'Juha-Matti Niiranen',
    introduction: 'Qaavio Oy:n perustaja ja seniori QA-konsultti. Kokemusta ohjelmistojen laadunvarmistuksesta vuodesta 2017. Testausarkkitehdin ja lead-testaajan osaaminen yhdistyy käytännön tekniseen työhön.',
    sections: [
      { title: 'Laadunvarmistusta järjestelmän näkökulmasta', paragraphs: ['Osaaminen kattaa laadunvarmistuksen suunnittelun, testauksen johtamisen ja käytännön teknisen testauksen. Vaatimusten ja teknisten suunnitelmien katselmointi sekä ongelmien selvittäminen lähdekoodiin asti auttavat arvioimaan muutoksia koko järjestelmän näkökulmasta.', 'Testiautomaatiossa kokemus ulottuu suunnittelusta toteutukseen, koodin katselmointiin ja tulosten analysointiin. Testauksen johtamisessa painottuvat testaajien ohjaus ja ajantasainen tieto etenemisestä ja riskeistä.'] },
      { title: 'Havainnoista ratkaisuiksi yhdessä kehitystiimin kanssa', paragraphs: ['Selvitämme ensin, miten ohjelmiston on tarkoitus palvella käyttäjiään. Tuomme epäselvyydet esiin varhain, perustelemme havainnot ja tarkennamme ratkaisuja yhdessä määrittelijöiden, kehittäjien ja testaajien kanssa. Päätösten tueksi tuomme esiin sekä havaitut ongelmat että jäljellä olevat epävarmuudet.'] },
      { title: 'Asiantuntija osaksi asiakkaan kehitystyötä', paragraphs: ['Qaavion toimeksiannoista vastaa Juha-Matti Niiranen. Sovimme työn sisällön, vastuut ja yhteistyötavat asiakkaan tilanteen mukaan.', 'Keskustellaan siitä, missä tarvitsette tukea, ja tarkennetaan yhdessä sopiva rajaus.'] },
    ],
  },
  en: {
    title: 'Juha-Matti Niiranen, Senior QA Consultant | Qaavio Oy',
    description: 'Meet Qaavio founder Juha-Matti Niiranen. Software QA experience since 2017, with Test Architect and Lead Tester expertise and a hands-on technical approach.',
    heading: 'Juha-Matti Niiranen',
    introduction: 'Founder of Qaavio Oy and Senior QA consultant, with software quality assurance experience since 2017. Test Architect and Lead Tester expertise combined with hands-on technical work.',
    sections: [
      { title: 'Quality assurance with the whole system in mind', paragraphs: ['Expertise covers QA planning, test leadership and hands-on technical testing. Requirements and technical design reviews, alongside root-cause investigation down to source code, help assess changes across the system.', 'Test automation experience spans design, implementation, code reviews and analysis of results. Test leadership focuses on guiding testers and maintaining clear reporting on progress and quality risks.'] },
      { title: 'From findings to solutions with your development team', paragraphs: ['We first establish how the software needs to serve its users. We identify gaps early, explain findings and refine solutions with the people responsible for requirements, development and testing. Decisions are supported by evidence of both known issues and remaining uncertainty.'] },
      { title: 'Expert support within your development work', paragraphs: ['Juha-Matti Niiranen is responsible for Qaavio’s consulting engagements. Scope, responsibilities and working practices are agreed around your situation.', 'Let’s discuss where you need support and agree on a suitable scope.'] },
    ],
  },
};
