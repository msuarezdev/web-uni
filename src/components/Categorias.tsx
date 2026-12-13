import { Clock, MapPin, Users } from 'lucide-react'
import { clubData } from '../data/clubData'
import { getIcon } from '../lib/icons'
import SectionTitle from './SectionTitle'

export default function Categorias() {
  const { categorias } = clubData

  return (
    <section id="categorias" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow={categorias.eyebrow} titulo={categorias.titulo} bajada={categorias.bajada} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {categorias.items.map((cat) => {
            const Icon = getIcon(cat.icono)
            return (
              <article
                key={cat.nombre}
                className="rounded-r-lg border border-l-4 border-club-border border-l-club-red bg-club-card p-7 transition-colors hover:border-club-red"
              >
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-bold">{cat.nombre}</h3>
                    <p className="mt-1 font-display text-sm uppercase tracking-[0.2em] text-club-red">
                      {cat.rangoEdad}
                    </p>
                  </div>
                  <Icon size={30} className="shrink-0 text-club-red" />
                </header>

                <p className="mt-4 leading-relaxed">{cat.descripcion}</p>

                <div className="mt-6 flex items-start gap-3 border-t border-club-border pt-5">
                  <Users size={18} className="mt-0.5 shrink-0 text-club-red" />
                  <p>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-club-white">
                      Entrenadores
                    </span>
                    {cat.entrenadores.join(' · ')}
                  </p>
                </div>

                <ul className="mt-5 space-y-3">
                  {cat.horarios.map((h) => (
                    <li key={`${h.dias}-${h.hora}`} className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:gap-4">
                      <span className="flex items-center gap-2 text-club-white">
                        <Clock size={16} className="text-club-red" />
                        <span className="font-semibold">{h.dias}</span> {h.hora}
                      </span>
                      <span className="flex items-center gap-2 pl-6 sm:pl-0">
                        <MapPin size={16} className="text-club-red" />
                        {h.lugar}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
