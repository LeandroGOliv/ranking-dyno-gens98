const formatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })

/** Formats a dyno measurement (whp or torque) in pt-BR. */
export function formatNumber(value: number): string {
  return formatter.format(value)
}
