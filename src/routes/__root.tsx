import { createRootRoute, Outlet } from '@tanstack/react-router'

import { NotFound } from '@/components/layout/NotFound'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

// TODO confirmar: provisional channel links; Task 8 replaces them with `channel` data.
const YOUTUBE_URL = 'https://www.youtube.com/@gens98'
const INSTAGRAM_URL = 'https://www.instagram.com/gens98/'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter youtubeUrl={YOUTUBE_URL} instagramUrl={INSTAGRAM_URL} />
    </div>
  )
}
