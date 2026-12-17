import { MessageCircle } from 'lucide-react'
import type { Sponsor } from '../types/club'
import { clubData } from '../data/clubData'
import { getIcon } from '../lib/icons'
import SectionTitle from './SectionTitle'

type SponsorSize = 'lg' | 'sm'

function SponsorLogo({
  sponsor,
  size,
  decorative = false,
}: {
  sponsor: Sponsor
  size: SponsorSize
  /** Copia visual del marquee: se oculta a lectores de pantalla y al foco. */
  decorative?: boolean
}) {
  // Caja de tamaño fijo + imagen h-full/object-contain: todos los logos quedan parejos.
  const box =
    size === 'lg' ? 'h-40 w-56 p-6 md:h-48 md:w-72 md:p-8' : 'h-28 w-40 p-4 md:h-32 md:w-48'
  const content = (
    <img
      src={sponsor.logo}
      alt={decorative ? '' : sponsor.nombre}
      loading="lazy"
      className="h-full w-full object-contain"
    />
  )

  const classes = `group flex shrink-0 items-center justify-center rounded-lg border border-club-border bg-club-card transition-colors hover:border-club-red ${box}`

  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visitar Instagram de ${sponsor.nombre}`}
      tabIndex={decorative ? -1 : undefined}
      className={`${classes} cursor-pointer`}
    >
      {content}
    </a>
  ) : (
    <div className={classes}>{content}</div>
  )
}

const MARQUEE_COPIES = 4

function SponsorMarquee({
  sponsors,
  size,
  direction,
  duration,
}: {
  sponsors: Sponsor[]
  size: SponsorSize
  direction: 'normal' | 'reverse'
  duration: string
}) {
  return (
    <div className="marquee mt-6">
      <div
        className="marquee-track"
        data-direction={direction}
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
          <div key={copy} className="marquee-group" aria-hidden={copy > 0 ? true : undefined}>
            {sponsors.map((s) => (
              <SponsorLogo key={s.nombre} sponsor={s} size={size} decorative={copy > 0} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function TierHeading({ children }: { children: string }) {
  return (
    <h3 className="flex items-center gap-4 text-lg font-semibold tracking-[0.25em] text-club-white/80">
      {children}
      <span className="h-px flex-1 bg-club-border" aria-hidden="true" />
    </h3>
  )
}

export default function Sponsors() {
  const { sponsors } = clubData

  return (
    <section id="sponsors" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow={sponsors.eyebrow} titulo={sponsors.titulo} bajada={sponsors.bajada} />

        <div className="mt-14 space-y-12">
          <div>
            <TierHeading>Main sponsors</TierHeading>
            <SponsorMarquee sponsors={sponsors.main} size="lg" direction="normal" duration="50s" />
          </div>

          <div>
            <TierHeading>Sponsors publicitarios</TierHeading>
            <SponsorMarquee sponsors={sponsors.publicitarios} size="sm" direction="reverse" duration="45s" />
          </div>
        </div>

        {/* CTA sponsor */}
        <div className="relative mt-20 overflow-hidden rounded-xl border border-club-red/40 bg-gradient-to-br from-club-card to-club-bg p-8 md:p-12">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-club-red/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h3 className="text-4xl font-bold leading-tight md:text-5xl">{sponsors.cta.titulo}</h3>
              <p className="mt-4 text-lg leading-relaxed">{sponsors.cta.bajada}</p>
              <a
                href={sponsors.cta.botonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-club-red px-7 py-3.5 font-display font-semibold uppercase tracking-wider text-club-white transition-colors hover:bg-club-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-white"
              >
                <MessageCircle size={20} />
                {sponsors.cta.botonLabel}
              </a>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {sponsors.cta.beneficios.map((b) => {
                const Icon = getIcon(b.icono)
                return (
                  <li key={b.titulo} className="rounded-lg border border-club-border bg-club-bg/60 p-5">
                    <Icon size={24} className="text-club-red" />
                    <p className="mt-3 font-display text-lg font-semibold uppercase tracking-wide text-club-white">
                      {b.titulo}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{b.descripcion}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
