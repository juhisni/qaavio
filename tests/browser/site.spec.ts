import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const image of await page.locator('img').all()) expect(await image.evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
    // Measure final colors, not transient opacity during scroll-triggered entrances.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(accessibility.violations).toEqual([]);
    await page.goto(path);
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
  expect(result.urls).toEqual(['https://qaavio.fi/', 'https://qaavio.fi/en/']);
});
