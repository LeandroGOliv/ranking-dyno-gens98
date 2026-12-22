const whpFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })

export function formatWhp(whp: number): string {
  return whpFormatter.format(whp)
}
