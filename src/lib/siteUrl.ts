/**
 * Public origin of the current Vercel build, or '' outside Vercel.
 * Link previews need absolute image URLs; previews use their own deployment's address.
 */
export function siteUrl(env: Record<string, string | undefined>): string {
  const host = env.VERCEL_ENV === 'production' ? env.VERCEL_PROJECT_PRODUCTION_URL : env.VERCEL_URL
  return host ? `https://${host}` : ''
}
