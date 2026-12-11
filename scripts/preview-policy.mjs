/** Git-integrated Cloudflare Pages supplies CF_PAGES_BRANCH for production and previews. */
export function isPreviewBuild(environment) {
  return environment.CF_PAGES === '1' && environment.CF_PAGES_BRANCH !== 'main';
}
export function preventIndexing(html) {
  return html.replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"');
}
