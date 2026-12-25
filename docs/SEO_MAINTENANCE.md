# SEO:n ylläpito

## Toteutus

Sivustossa on 16 staattista sivua. Suomi on oletuskieli, englannin vastineet ovat `/en/`-polun alla. URL määrää kielen; selaimen kieli tai localStorage ei muuta sitä. Kielilinkit johtavat saman sivun käännökseen ilman JavaScriptiäkin. JavaScript säilyttää lisäksi nykyisen osioankkurin.

`npm run build` tarkistaa TypeScriptin, rakentaa Vite-resurssit ja esirenderöi jokaisen reittirekisterin sivun. Selain hydratoi valmiin HTML:n. Build generoi `dist/sitemap.xml`, `dist/robots.txt` ja `dist/404.html`. Älä muokkaa dist-tiedostoja käsin tai lisää yleistä SPA-rewriteä, joka muuttaa puuttuvat osoitteet 200-etusivuiksi. Sivut toimivat suorilla pyynnöillä ja päivityksillä; navigointi on tavallisia HTML-linkkejä ilman reititinkirjastoa.

## Muutosten lähteet

| Tiedosto | Ylläpidettävä tieto |
|---|---|
| `src/content.ts` | FI/EN-sisältö, SEO-otsikot ja kuvaukset sekä yrityksen yhteiset tiedot |
| `src/routes.ts` | Kaikki julkaistavat sivut, FI/EN-polkuparit, palveluavaimet ja navigaatiotekstit |
| `src/page-content.ts` | Palvelu-, kooste- ja asiantuntijasivujen sisältö ja sivukohtaiset metatiedot |
| `src/components/LandingPage.tsx` | Uusien sivujen yhteinen esitystapa ja näkyvät murupolut |
| `src/site.ts` | Kanoninen origin, kielireitit, locale- ja kuvalähteet |
| `src/seo.ts` | Canonical/hreflang, OG/Twitter, yhteystietosivun SEO-otsikot ja kuvaukset sekä näkyvää sisältöä vastaava JSON-LD |
| `src/entry-server.tsx`, `scripts/build.mjs` | Staattinen renderöinti, sivukartta ja virhesivu |
| `public/_headers`, `scripts/preview-policy.mjs` | Suojaus, välimuisti ja preview-noindex |
| `scripts/assets/social-preview-en-text.svg` | Englannin jakokuvan tekstikerros; PNG-vienti yhdistetään nykyiseen FI-jakokuvaan |

Pidä molemmat kielet, jakokuvat ja metatiedot ajantasaisina. Älä lisää schemaan palveluja, referenssejä, arvosteluja tai yritystietoja, joita näkyvä sisältö ja vahvistetut tiedot eivät tue. Henkilön LinkedIn kuuluu Person-entiteettiin, yrityksen vahvistettu `https://www.linkedin.com/company/qaavio/` Organization-entiteettiin. Molemmat ovat myös näkyviä linkkejä.

## Sivurakenne ja hakuteemojen omistajuus

Kaikki alla olevat polut ovat originin `https://qaavio.fi` alla. Teemat ovat sisältösuunnittelun lähtökohtia: hakumääriä tai sijoituspotentiaalia ei ole tutkittu.

