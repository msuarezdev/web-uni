import { useCallback, useEffect, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ShoppingBag, UserPlus } from 'lucide-react'
import { clubData } from '../data/clubData'

const INTERVALO_MS = 6000

function usePrefiereMenosMovimiento() {
  const [reducido, setReducido] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducido(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reducido
}

export default function Hero() {
  const { hero } = clubData
  const { slides } = hero
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const reducido = usePrefiereMenosMovimiento()

  const ir = useCallback((i: number) => setActual((i + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (reducido || pausado || slides.length < 2) return
    const id = window.setTimeout(() => ir(actual + 1), INTERVALO_MS)
    return () => window.clearTimeout(id)
  }, [actual, reducido, pausado, ir, slides.length])

  return (
    <section
      id="inicio"
      aria-roledescription="carrusel"
      aria-label="Imágenes del club"
      className="relative flex min-h-screen items-center overflow-hidden"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== actual}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          style={{ objectPosition: slide.posicion }}
          className={`absolute inset-0 h-full w-full object-cover ${
            reducido ? '' : 'transition-opacity duration-1000 ease-in-out'
          } ${i === actual ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-club-bg/95 via-black/40 to-black/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-club-bg/80 via-club-bg/20 to-transparent" aria-hidden="true" />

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

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-club-white/90 [text-shadow:0_1px_12px_rgb(0_0_0/0.7)] md:text-xl">{hero.bajada}</p>

        <p className="mt-3 font-display text-3xl font-semibold tracking-wide text-club-white [text-shadow:0_1px_12px_rgb(0_0_0/0.7)] md:text-4xl">
          {hero.lema.split(/(UNI)(?=da)/).map((parte, i) =>
            parte === 'UNI' ? (
              <span key={i} className="text-club-red">{parte}</span>
            ) : (
              parte
            ),
          )}
        </p>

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

      {slides.length > 1 && (
        <div className="absolute bottom-8 right-5 flex items-center gap-2 lg:right-8">
          <button
            type="button"
            onClick={() => ir(actual - 1)}
            aria-label="Imagen anterior"
            className="rounded-full border border-club-white/30 bg-black/50 p-2 text-club-white transition-colors hover:border-club-red hover:text-club-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-red"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-1" role="group" aria-label="Elegir imagen">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => ir(i)}
                aria-label={`Ir a la imagen ${i + 1} de ${slides.length}`}
                aria-current={i === actual}
                className="group flex h-6 w-5 items-center justify-center focus-visible:outline-none"
              >
                <span
                  className={`h-1.5 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-club-red ${
                    i === actual ? 'w-6 bg-club-red' : 'w-3 bg-club-white/50 group-hover:bg-club-white'
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => ir(actual + 1)}
            aria-label="Imagen siguiente"
            className="rounded-full border border-club-white/30 bg-black/50 p-2 text-club-white transition-colors hover:border-club-red hover:text-club-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-red"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}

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
