import { clubData } from '../data/clubData'
import { InstagramIcon } from '../lib/icons'

export default function Footer() {
  const { club, navLinks, redes, footer } = clubData
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-club-border bg-club-bg pb-28 pt-16 md:pb-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.2fr_1fr_auto] lg:px-8">
        <div>
          <a href="#inicio" className="flex items-center gap-3">
            <img src={club.escudo} alt={`Escudo del ${club.nombre}`} className="h-14 w-14 object-contain" />
            <span className="font-display text-2xl font-bold uppercase tracking-wide text-club-white">
              {club.nombre}
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{footer.descripcion}</p>
        </div>

        <nav aria-label="Links del pie de página">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-club-white">Secciones</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-club-red">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-club-white">Seguinos</p>
          <a
            href={redes.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-2 text-sm transition-colors hover:text-club-red"
          >
            <InstagramIcon size={20} />
            {redes.instagramUsuario}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-club-border px-5 pt-6 text-xs lg:px-8">
        © {year} {footer.creditos}
      </div>
    </footer>
  )
}
