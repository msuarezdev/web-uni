import { ChevronDown, ShoppingBag, UserPlus } from 'lucide-react'
import { clubData } from '../data/clubData'

export default function Hero() {
  const { hero, club } = clubData

  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={hero.imagen}
        alt={`Plantel del ${club.nombre}`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-club-bg via-black/75 to-black/60" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-club-bg/90 via-transparent to-transparent" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-24 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-club-red/60 bg-club-red/10 px-4 py-1.5 font-display text-xs font-medium uppercase tracking-[0.25em] text-club-white sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-club-red" aria-hidden="true" />
          {hero.badge}
        </span>

        <h1 className="mt-6 text-6xl font-bold leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl">
          {hero.titulo}
          <br />
          <span className="text-club-red">{hero.tituloDestacado}</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-club-muted md:text-xl">{hero.bajada}</p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={hero.ctaSocio.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-club-red px-8 py-4 font-display text-base font-semibold uppercase tracking-wider text-club-white transition-colors hover:bg-club-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-white"
          >
            <UserPlus size={20} />
            {hero.ctaSocio.label}
          </a>
          <a
            href={hero.ctaTienda.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-club-white/80 px-8 py-4 font-display text-base font-semibold uppercase tracking-wider text-club-white transition-colors hover:border-club-red hover:text-club-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-red"
          >
            <ShoppingBag size={20} />
            {hero.ctaTienda.label}
          </a>
        </div>
      </div>

      <a
        href="#institucional"
        aria-label="Ir a la sección institucional"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-club-white/70 hover:text-club-red"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
