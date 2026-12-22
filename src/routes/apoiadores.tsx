import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/apoiadores')({
  component: SponsorsPage,
})

function SponsorsPage() {
  return <h1>Patrocinadores</h1>
}
