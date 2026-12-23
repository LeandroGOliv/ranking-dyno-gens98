import { Link } from '@tanstack/react-router'

import { channel } from '@/data/channel'

const ctaClass =
  '-skew-x-12 border px-6 py-2 font-display text-lg font-black uppercase italic focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-4 px-4 pt-5 pb-7 text-center md:grid-cols-2 md:gap-8 md:px-8 md:py-10 md:text-left">
      <img
        src="/event-logo.png"
        alt="Logo do Gens98 Ranking Dyno RS"
        width={411}
        height={276}
        className="mx-auto w-full max-w-[300px] [mask-image:linear-gradient(#000_78%,transparent_96%),linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] [mask-composite:intersect] md:max-w-none"
      />
      <div>
        <h1 className="font-display text-4xl leading-none font-black uppercase italic md:text-5xl">
          Quem tem mais <span className="text-glow">cavalo</span> na roda?
        </h1>
        <p className="mx-auto mt-3 mb-5 max-w-[460px] text-sm leading-relaxed text-[#ccc] md:mx-0 md:text-base">
          O <strong>Ranking Dyno RS</strong> é o evento gratuito do canal <strong>Gens98</strong>:
          os carros da galera sobem no dinamômetro, uma passada cada, e a potência nas rodas (whp)
          define o ranking de cada categoria e o Ranking Supremo.
        </p>
        <div className="flex justify-center gap-3 md:justify-start">
          <Link
            to="/ranking/$slug"
            params={{ slug: 'supremo' }}
            className={`${ctaClass} border-primary bg-primary text-primary-foreground shadow-[0_0_18px_rgb(225_6_0/0.6)] hover:brightness-110`}
          >
            Ver ranking
          </Link>
          <a
            href={channel.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ctaClass} border-[#444] hover:border-foreground max-md:hidden`}
          >
            Assistir no YouTube
          </a>
        </div>
      </div>
    </section>
  )
}
