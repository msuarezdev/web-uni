import type { CSSProperties } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { clubData } from '../data/clubData'
// Recortes al contorno de la prenda (sin márgenes transparentes) para poder dimensionar con precisión
import camisetaFrente from '../assets/camiseta-frente-recorte.png'
import camisetaEspalda from '../assets/camiseta-espalda-recorte.png'

export default function IndumentariaBanner() {
  const { indumentaria } = clubData

  return (
    <section
      id="indumentaria"
      className="relative overflow-hidden border-y border-club-border lg:min-h-[calc(var(--shirts-w)*0.93+9rem)]"
      // Ancho único de la composición: escala con la pantalla pero mantiene siempre la misma proporción interna
      style={{ '--shirts-w': 'clamp(312px, 30.4vw, 624px)' } as CSSProperties}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-club-card via-club-bg to-[#2a0000]"
        aria-hidden="true"
      />
      {/* Franjas diagonales decorativas */}
      <div
        className="absolute -right-24 top-0 hidden h-full w-96 -skew-x-12 bg-club-red/90 lg:block"
        aria-hidden="true"
      />
      <div
        className="absolute right-80 top-0 hidden h-full w-10 -skew-x-12 bg-club-red/40 lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 md:pt-28 lg:py-28 lg:px-8">
        <div className="lg:flex lg:min-h-[500px] lg:items-center">
        <div className="max-w-2xl lg:max-w-md xl:max-w-xl">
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
      </div>


      {/* Camisetas: composición fija (relaciones en %), anclada abajo a la derecha. Sin animaciones. */}
      <div className="relative mx-auto mt-10 aspect-[487/453] mb-10 w-[min(72vw,21rem)] lg:absolute lg:bottom-12 lg:right-[5vw] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[var(--shirts-w)]">
        <img
          src={camisetaEspalda}
          alt="Camiseta oficial del club, espalda"
          className="absolute left-0 top-0 z-10 h-auto w-[59.5%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
        />
        <img
          src={camisetaFrente}
          alt="Camiseta oficial del club, frente"
          className="absolute bottom-0 left-[32.9%] z-20 h-auto w-[67.1%] drop-shadow-[0_24px_36px_rgba(0,0,0,0.75)]"
        />
      </div>
    </section>
  )
}
