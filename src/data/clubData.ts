/**
 * ============================================================================
 *  DATOS EDITABLES DEL CLUB
 * ============================================================================
 *  Todos los textos, nombres, horarios, URLs e imágenes del sitio están acá.
 *  El contenido actual es DE EJEMPLO: reemplazalo por la información real
 *  del club. No hace falta tocar ningún componente para actualizar el sitio.
 *
 *  Imágenes: el escudo y el carrusel del hero viven en src/assets y se importan
 *  estáticamente. El resto va en /public/images ("/images/archivo.ext").
 * ============================================================================
 */
import type { ClubData, HeroSlide } from '../types/club'
import escudoUni from '../assets/escudo-uni.png'
import hero1 from '../assets/hero_1.webp'
import hero2 from '../assets/hero_2.webp'
import hero3 from '../assets/hero_3.webp'
import hero4 from '../assets/hero_4.webp'
import historia2000 from '../assets/historia_2000.jpg'
import historiaSonada from '../assets/historia_2.jpg'
import mainMultirrubro24 from '../assets/sponsors/main_multirrubro24.webp'
import mainOpticaLopez from '../assets/sponsors/main_optica-lopez.webp'
import mainRayuela from '../assets/sponsors/main_rayuela.webp'
import mainVzRacing from '../assets/sponsors/main_vzracing_recortado.webp'
import sponsorDrayal from '../assets/sponsors/sponsor_Drayal.webp'
import sponsorFitDelMundo from '../assets/sponsors/sponsor_fitdelmundo.webp'
import sponsorLaBaguette from '../assets/sponsors/sponsor_labaguette_recortado.webp'
import sponsorMartinezSosa from '../assets/sponsors/sponsor_martinez-sosa_recortado.webp'
import sponsorMecanicaArdizzone from '../assets/sponsors/sponsor_mecanicaardizzone.webp'
import sponsorDreamTraining from '../assets/sponsors/spponsor_dreamtraining.webp'
import { buildWhatsappLink } from '../lib/whatsapp'

