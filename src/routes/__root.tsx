import { createRootRoute, HeadContent, Outlet } from '@tanstack/react-router'

import { NotFound } from '@/components/layout/NotFound'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { channel } from '@/data/channel'
import { pageTitle } from '@/lib/pageTitle'

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: pageTitle() }] }),
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <HeadContent />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter youtubeUrl={channel.youtubeUrl} instagramUrl={channel.instagramUrl} />
    </div>
  )
}
