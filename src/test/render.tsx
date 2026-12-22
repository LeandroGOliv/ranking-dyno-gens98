import {
  createMemoryHistory,
  createRouter,
  RouterContextProvider,
  RouterProvider,
} from '@tanstack/react-router'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'

import { routeTree } from '@/routeTree.gen'

type RenderWithRouterOptions = {
  initialPath?: string
}

/**
 * Renders with the real route tree on an in-memory history.
 * Without `ui`, renders the page matched by `initialPath`; with `ui`, renders only `ui`
 * inside the router context, so `<Link>` and router hooks work as they do in the app.
 */
export async function renderWithRouter(
  ui?: ReactNode,
  { initialPath = '/' }: RenderWithRouterOptions = {},
) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  })
  await router.load()

  const result = render(
    ui === undefined ? (
      <RouterProvider router={router} />
    ) : (
      <RouterContextProvider router={router}>{ui}</RouterContextProvider>
    ),
  )
  return { ...result, router }
}
