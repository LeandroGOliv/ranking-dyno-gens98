/** Profile URL for a handle without the leading "@". */
export function instagramUrl(handle: string): string {
  return `https://www.instagram.com/${handle}/`
}
