import type { RankedCar } from './ranking'
import { RankingRow } from './RankingRow'

type RankingListProps = {
  cars: readonly RankedCar[]
  showCategory: boolean
}

export function RankingList({ cars, showCategory }: RankingListProps) {
  if (cars.length === 0) {
    return (
      <p className="py-10 text-center text-muted-foreground">Nenhum carro nesta categoria ainda</p>
    )
  }

  return (
    <ol>
      {cars.map((car) => (
        <RankingRow key={car.id} car={car} showCategory={showCategory} />
      ))}
    </ol>
  )
}
