import { createRootRoute, Outlet } from '@tanstack/react-router'

import { NotFound } from '@/components/layout/NotFound'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { channel } from '@/data/channel'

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
      <SiteFooter youtubeUrl={channel.youtubeUrl} instagramUrl={channel.instagramUrl} />
    </div>
  )
}
