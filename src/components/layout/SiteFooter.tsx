type SiteFooterProps = {
  youtubeUrl: string
  instagramUrl: string
}

const linkClass =
  'font-display font-bold uppercase text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function SiteFooter({ youtubeUrl, instagramUrl }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#1f1f22]">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-6 text-sm text-muted-foreground md:flex-row md:justify-between md:px-8">
        <p>© Gens98 Ranking Dyno RS</p>
        <ul className="flex gap-5">
          <li>
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              YouTube
            </a>
          </li>
          <li>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
