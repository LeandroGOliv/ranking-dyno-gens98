import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ranking/$slug')({
  component: RankingPage,
})

function RankingPage() {
  const { slug } = Route.useParams()
  return <h1>Ranking {slug}</h1>
}
