import { MessageCircle } from 'lucide-react'
import type { Sponsor } from '../types/club'
import { clubData } from '../data/clubData'
import { getIcon } from '../lib/icons'
import SectionTitle from './SectionTitle'

function SponsorLogo({ sponsor, size }: { sponsor: Sponsor; size: 'lg' | 'sm' }) {
  const box =
    size === 'lg' ? 'h-32 md:h-36 p-8' : 'h-24 p-5'
  const content = (
    <img
      src={sponsor.logo}
      alt={sponsor.nombre}
      loading="lazy"
      className="max-h-full w-full object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100"
    />
  )

  const classes = `group flex items-center justify-center rounded-lg border border-club-border bg-club-card transition-colors hover:border-club-red ${box}`

  return sponsor.url ? (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <div className={classes}>{content}</div>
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
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {sponsors.main.map((s) => (
                <SponsorLogo key={s.nombre} sponsor={s} size="lg" />
              ))}
            </div>
          </div>

          <div>
            <TierHeading>Sponsors publicitarios</TierHeading>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {sponsors.publicitarios.map((s) => (
                <SponsorLogo key={s.nombre} sponsor={s} size="sm" />
              ))}
            </div>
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