| Suomenkielinen URL | Englanninkielinen vastine | Ensisijainen teema FI / EN | Täydentävät teemat FI / EN |
|---|---|---|---|
| `/` | `/en/` | Ohjelmistotestaus ja laadunvarmistus / Software testing and QA consulting | Qaavio Oy, tekninen konsultointi / brand, technical consulting |
| `/palvelut/` | `/en/services/` | Laadunvarmistus- ja testauspalvelut / QA and software testing services | Palvelun valinta, yhteistyön rajaus / choosing a service, engagement scope |
| `/palvelut/laadunvarmistus/` | `/en/services/quality-assurance/` | Laadunvarmistuksen arviointi ja suunnittelu / QA assessment and planning | Testausstrategia, testiarkkitehtuuri, riskiperusteinen testaus, toimintamallin kehittäminen / test strategy, test architecture, risk-based testing, QA improvement |
| `/palvelut/testauksen-johtaminen/` | `/en/services/test-management/` | Testauksen johtaminen ja koordinointi / Test leadership and coordination | Test Lead, tilannekuva, testausraportointi / Test Lead, testing progress, reporting |
| `/palvelut/ohjelmistotestaus-ja-testiautomaatio/` | `/en/services/software-testing-and-test-automation/` | Ohjelmistotestaus ja testiautomaatio / Software testing and test automation | Rajapinta-, integraatio-, järjestelmä-, regressio- ja tutkiva testaus / API, integration, system, regression and exploratory testing |
| `/palvelut/vaatimusmaarittely-ja-tekninen-suunnittelu/` | `/en/services/requirements-engineering-and-technical-design/` | Määrittelyn ja teknisen suunnittelun tuki / Requirements and technical design support | Dokumentaation katselmointi, hyväksymiskriteerit, testattavuus / documentation review, acceptance criteria, testability |
| `/yhteystiedot/` | `/en/contact/` | Qaavio yhteystiedot / Qaavio contact details | Sähköposti, puhelin, yritystiedot / email, phone, company details |
| `/asiantuntija/` | `/en/consultant/` | Juha-Matti Niiranen, seniori QA-konsultti / Senior QA consultant | Testausarkkitehti, lead-testaaja, kokemus vuodesta 2017 / Test Architect, Lead Tester, experience since 2017 |

Polut noudattavat master promptia; neljännen palvelun näkyvä nimi säilyttää aiemman, laajemman dokumentaation ja suunnittelun tuen merkityksen. Sivukohtaiset lopulliset title- ja description-arvot löytyvät sisältötiedostoista. Etusivu esittelee yrityksen, kooste auttaa valitsemaan palvelun ja palvelusivu kuvaa asiakkaan tilanteen, tekemisen ja tuotokset. Luonnollinen aiheiden päällekkäisyys on sallittua; samoja otsikoita ja metakuvauksia ei kopioida eri sivuille.

## Linkitys ja schema

Etusivun neljä palvelua linkittävät omille sivuilleen ja asiantuntijaosio profiiliin. Vieritettäessä näkyvissä pysyvä päänavigaatio johtaa etusivulle, koosteeseen, profiiliin ja erilliselle yhteystietosivulle. Nykyinen sivu korostetaan `aria-current="page"`-merkinnällä; yksittäisellä palvelusivulla Palvelut on korostettu `aria-current="location"`-merkinnällä. Logolinkki tuo myös takaisin etusivulle. Alatunnisteessa säilyvät yrityksen LinkedIn-linkki, copyright ja yritystiedot; päävalikon navigaatiota ei toisteta. Koosteen palvelulinkit ovat heti johdannon jälkeen. Palvelusivulla on paluulinkki koosteeseen ja sivun lopussa suorat linkit muihin palveluihin. Palveluita ei numeroida eikä erillistä palvelunvaihtovalikkoa käytetä. Alasivujen otsakkeet kertovat sivutyypin, eikä etusivun osionumerointia toisteta niiden yhteystiedoissa. Kooste ja profiili linkittävät kaikkiin palveluihin, palvelusivut muihin palveluihin ja asiantuntijaan. Etusivulla ja yhteystietosivulla on sähköposti- ja puhelinlinkit. Muiden sivujen yhteydenottolinkit johtavat yhteystietosivulle, ja vanhat #contact-ankkurit johtavat tiiviiseen yhteydenottokehotukseen. Ei JS-valikkoa, uusia lomakkeita tai ulkoisia widgettejä.

Jokaisella sivulla on yksilöllinen title, description, canonical, OG/Twitter-metatiedot ja oikea HTML-kieli. Hreflang sisältää saman sivun FI/EN-parin ja FI-vastineen x-defaultina. Ei automaattista kieliohjausta. Nykyiset kielikohtaiset jakokuvat ja hyväksytty SVG-logo säilyvät. Jakokuva on yritystason kuva; sivukohtainen aihe näkyy metateksteissä.

