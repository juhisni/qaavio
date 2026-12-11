# SEO:n ylläpito

## Toteutus

Sivut ovat suomeksi `/` ja englanniksi `/en/`. URL määrää kielen; selaimen kieli tai localStorage ei muuta sitä. Kielilinkit toimivat ilman JavaScriptiäkin. JavaScript säilyttää lisäksi nykyisen osioankkurin.

`npm run build` tarkistaa TypeScriptin, rakentaa Vite-resurssit ja esirenderöi saman React-sisällön molemmille kielille. Selain hydratoi valmiin HTML:n. Build generoi `dist/sitemap.xml`, `dist/robots.txt` ja `dist/404.html`. Älä muokkaa dist-tiedostoja käsin tai lisää yleistä SPA-rewriteä, joka muuttaa puuttuvat osoitteet 200-etusivuiksi.

## Muutosten lähteet

| Tiedosto | Ylläpidettävä tieto |
|---|---|
| `src/content.ts` | FI/EN-sisältö, SEO-otsikot ja kuvaukset sekä yrityksen yhteiset tiedot |
| `src/site.ts` | Kanoninen origin, kielireitit, locale- ja kuvalähteet |
| `src/seo.ts` | Canonical/hreflang, OG/Twitter ja näkyvää sisältöä vastaava JSON-LD |
| `src/entry-server.tsx`, `scripts/build.mjs` | Staattinen renderöinti, sivukartta ja virhesivu |
| `public/_headers`, `scripts/preview-policy.mjs` | Suojaus, välimuisti ja preview-noindex |
| `scripts/assets/social-preview-en-text.svg` | Englannin jakokuvan tekstikerros; PNG-vienti yhdistetään nykyiseen FI-jakokuvaan |

Pidä molemmat kielet, jakokuvat ja metatiedot ajantasaisina. Älä lisää schemaan palveluja, referenssejä, arvosteluja tai yritystietoja, joita näkyvä sisältö ja vahvistetut tiedot eivät tue. Henkilön LinkedIn kuuluu Person-entiteettiin, ei yrityksen profiiliksi.

Nykyinen sivulista koskee kahta etusivua. Uusi erillinen palvelu- tai artikkelisivu tarvitsee oman sisällön, renderöinnin, canonicalin, mahdolliset käännösvastineet, sisäiset linkit sekä sitemap- ja testikattavuuden. Älä julkaise kopioita tai tyhjiä sivuja vain URL-määrän kasvattamiseksi.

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

`check` ajaa tuotantobuildin ja SEO-regressiotestit. Tyyppitarkistus kattaa myös Playwright-asetukset ja selaintestit. Selainajo testaa FI/EN-versiot Chromiumin työpöytä- ja mobiilinäkymissä, hydraation, kielenvaihdon, toiminnan ilman JS:ää, näppäimistön, axen, XML:n ja virhesivun. Automaattinen saavutettavuustesti ei korvaa ruudunlukija- tai laitetestausta.

Preview avautuu osoitteessa `http://127.0.0.1:4173/` ja antaa noindex-otsakkeen. Kehityspalvelin käyttää porttia 5173. Raportit ja auditin raakadata pysyvät Gitin ohittamissa `review/`, `playwright-report/` ja `test-results/`-kansioissa. Älä commitoi dist-kansiota, tunnuksia tai verifiointitokeneita.

JS/CSS-gzip-budjetit ja resurssit tarkistetaan testeissä. Mittaa merkittävät suorituskykymuutokset tarvittaessa Lighthouse-työkalulla. Laboratoriopisteet eivät takaa tuotannon Core Web Vitals -tuloksia tai hakusijoituksia; TBT ei ole INP.

## Julkaisu ja ulkoiset tarkistukset

Cloudflare Pages: tuotantohaara `main`, build `npm run build`, tuloskansio `dist`. GitHub Actions ajaa testit mutta ei itse julkaise. Nykyinen Pagesin Git-integraatio voi julkaista pushista ennen Actions-tulosta; testituloksen pakollisuus vaatii erillisen branch protection-/julkaisuprosessin.

CI käyttää lukittua Playwright-konttikuvaa, jossa selaimet ja Linux-riippuvuudet ovat valmiina. Päivitä `.github/workflows/seo.yml`-tiedoston kuvan versio yhdessä `package-lock.json`-tiedoston `@playwright/test`-version kanssa. Älä lisää erillistä `--with-deps`-asennusta konttiin.

Hyväksytyn julkaisun jälkeen:

1. Tarkista `/` ja `/en/`: 200, oikea kieli ja koko sisältö jo alku-HTML:ssä. Molemmilla oma canonical sekä vastavuoroiset fi/en/x-default-viitteet.
2. Tarkista `/sitemap.xml`, `/robots.txt`, kuvat ja faviconit. Sivukartan tulee sisältää vain olemassa olevat kanoniset sivut.
3. Varmista todellinen HTTP 404 tuntemattomille osoitteille. Tarkista `/en` → `/en/` sekä index.html-normalisointi Cloudflaren reunapalvelulla, ei vain paikallisella testipalvelimella.
4. Varmista HTTP/www → HTTPS/non-www ilman silmukoita ja polun tai query-parametrien katoamista. Tarkista voimassa olevat varmenteet molemmille nimille.
5. Tuotannossa ei saa olla noindexiä; pages.dev- ja branch-previewissa sen pitää olla. Tarkista myös CSP-konsolivirheet. Uusi kolmannen osapuolen integraatio vaatii erillisen CSP- ja tietosuoja-arvion.
6. Valitse nykyinen `qaavio.fi`-Domain Property [Search Consolessa](https://search.google.com/search-console). Tarkista/lähetä `https://qaavio.fi/sitemap.xml` ja testaa FI/EN-osoitteet URL-tarkastuksella. Pyydä indeksointia tarvittaessa muutoksen jälkeen.
7. Lisää/vahvista sivusto [Bing Webmaster Toolsissa](https://www.bing.com/webmasters/) ja lähetä sama sivukartta. Käytä tilin antamaa DNS-vahvistusta tarvittaessa; älä tallenna arvoja repoon.
8. Tarkista julkaistut osoitteet [Schema Markup Validatorilla](https://validator.schema.org/) ja [Rich Results Testillä](https://search.google.com/test/rich-results). Kelvollinen schema ei takaa rich result -esitystä.

Seuraa Search Consolen/Bingin indeksointi- ja hakukyselyraportteja sekä oikeiden yhteydenottojen laatua. robots.txt:n sallinta ei ohita organisaatioiden verkkosuodattimia tai Cloudflaren WAF-sääntöjä. Hakubottien pääsy ja AI-koulutuksen luvat ovat eri asioita; koulutusasetuksia ei muuteta SEO-ylläpidon sivutuotteena. llms.txt:tä tai analytiikkaa ei ole lisätty.

DNS-, sähköposti-, HSTS- ja DNSSEC-asetuksia ei muuteta tavallisen sisältöjulkaisun yhteydessä ilman todettua tarvetta. Indeksointi- tai maineluokituksen ongelma selvitetään ensin virheilmoituksen ja palveluntarjoajan tulosten perusteella.
