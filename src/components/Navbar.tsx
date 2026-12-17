import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { clubData } from '../data/clubData'
import { InstagramIcon } from '../lib/icons'

export default function Navbar() {
  const { club, navLinks, redes } = clubData
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-club-border bg-club-bg/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"
        aria-label="Navegación principal"
      >
        <a href="#inicio" className="flex items-center gap-3" onClick={close}>
          <img src={club.escudo} alt={`Escudo del ${club.nombre}`} className="h-11 w-11 object-contain" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold uppercase tracking-wide text-club-white">
              Universitario
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-club-muted">
              Rugby · {club.provincia}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-display text-sm font-medium uppercase tracking-wider text-club-white/80 transition-colors hover:text-club-red"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={redes.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${redes.instagramUsuario}`}
            className="rounded-full p-2 text-club-white transition-colors hover:text-club-red"
          >
            <InstagramIcon size={22} />
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-club-white lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Drawer mobile */}
      <div
        className={`fixed inset-0 top-20 z-30 bg-black/70 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={`fixed right-0 top-20 z-40 flex h-[calc(100dvh-5rem)] w-72 max-w-[85vw] flex-col border-l border-club-border bg-club-bg transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col p-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="block border-b border-club-border py-4 font-display text-xl font-medium uppercase tracking-wider text-club-white transition-colors hover:text-club-red"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={redes.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-6 mt-auto mb-8 flex items-center gap-3 text-club-muted hover:text-club-red"
        >
          <InstagramIcon size={20} />
          {redes.instagramUsuario}
        </a>
      </aside>
    </header>
  )
}