Entiteettien tunnisteet `https://qaavio.fi/#organization`, `#founder`, `#website` ja `#service-1`–`#service-4` säilyvät. Service.url johtaa nyt varsinaiselle palvelusivulle. WebPage.mainEntity osoittaa sivun omaan palveluun, etusivulla ja koosteessa neljään palveluun. Profiili on AboutPage, pääentiteettinä Person; kooste on CollectionPage. Person.url johtaa profiiliin. Palveluntarjoaja on Organization ja kohdemaa Finland. Kotipaikka ei tarkoita käyntiosoitetta. Murupolun näkyvä HTML ja BreadcrumbList käyttävät samaa lähdettä. Palvelusivuilla ei ole usein kysyttyjen kysymysten osioita tai FAQPage-merkintää. Kuvaukset keskittyvät asiakastarpeeseen, tehtäviin ja sovittaviin tuotoksiin.

## Uuden sisällön lisääminen

Uusi palvelu tarvitsee oman asiakastarpeen, vahvistetun osaamisen ja riittävän alkuperäisen sisällön. Lisää FI/EN-pari `pagePaths`-rekisteriin ja avain `serviceKeys`-listaan, täydennä `serviceContent` ja siihen liittyvä etusivun palvelutieto. Tarkista järjestys ja laajenna tarvittaessa etusivun korttivalikoimaa harkiten. Rekisteri ohjaa buildia, kielilinkkejä, metatietoja, sivukarttaa ja testien reittikattavuutta. Nykyistä neljää Service-ID:tä ei saa siirtää uusille palveluille; uusi entiteetti saa uuden pysyvän tunnisteen.

Artikkeleille on varattu tuleva polkukäytäntö `/artikkelit/<slug>/` ja `/en/articles/<slug>/`. Näitä reittejä tai kategorioita ei julkaista vielä. Lisää vasta oikean artikkelin yhteydessä tyypitetty sisältölähde ja Article-esityskomponentti nykyiseen staattiseen renderöintiin. Sisältötietueeseen kuuluvat otsikko, ingressi, sisältö, todellinen kirjoittaja, tarkat julkaisu- ja muokkausajat, teemat sekä liittyvien palveluiden avaimet. Laajenna reittirekisteriä ja `App`/`getSeo`-valintaa artikkelityypillä. Article-schema yhdistetään nykyiseen Person- ja Organization-entiteettiin. Canonical ja sitemap tulevat samasta reittirekisteristä; hreflang lisätään vain olemassa oleville käännösvastineille. Käännöksettömän artikkelin takia ei luoda tyhjää vastinetta. Päivämäärät ja mahdollinen sitemap-lastmod perustuvat sisältöön, eivät buildin ajankohtaan. CMS:ää tai artikkeliriippuvuuksia ei tarvita tässä vaiheessa.

Älä julkaise kopioita tai tyhjiä sivuja vain URL-määrän kasvattamiseksi. Erikoistuneet palvelut edellyttävät omaa hakuaikomusta, asiakastarvetta ja vahvistettua osaamista; niitä ei luoda automaattisesti avainsanalistasta.

Copyright-vuosi syntyy buildissa ja välitetään hydraatiolle. Tee uusi build vuodenvaihteen jälkeen.

## Tarkistukset ennen julkaisua

Käytä Node 22.20+ -versiota Node 22 LTS -haarasta.

```sh
npm ci
npm run check
npx playwright install chromium
npm run test:browser
npm run preview
```