// ----------------------------------------------------------------------------
//  Datos base (se reutilizan en varias secciones)
// ----------------------------------------------------------------------------
const WHATSAPP_NUMERO = '5492964000000' // TODO: número real (54 9 + característica + número)
const WHATSAPP_VISIBLE = '+54 9 2964 00-0000'
const EMAIL = 'info@universitariorg.com.ar'
const INSTAGRAM_USUARIO = 'clubunirugby'
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`
const TIENDA_URL = 'https://universitariorg.mitiendanube.com' // TODO: URL real de Tienda Nube
const DIRECCION = 'Av. San Martín 1500, Río Grande'
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Av. San Martín 1500, Río Grande, Tierra del Fuego, Argentina')

const MENSAJE_SOCIO = '¡Hola! Quiero asociarme al Club Universitario de Rugby. ¿Me pasan información?'
const MENSAJE_SPONSOR =
  '¡Hola! Me interesa ser sponsor del Club Universitario de Rugby. ¿Me pasan información sobre las propuestas?'

const heroSlides: HeroSlide[] = [
  { src: hero1, alt: 'Plantel del Club Universitario de Rugby en la cancha', posicion: 'center' },
  { src: hero2, alt: 'Jugadores del Club Universitario durante un partido', posicion: 'center' },
  { src: hero3, alt: 'Equipo del Club Universitario de Rugby', posicion: 'center' },
  { src: hero4, alt: 'Club Universitario de Rugby en Río Grande', posicion: 'center' },
]

const wa = (mensaje?: string) => buildWhatsappLink(WHATSAPP_NUMERO, mensaje)

// ----------------------------------------------------------------------------
//  Datos del sitio
// ----------------------------------------------------------------------------
export const clubData: ClubData = {
  club: {
    nombre: 'Club Universitario de Rugby',
    nombreCorto: 'Universitario RG',
    fundacion: 1996,
    ciudad: 'Río Grande',
    provincia: 'Tierra del Fuego',
    lema: 'Rugby, valores y comunidad en el fin del mundo',
    escudo: escudoUni,
  },

  navLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Institucional', href: '#institucional' },
    { label: 'Autoridades', href: '#autoridades' },
    { label: 'Categorías', href: '#categorias' },
    { label: 'Indumentaria', href: '#indumentaria' },
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Contacto', href: '#contacto' },
  ],

  redes: {
    instagramUrl: INSTAGRAM_URL,
    instagramUsuario: `@${INSTAGRAM_USUARIO}`,
  },

  hero: {
    badge: 'Rugby · Río Grande · Tierra del Fuego',
    titulo: 'Club',
    tituloDestacado: 'Universitario',
    bajada:
      'Un espacio para compartir, crecer y hacer equipo dentro y fuera de la cancha.',
    lema: 'Familia UNIda.',
    slides: heroSlides,
    ctaSocio: { label: 'Quiero ser socio', href: wa(MENSAJE_SOCIO), external: true },
    ctaTienda: { label: 'Tienda oficial', href: TIENDA_URL, external: true },
  },

  historia: {
    eyebrow: 'Reseña histórica',
    titulo: 'Nuestra historia',
    parrafos: [
      'El Club Universitario de Rugby nació el 10 de enero de 2000 en Río Grande, Tierra del Fuego, impulsado por un grupo de apasionados por la ovalada. Apenas unos meses después, el 22 de abril de ese mismo año, participó como institución fundadora de la Unión de Rugby de Tierra del Fuego (URTDF).',
      "A diferencia de otros clubes de la isla, Uni forjó su identidad a pulmón. En el predio del Cono de Sombra levantó su casa espiritual, 'La Soñada': cancha, haches, vestuarios y quinchos construidos con el esfuerzo colectivo de jugadores, dirigentes y familias frente al viento y el frío fueguino.",
      'En lo deportivo, el club escribió páginas memorables como el título provincial de Primera División en la temporada 2013/14, la histórica consagración local en la VII Copa Ciudad de Río Grande en 2023 y el protagonismo constante de sus divisiones juveniles y su plantel femenino en torneos regionales y nacionales.',
      'Con más de 25 años de historia, seguimos creciendo como una gran familia que defiende el respeto, la solidaridad, la disciplina y el sentido de pertenencia.',
    ],
    hitos: [
      { anio: '2000', texto: 'Fundación del club (10 de enero) y miembro fundador de la URTDF.' },
      { anio: '2013/14', texto: 'Campeones provinciales de Primera División tras vencer 9-6 en la final a RGRHC.' },
      { anio: '2021', texto: 'Acuerdo histórico con el Municipio por un terreno propio definitivo.' },
      { anio: '2023 - 2025', texto: 'Campeones de la VII Copa Ciudad de Río Grande y celebración de los 25 años.' },
    ],
    fotos: [
      {
        src: historia2000,
        alt: 'Primeros pasos del Club Universitario de Rugby en Río Grande',
        rotulo: 'Fundación · 2000',
        epigrafe: 'Primeros pasos del Club Universitario de Rugby en Río Grande.',
      },
      {
        src: historiaSonada,
        alt: 'La cancha de La Soñada y sus haches cubiertas de nieve',
        rotulo: 'La Soñada · Invierno fueguino',
        epigrafe: 'La cancha y sus haches cubiertas de nieve, reflejo del esfuerzo y el clima del fin del mundo.',
      },
    ],
  },

  autoridades: {
    eyebrow: 'Comisión directiva',
    titulo: 'Autoridades',
    bajada: 'Las personas que conducen el día a día del club de manera voluntaria.',
    periodo: 'Período 2025 – 2027',
    miembros: [
      { cargo: 'Presidente', nombre: 'Martín Gutiérrez', icono: 'crown' },
      { cargo: 'Vicepresidente', nombre: 'Laura Fernández', icono: 'user-check' },
      { cargo: 'Secretario', nombre: 'Diego Paredes', icono: 'file-text' },
      { cargo: 'Prosecretaria', nombre: 'Carolina Ríos', icono: 'file-pen' },
      { cargo: 'Tesorero', nombre: 'Javier Medina', icono: 'wallet' },
      { cargo: 'Protesorera', nombre: 'Natalia Sosa', icono: 'calculator' },
      { cargo: 'Vocal titular', nombre: 'Federico Acosta', icono: 'users' },
      { cargo: 'Vocal suplente', nombre: 'Sofía Ledesma', icono: 'user-cog' },
    ],
  },

  categorias: {
    eyebrow: 'Divisiones',
    titulo: 'Categorías',
    bajada: 'Hay un lugar para vos en cada etapa. Acercate a un entrenamiento y sumate.',
    items: [
      {
        nombre: 'Infantiles',
        rangoEdad: 'M6 a M14',
        descripcion:
          'Escuelita de rugby con foco en el juego, la diversión y el aprendizaje de los valores del deporte.',
        entrenadores: ['Pablo Herrera', 'Valeria Quiroga'],
        horarios: [
          { dias: 'Sábados', hora: '10:00 a 12:00 hs', lugar: 'Predio del club' },
          { dias: 'Miércoles', hora: '18:00 a 19:30 hs', lugar: 'Gimnasio municipal' },
        ],
        icono: 'baby',
      },
      {
        nombre: 'Juveniles',
        rangoEdad: 'M15 a M19',
        descripcion:
          'Desarrollo técnico, táctico y físico. Competencia en los torneos juveniles de la región.',
        entrenadores: ['Gonzalo Vera', 'Matías Romero'],
        horarios: [
          { dias: 'Martes y jueves', hora: '18:30 a 20:30 hs', lugar: 'Predio del club' },
          { dias: 'Sábados', hora: '14:00 hs', lugar: 'Partidos / predio del club' },
        ],
        icono: 'flame',
      },
      {
        nombre: 'Plantel Superior',
        rangoEdad: 'Mayores de 19',
        descripcion:
          'Primera e Intermedia. Representan al club en el torneo de la Unión de Rugby de Tierra del Fuego.',
        entrenadores: ['Hernán Castro', 'Lucas Domínguez'],
        horarios: [
          { dias: 'Lunes, miércoles y viernes', hora: '20:00 a 22:00 hs', lugar: 'Predio del club' },
          { dias: 'Sábados', hora: '16:00 hs', lugar: 'Partidos' },
        ],
        icono: 'trophy',
      },
      {
        nombre: 'Femenino',
        rangoEdad: 'Desde 15 años',
        descripcion:
          'Rugby femenino en modalidad seven. Un espacio para aprender, competir y crecer en equipo.',
        entrenadores: ['Agustina Morales', 'Rocío Benítez'],
        horarios: [
          { dias: 'Martes y jueves', hora: '20:30 a 22:00 hs', lugar: 'Predio del club' },
          { dias: 'Domingos', hora: '11:00 hs', lugar: 'Encuentros de seven' },
        ],
        icono: 'shield',
      },
    ],
  },

  indumentaria: {
    eyebrow: 'Tienda oficial',
    titulo: 'Vestí los colores',
    tituloDestacado: 'del club',
    bajada:
      'Camisetas, buzos y accesorios oficiales. Cada compra suma para seguir haciendo crecer al club.',
    destacados: ['Camiseta oficial', 'Buzos y camperas', 'Accesorios'],
    ctaLabel: 'Visitar nuestra tienda',
    urlTienda: TIENDA_URL,
  },

  sponsors: {
    eyebrow: 'Nos acompañan',
    titulo: 'Sponsors',
    bajada: 'Empresas y comercios que hacen posible el crecimiento del club.',
    main: [
      { nombre: 'Multirrubro 24/7', logo: mainMultirrubro24, url: 'https://www.instagram.com/multirubro24.7/' },
      { nombre: 'Óptica López', logo: mainOpticaLopez, url: 'https://www.instagram.com/opticalopezrg/' },
      { nombre: 'Rayuela', logo: mainRayuela, url: 'https://www.instagram.com/rayuelariogrande/' },
      { nombre: 'VZ Racing', logo: mainVzRacing, url: 'https://www.instagram.com/vz_riogrande/' },
    ],
    publicitarios: [
      { nombre: 'DraYal', logo: sponsorDrayal },
      { nombre: 'Fit del Mundo', logo: sponsorFitDelMundo, url: 'https://www.instagram.com/fitdelmundo/' },
      { nombre: 'La Baguette', logo: sponsorLaBaguette, url: 'https://www.instagram.com/la.baguette9420/' },
      { nombre: 'Martínez Sosa', logo: sponsorMartinezSosa, url: 'https://www.instagram.com/martinezsosa.tdf/' },
      { nombre: 'Mecánica Ardizzone', logo: sponsorMecanicaArdizzone, url: 'https://www.instagram.com/mecanicaardizzone/' },
      { nombre: 'Dream Training', logo: sponsorDreamTraining, url: 'https://www.instagram.com/dreamtraining.ap/' },
    ],
    cta: {
      titulo: '¿Querés ser sponsor del club?',
      bajada:
        'Sumá tu marca a un proyecto deportivo y social que llega a cientos de familias de Río Grande.',
      beneficios: [
        {
          titulo: 'Marca en la camiseta',
          descripcion: 'Visibilidad en la indumentaria oficial de las divisiones.',
          icono: 'shirt',
        },
        {
          titulo: 'Cartelería en el predio',
          descripcion: 'Presencia en partidos, torneos y eventos del club.',
          icono: 'megaphone',
        },
        {
          titulo: 'Difusión en redes',
          descripcion: 'Menciones y contenido en nuestras redes sociales.',
          icono: 'instagram',
        },
        {
          titulo: 'Impacto en la comunidad',
          descripcion: 'Asociá tu marca a valores de deporte e inclusión.',
          icono: 'heart-handshake',
        },
      ],
      botonLabel: 'Quiero ser sponsor',
      botonHref: wa(MENSAJE_SPONSOR),
    },
  },

  contacto: {
    eyebrow: 'Administración',
    titulo: 'Administración & Contacto',
    bajada: 'Escribinos por cualquiera de nuestros canales. Te respondemos a la brevedad.',
    items: [
      {
        tipo: 'whatsapp',
        titulo: 'WhatsApp',
        valor: WHATSAPP_VISIBLE,
        detalle: 'Lunes a viernes de 9 a 18 hs',
        href: wa('¡Hola! Quería hacer una consulta al club.'),
        icono: 'whatsapp',
      },
      {
        tipo: 'email',
        titulo: 'Mail oficial',
        valor: EMAIL,
        detalle: 'Administración y consultas generales',
        href: `mailto:${EMAIL}`,
        icono: 'mail',
      },
      {
        tipo: 'ubicacion',
        titulo: 'Ubicación',
        valor: DIRECCION,
        detalle: 'Tierra del Fuego, Argentina',
        href: MAPS_URL,
        icono: 'map-pin',
      },
      {
        tipo: 'instagram',
        titulo: 'Instagram',
        valor: `@${INSTAGRAM_USUARIO}`,
        detalle: 'Novedades, resultados y fotos',
        href: INSTAGRAM_URL,
        icono: 'instagram',
      },
    ],
    acciones: [
      {
        titulo: 'Quiero ser socio',
        descripcion:
          'Asociate y formá parte de la familia de Universitario. Tu cuota sostiene las divisiones formativas.',
        botonLabel: 'Asociarme por WhatsApp',
        href: wa(MENSAJE_SOCIO),
        icono: 'user-plus',
      },
      {
        titulo: 'Quiero ser sponsor',
        descripcion:
          'Acompañá al club con tu empresa o comercio y llegá a toda la comunidad riograndense.',
        botonLabel: 'Consultar por WhatsApp',
        href: wa(MENSAJE_SPONSOR),
        icono: 'handshake',
      },
    ],
  },

  floatingButton: {
    label: 'Quiero ser socio',
    href: wa(MENSAJE_SOCIO),
  },

  footer: {
    descripcion:
      'Formando jugadores y personas desde el 2000 en Río Grande, Tierra del Fuego.',
    creditos: 'Club Universitario de Rugby – Río Grande, Tierra del Fuego',
  },
}
