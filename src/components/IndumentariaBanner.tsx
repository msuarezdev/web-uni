import { ArrowRight, Check, Shirt } from 'lucide-react'
import { clubData } from '../data/clubData'

export default function IndumentariaBanner() {
  const { indumentaria } = clubData

  return (
    <section id="indumentaria" className="relative overflow-hidden border-y border-club-border">
      <div
        className="absolute inset-0 bg-gradient-to-br from-club-card via-club-bg to-[#2a0000]"
        aria-hidden="true"
      />
      {/* Franjas diagonales decorativas */}
      <div
        className="absolute -right-24 top-0 hidden h-full w-96 -skew-x-12 bg-club-red/90 md:block"
        aria-hidden="true"
      />
      <div
        className="absolute right-80 top-0 hidden h-full w-10 -skew-x-12 bg-club-red/40 md:block"
        aria-hidden="true"
      />
      <Shirt
        className="absolute -right-6 top-1/2 hidden -translate-y-1/2 text-club-white/15 md:block"
        size={360}
        strokeWidth={1}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <div className="max-w-2xl">
          <span className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-club-red">
            <span className="h-px w-8 bg-club-red" aria-hidden="true" />
            {indumentaria.eyebrow}
          </span>
          <h2 className="mt-4 text-5xl font-bold leading-none md:text-7xl">
            {indumentaria.titulo} <span className="text-club-red">{indumentaria.tituloDestacado}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed">{indumentaria.bajada}</p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {indumentaria.destacados.map((d) => (
              <li key={d} className="flex items-center gap-2 text-sm font-medium text-club-white">
                <Check size={16} className="text-club-red" />
                {d}
              </li>
            ))}
          </ul>

          <a
            href={indumentaria.urlTienda}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 rounded-md bg-club-red px-8 py-4 font-display text-base font-semibold uppercase tracking-wider text-club-white shadow-lg shadow-club-red/30 transition-colors hover:bg-club-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-white"
          >
            {indumentaria.ctaLabel}
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