`check` ajaa tuotantobuildin ja 16 SEO-regressiotestiä. Ne kattavat kaikkien 16 reitin alku-HTML:n, yksilölliset metatiedot, vastavuoroiset kielilinkit, sisäisen linkkiverkon, scheman pysyvät tunnisteet, murupolut, sivukartan, HTTP-tilat ja URL-normalisoinnin. Tyyppitarkistus kattaa myös Playwright-asetukset ja selaintestit. Erillistä lint-komentoa ei ole määritelty. Selainajo sisältää 42 testiä Chromiumin työpöytä- ja mobiilinäkymissä: kaikki sivut, hydraatio, kielenvaihto, toiminta ilman JS:ää, 320 px lisätarkistus uusille sivuille, näppäimistö, axe, XML ja virhesivu. Automaattinen saavutettavuustesti ei korvaa ruudunlukija- tai laitetestausta.

Preview avautuu osoitteessa `http://127.0.0.1:4173/` ja antaa noindex-otsakkeen. Kehityspalvelin käyttää porttia 5173. Raportit ja auditin raakadata pysyvät Gitin ohittamissa `review/`, `playwright-report/` ja `test-results/`-kansioissa. Älä commitoi dist-kansiota, tunnuksia tai verifiointitokeneita.

JS/CSS-gzip-budjetit ja resurssit tarkistetaan testeissä. Mittaa merkittävät suorituskykymuutokset tarvittaessa Lighthouse-työkalulla. Laboratoriopisteet eivät takaa tuotannon Core Web Vitals -tuloksia tai hakusijoituksia; TBT ei ole INP.

## Julkaisu ja ulkoiset tarkistukset

Cloudflare Pages: tuotantohaara `main`, build `npm run build`, tuloskansio `dist`. GitHub Actions ajaa testit mutta ei itse julkaise. Nykyinen Pagesin Git-integraatio voi julkaista pushista ennen Actions-tulosta; testituloksen pakollisuus vaatii erillisen branch protection-/julkaisuprosessin.

CI käyttää lukittua Playwright-konttikuvaa, jossa selaimet ja Linux-riippuvuudet ovat valmiina. Päivitä `.github/workflows/seo.yml`-tiedoston kuvan versio yhdessä `package-lock.json`-tiedoston `@playwright/test`-version kanssa. Älä lisää erillistä `--with-deps`-asennusta konttiin.

Hyväksytyn julkaisun jälkeen:

