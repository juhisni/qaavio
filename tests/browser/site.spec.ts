import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allRoutes, labels, pagePaths } from '../../src/routes';

for (const language of ['fi', 'en'] as const) {
  const path = language === 'fi' ? '/' : '/en/';
  test(`${language}: hydration, links, keyboard, accessibility and layout`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.expertise-row')).toHaveCount(4);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.language-switch a[aria-current="page"]')).toHaveText(language.toUpperCase());
    await expect(page.locator('header nav a[aria-current="page"]')).toHaveText(labels[language].home);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    // Measure final colors, not transient opacity during scroll-triggered entrances.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(accessibility.violations).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`${language}-${testInfo.project.name}.png`), fullPage: true, animations: 'disabled' });
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    await page.goto(`${path}#contact`);
    await expect(page.locator('#contact')).toBeInViewport();
    expect(await page.locator('a[href^="mailto:"]').count()).toBe(2);
    await expect(page.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+358440681897');
    await page.getByRole('link', { name: language === 'fi' ? 'EN – In English' : 'FI – Suomeksi', exact: true }).click();
    await expect(page).toHaveURL(language === 'fi' ? '/en/#contact' : '/#contact');
    await expect(page.locator('html')).toHaveAttribute('lang', language === 'fi' ? 'en' : 'fi');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', language === 'fi' ? 'en' : 'fi');
    expect(errors).toEqual([]);
  });
  test(`${language}: complete content and language navigation without JavaScript`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${baseURL}${path}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.expertise-row')).toHaveCount(4);
    await expect(page.locator('.contact-business')).toContainText('3671463-8');
    await page.getByRole('link', { name: language === 'fi' ? 'EN – In English' : 'FI – Suomeksi', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', language === 'fi' ? 'en' : 'fi');
    await context.close();
  });
}
test('unknown paths render an actual 404 response', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.getByRole('link', { name: 'Visit our English homepage' })).toHaveAttribute('href', '/en/');
});
test('reduced motion disables entrance animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.locator('h1').evaluate(element => getComputedStyle(element).animationName)).toBe('none');
});
test('sitemap is well-formed XML in the browser parser', async ({ page }) => {
  await page.goto('/');
  const response = await page.request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  const xml = await response.text();
  const result = await page.evaluate(xml => {
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    return { errors: document.querySelectorAll('parsererror').length, namespace: document.documentElement.namespaceURI,
      urls: [...document.getElementsByTagNameNS('*', 'loc')].map(element => element.textContent) };
  }, xml);
  expect(result.errors).toBe(0);
  expect(result.namespace).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
  expect(result.urls).toEqual(allRoutes.map(route => `https://qaavio.fi${route.path}`));
});

for (const route of allRoutes.filter(route => route.page !== 'home')) {
  test(`${route.path}: initial HTML, hydration, equivalent language, navigation and accessibility`, async ({ page, browser, baseURL }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if(message.type() === 'error') errors.push(message.text()); });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect((await page.goto(route.path))?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.breadcrumbs [aria-current="page"]')).toBeVisible();
    const active = page.locator('header nav a[aria-current]');
    await expect(active).toHaveText(route.page === 'contact' ? labels[route.language].contact : route.page === 'consultant' ? labels[route.language].consultant : labels[route.language].services);
    await expect(active).toHaveAttribute('aria-current', route.page === 'services' || route.page === 'consultant' || route.page === 'contact' ? 'page' : 'location');
    if (route.page === 'consultant') {
      const portrait = page.getByRole('img', { name: 'Juha-Matti Niiranen', exact: true });
      await expect(portrait).toBeVisible();
      await expect(portrait).toHaveJSProperty('complete', true);
      expect(await portrait.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(accessibility.violations).toEqual([]);
    if (route.page === 'services') {
      // The description belongs to the same link as the service heading.
      const overviewUrl = page.url();
      await page.locator('.service-card p').first().click();
      await expect(page).toHaveURL(pagePaths.qa[route.language]);
      await page.goBack();
      await expect(page).toHaveURL(overviewUrl);
    }
    await page.screenshot({ path: testInfo.outputPath('page.png'), fullPage: true });
    if (route.page === 'contact') await page.locator('header nav').getByRole('link',{name:labels[route.language].contact,exact:true}).click();
    else await page.locator('.landing-cta').click();
    await expect(page).toHaveURL(pagePaths.contact[route.language]);
    await expect(page.locator('#contact')).toBeInViewport();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(2);
    await expect(page.locator('a[href^="tel:"]')).toHaveAttribute('href','tel:+358440681897');
    await expect(active).toBeInViewport();
    await page.reload();
    await expect(page.locator('#contact')).toBeInViewport();
    const other=route.language === 'fi' ? 'en' : 'fi';
    await page.locator(`.language-switch a[hreflang="${other}"]`).click();
    await expect(page).toHaveURL(pagePaths.contact[other]);
    await expect(page.locator('html')).toHaveAttribute('lang',other);
    await page.locator('header nav').getByRole('link',{name:labels[other].services,exact:true}).click();
    await expect(page).toHaveURL(pagePaths.services[other]);
    await page.locator('.wordmark').click();
    await expect(page).toHaveURL(pagePaths.home[other]);
    expect(errors).toEqual([]);

    const context=await browser.newContext({javaScriptEnabled:false, viewport: {width:320,height:780}});
    try {
      const plain=await context.newPage();
      expect((await plain.goto(`${baseURL}${route.path}`))?.status()).toBe(200);
      await expect(plain.locator('h1')).toBeVisible();
      if(route.page==='contact') await expect(plain.locator('.contact-business')).toContainText('3671463-8');
      else {
        await expect(plain.locator('.detail-section')).not.toHaveCount(0);
        await expect(plain.locator('.landing-cta')).toHaveAttribute('href',pagePaths.contact[route.language]);
      }
      expect(await plain.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await plain.locator(`.language-switch a[hreflang="${other}"]`).click();
      await expect(plain).toHaveURL(`${baseURL}${pagePaths[route.page][other]}`);
    } finally { await context.close(); }
  });
}
