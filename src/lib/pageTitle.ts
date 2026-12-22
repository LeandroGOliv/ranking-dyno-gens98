export const SITE_NAME = 'Gens98 Ranking Dyno RS'

/** Browser tab title; without `page`, just the site name. */
export function pageTitle(page?: string): string {
  return page ? `${page} | ${SITE_NAME}` : SITE_NAME
}
