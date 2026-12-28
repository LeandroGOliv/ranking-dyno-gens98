/**
 * Public origin of the current build: SITE_URL when set (Docker image), otherwise the address of the
 * Vercel deployment, or '' when neither exists.
 * Link previews need absolute image URLs; previews use their own deployment's address.
 */
export function siteUrl(env: Record<string, string | undefined>): string {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/+$/, '')

  const host = env.VERCEL_ENV === 'production' ? env.VERCEL_PROJECT_PRODUCTION_URL : env.VERCEL_URL
  return host ? `https://${host}` : ''
}
