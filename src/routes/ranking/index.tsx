import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ranking/')({
  component: RankingIndexPage,
})

function RankingIndexPage() {
  return <h1>Ranking</h1>
}