1. Tarkista kaikki yllä luetellut 16 osoitetta: 200 ilman uudelleenohjausta, oikea kieli ja koko sisältö jo alku-HTML:ssä. Jokaisella oma canonical sekä vastavuoroiset fi/en/x-default-viitteet. Testaa kielenvaihto vastinsivulle ja yhteystietojen ankkuri.
2. Tarkista `/sitemap.xml`, `/robots.txt`, kuvat ja faviconit. Sivukartan tulee sisältää vain olemassa olevat kanoniset sivut.
3. Varmista todellinen HTTP 404 tuntemattomille osoitteille, myös `/palvelut/`- ja `/en/services/`-polkujen alla. Tarkista slash- ja index.html-normalisointi kaikissa polkutyypeissä Cloudflaren reunapalvelulla, ei vain paikallisella testipalvelimella. Kyselyparametrien tulee säilyä.
4. Varmista HTTP/www → HTTPS/non-www ilman silmukoita ja polun tai query-parametrien katoamista. Tarkista voimassa olevat varmenteet molemmille nimille.
5. Tuotannossa ei saa olla noindexiä; pages.dev- ja branch-previewissa sen pitää olla. Tarkista myös CSP-konsolivirheet. Uusi kolmannen osapuolen integraatio vaatii erillisen CSP- ja tietosuoja-arvion.
6. Valitse nykyinen `qaavio.fi`-Domain Property [Search Consolessa](https://search.google.com/search-console). Tarkista `https://qaavio.fi/sitemap.xml`-sivukartan käsittely ja testaa tärkeimmät uudet palvelu- ja profiiliosoitteet URL-tarkastuksen live-testillä. Pyydä indeksointia harkitusti. Seuraa myöhemmin indeksointia, hakukyselyitä, näyttökertoja ja klikkauksia sekä Core Web Vitals -kenttädataa, kun sitä on riittävästi.
7. Tarkista [Bing Webmaster Toolsissa](https://www.bing.com/webmasters/) saman sivukartan käsittely, uusien URL:ien tarkastus ja indeksointitila. Aja uusi Site Scan. Jos IndexNow/Crawler Hints on käytössä, varmista lähetysten toteutuminen palvelun raporteista; integraation toimintaa ei ole todettu tämän muutoksen yhteydessä. Älä tallenna verifiointiarvoja repoon.
8. Tarkista julkaistut osoitteet [Schema Markup Validatorilla](https://validator.schema.org/) ja [Rich Results Testillä](https://search.google.com/test/rich-results). Kelvollinen schema ei takaa rich result -esitystä.
9. Mittaa etusivu ja tärkeät palvelusivut PageSpeed Insightsilla ja Lighthouse-työkalulla. Tarkista mobiili, näppäimistö ja yhteyslinkit myös oikealla laitteella.

## Cloudflaren sähköpostisuojaus ja AI-haku

Tuotannon vain luku -tarkistus 23.12.2026 vahvisti, että Cloudflare muuntaa sähköpostilinkit `/cdn-cgi/l/email-protection#...`-osoitteiksi ja lisää `email-decode.min.js`-skriptin. Osoitteita ei synny lähdekoodista eikä uusista palvelureiteistä. Bingin skanneri voi löytää tämän apureitin. Varsinaisen Site Scan -raportin virhetyyppiä tai botille annettua vastausta ei ole tarkistettu, joten yksittäisen varoituksen vakavuutta ei ole vahvistettu. Suojausta ei poisteta eikä koko `/cdn-cgi/`-polkua estetä varoituksen vuoksi. Uuden skannauksen jälkeen arvioi tarvittaessa vain kyseisen apureitin käsittelyä; älä muuta Cloudflaren asetuksia ilman erillistä hyväksyntää. Tarkista myös julkaistun sivun yhteyslinkit ja konsoli, koska reunapalvelu muokkaa HTML:ää paikallisen testauksen jälkeen.

AI-haun valmistelu perustuu samoihin hyödyllisen sisällön ja indeksoitavuuden periaatteisiin: omat palvelusivut, näkyvä asiantuntija, selkeät vastaukset ja yhtenäiset entiteetit. llms.txt:tä, piilotettuja AI-ohjeita tai kokeellisia tiedostoja ei tarvita tähän toteutukseen. Ulkoiset AI-hakujärjestelmät, hakusijoitukset ja maininnat eivät ole paikallisten testien todennettavissa.

Ohjeiden lähteet: [Googlen AI-hakuohje](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Googlen kielivastineohje](https://developers.google.com/search/docs/specialty/international/localized-versions) ja [Cloudflaren sähköpostisuojaus](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/).

Seuraa Search Consolen/Bingin indeksointi- ja hakukyselyraportteja sekä oikeiden yhteydenottojen laatua. robots.txt:n sallinta ei ohita organisaatioiden verkkosuodattimia tai Cloudflaren WAF-sääntöjä. Hakubottien pääsy ja AI-koulutuksen luvat ovat eri asioita; koulutusasetuksia ei muuteta SEO-ylläpidon sivutuotteena. llms.txt:tä tai analytiikkaa ei ole lisätty.

DNS-, sähköposti-, HSTS- ja DNSSEC-asetuksia ei muuteta tavallisen sisältöjulkaisun yhteydessä ilman todettua tarvetta. Indeksointi- tai maineluokituksen ongelma selvitetään ensin virheilmoituksen ja palveluntarjoajan tulosten perusteella.

Yhteystietosivu käyttää ContactPage-schemaa, jonka mainEntity on nykyinen Organization. Sivulla ovat erillään henkilön ja yrityksen tiedot. Sivun FI/EN-kielivastineet, canonical, metatiedot, murupolku ja sitemap tulevat samasta reittirekisteristä.
