import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { clubData } from '../data/clubData'
import { getIcon } from '../lib/icons'
import SectionTitle from './SectionTitle'

export default function Contacto() {
  const { contacto } = clubData

  return (
    <section id="contacto" className="border-t border-club-border bg-club-card/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow={contacto.eyebrow} titulo={contacto.titulo} bajada={contacto.bajada} />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contacto.items.map((item) => {
            const Icon = getIcon(item.icono)
            const external = item.tipo !== 'email'
            return (
              <li key={item.tipo}>
                <a
                  href={item.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex h-full flex-col rounded-lg border border-club-border bg-club-card p-6 transition-colors duration-300 hover:border-club-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-red"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-club-red/10 text-club-red transition-colors group-hover:bg-club-red group-hover:text-club-white">
                      <Icon size={22} />
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="text-club-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-club-red"
                    />
                  </div>
                  <p className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.15em] text-club-red">
                    {item.titulo}
                  </p>
                  <p className="mt-1 break-words font-semibold text-club-white">{item.valor}</p>
                  <p className="mt-1 text-sm">{item.detalle}</p>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {contacto.acciones.map((accion) => {
            const Icon = getIcon(accion.icono)
            return (
              <div
                key={accion.titulo}
                className="flex flex-col gap-6 rounded-lg border border-club-border bg-gradient-to-br from-club-card to-club-bg p-8 transition-colors hover:border-club-red sm:flex-row sm:items-center"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-club-red text-club-white">
                  <Icon size={30} />
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold">{accion.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{accion.descripcion}</p>
                  <a
                    href={accion.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-club-red px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-club-white transition-colors hover:bg-club-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-white"
                  >
                    <MessageCircle size={18} />
                    {accion.botonLabel}
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
