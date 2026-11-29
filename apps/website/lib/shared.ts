export const appName = 'medmark';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://brionmario.github.io/medmark';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'brionmario',
  repo: 'medmark',
  branch: 'main',
  // Docs live inside the website app, not at the repo root.
  docsPath: 'apps/website/content/docs',
};

/**
 * Google Tag Manager container ID.
 *
 * The container loads GA4 (`G-D9CP7K9MGB`) via a published "Google Tag". Tags are
 * managed in the Tag Manager UI, so adding tracking rarely needs a code change here.
 * Leave unset (empty string) to disable analytics entirely for a build.
 */
export const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-T3RRNNZS';
