import { Link } from '@tanstack/react-router'

import { PageTitle } from '@/components/brand/PageTitle'

export function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-20 text-center">
      <PageTitle accent="não encontrada">Página</PageTitle>
      <p className="text-muted-foreground">
        O endereço que você abriu não existe ou mudou de lugar.
      </p>
      <Link
        to="/"
        className="inline-flex -skew-x-10 items-center rounded-sm bg-primary px-5 py-2 font-display text-lg font-bold text-primary-foreground uppercase shadow-[0_0_12px_rgb(225_6_0/0.6)] hover:bg-glow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        Voltar ao início
      </Link>
    </section>
  )
}
