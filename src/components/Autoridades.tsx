import { clubData } from '../data/clubData'
import { getIcon } from '../lib/icons'
import SectionTitle from './SectionTitle'

export default function Autoridades() {
  const { autoridades } = clubData

  return (
    <section id="autoridades" className="border-y border-club-border bg-club-card/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle eyebrow={autoridades.eyebrow} titulo={autoridades.titulo} bajada={autoridades.bajada} />
        <p className="mt-4 text-center font-display text-sm uppercase tracking-[0.2em] text-club-white/60">
          {autoridades.periodo}
        </p>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {autoridades.miembros.map((miembro) => {
            const Icon = getIcon(miembro.icono)
            return (
              <li
                key={miembro.cargo}
                className="group rounded-lg border border-club-border bg-club-card p-6 transition-colors duration-300 hover:border-club-red"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-club-red/10 text-club-red transition-colors group-hover:bg-club-red group-hover:text-club-white">
                  <Icon size={22} />
                </span>
                <p className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.15em] text-club-red">
                  {miembro.cargo}
                </p>
                <p className="mt-1 text-lg font-semibold text-club-white">{miembro.nombre}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
