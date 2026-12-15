/** Nombres de íconos disponibles. Se resuelven a componentes en `src/lib/icons.tsx`. */
export type IconName =
  | 'crown'
  | 'user-check'
  | 'file-text'
  | 'file-pen'
  | 'wallet'
  | 'calculator'
  | 'users'
  | 'user-cog'
  | 'baby'
  | 'flame'
  | 'trophy'
  | 'shield'
  | 'shirt'
  | 'megaphone'
  | 'instagram'
  | 'heart-handshake'
  | 'whatsapp'
  | 'mail'
  | 'map-pin'
  | 'user-plus'
  | 'handshake'

export interface NavLink {
  label: string
  href: string
}

export interface ClubInfo {
  nombre: string
  nombreCorto: string
  fundacion: number
  ciudad: string
  provincia: string
  lema: string
  escudo: string
}

export interface CTA {
  label: string
  href: string
  external?: boolean
}

export interface HeroSlide {
  src: string
  alt: string
  /** Encuadre (object-position) para que el foco no se corte en mobile. */
  posicion?: string
}

export interface HeroData {
  badge: string
  titulo: string
  tituloDestacado: string
  bajada: string
  lema: string
  slides: HeroSlide[]
  ctaSocio: CTA
  ctaTienda: CTA
}

export interface FotoHistorica {
  src: string
  alt: string
  rotulo: string
  epigrafe: string
}

export interface Hito {
  anio: string
  texto: string
}

export interface HistoriaData {
  eyebrow: string
  titulo: string
  parrafos: string[]
  hitos: Hito[]
  fotos: FotoHistorica[]
}

export interface Autoridad {
  cargo: string
  nombre: string
  icono: IconName
}

export interface AutoridadesData {
  eyebrow: string
  titulo: string
  bajada: string
  periodo: string
  miembros: Autoridad[]
}

export interface Horario {
  dias: string
  hora: string
  lugar: string
}

export interface Categoria {
  nombre: string
  rangoEdad: string
  descripcion: string
  entrenadores: string[]
  horarios: Horario[]
  icono: IconName
}

export interface CategoriasData {
  eyebrow: string
  titulo: string
  bajada: string
  items: Categoria[]
}

export interface IndumentariaData {
  eyebrow: string
  titulo: string
  tituloDestacado: string
  bajada: string
  destacados: string[]
  ctaLabel: string
  urlTienda: string
}

export interface Sponsor {
  nombre: string
  logo: string
  url?: string
}

export interface Beneficio {
  titulo: string
  descripcion: string
  icono: IconName
}

export interface SponsorsData {
  eyebrow: string
  titulo: string
  bajada: string
  main: Sponsor[]
  publicitarios: Sponsor[]
  cta: {
    titulo: string
    bajada: string
    beneficios: Beneficio[]
    botonLabel: string
    botonHref: string
  }
}

export type ContactoTipo = 'whatsapp' | 'email' | 'ubicacion' | 'instagram'

export interface ContactoItem {
  tipo: ContactoTipo
  titulo: string
  valor: string
  detalle: string
  href: string
  icono: IconName
}

export interface AccionRapida {
  titulo: string
  descripcion: string
  botonLabel: string
  /** Link directo a WhatsApp con mensaje prearmado. */
  href: string
  icono: IconName
}

export interface ContactoData {
  eyebrow: string
  titulo: string
  bajada: string
  items: ContactoItem[]
  acciones: AccionRapida[]
}

export interface RedesData {
  instagramUrl: string
  instagramUsuario: string
}

export interface FloatingButtonData {
  label: string
  href: string
}

export interface FooterData {
  descripcion: string
  creditos: string
}

export interface ClubData {
  club: ClubInfo
  navLinks: NavLink[]
  redes: RedesData
  hero: HeroData
  historia: HistoriaData
  autoridades: AutoridadesData
  categorias: CategoriasData
  indumentaria: IndumentariaData
  sponsors: SponsorsData
  contacto: ContactoData
  floatingButton: FloatingButtonData
  footer: FooterData
}
