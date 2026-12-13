import { clubData } from '../data/clubData'
import SectionTitle from './SectionTitle'

export default function Institucional() {
  const { historia } = clubData

  return (
    <section id="institucional" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionTitle eyebrow={historia.eyebrow} titulo={historia.titulo} align="left" />
          <div className="mt-8 space-y-5 text-base leading-relaxed md:text-lg">
            {historia.parrafos.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {historia.hitos.map((hito) => (
              <li key={hito.anio} className="border-l-2 border-club-red pl-4">
                <span className="font-display text-2xl font-bold text-club-white">{hito.anio}</span>
                <p className="mt-1 text-sm">{hito.texto}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-8 lg:pt-16">
          {historia.fotos.map((foto, i) => (
            <figure key={foto.src} className={i % 2 === 1 ? 'lg:ml-12' : 'lg:mr-12'}>
              <div className="overflow-hidden rounded-lg border border-club-border">
                <img
                  src={foto.src}
                  alt={foto.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover grayscale transition duration-500 hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-start gap-2 text-sm italic text-club-muted">
                <span className="mt-2 h-px w-6 shrink-0 bg-club-red" aria-hidden="true" />
                {foto.epigrafe}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
