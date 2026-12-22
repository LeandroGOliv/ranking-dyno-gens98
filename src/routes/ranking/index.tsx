import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/ranking/')({
  beforeLoad: () => {
    throw redirect({ to: '/ranking/$slug', params: { slug: 'supremo' }, replace: true })
  },
})
