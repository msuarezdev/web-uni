# Identidad y Reglas del Proyecto — Club Universitario de Rugby

## Stack Tecnológico Obligatorio
- **Framework:** React 19 con TypeScript (`.tsx`)
- **Bundler:** Vite
- **Estilos:** Tailwind CSS (configurado con variables/tokens de color propios del club)
- **Iconografía:** `lucide-react` (prohibido usar emojis nativos en la UI)
- **Arquitectura:** SPA (Single Page Application) estática, sin backend ni base de datos, pensada para deploy directo en Vercel/Netlify.

## Contexto General
- Sitio web institucional y landing page del Club Universitario  de rugby ubicado en Río Grande, Tierra del Fuego, Argentina.
- Deporte único: **Rugby** (no incluir referencias a hockey ni a otras disciplinas).
- Idioma: Español argentino (voseo natural en CTAs y textos institucionales).

## Identidad Visual y Paleta de Colores
- **Estilo:** Estética deportiva moderna en modo oscuro (*dark mode* de alto contraste).
- **Fondo principal:** `#0B0B0D`
- **Fondo secundario / Cards:** `#141417` con bordes `#232329` (borde activo/hover en `#FE0501`)
- **Color primario / Acento:** `#FE0501` (rojo vibrante del club)
- **Texto:** `#FFFFFF` (titulares) y `#A1A1AA` (párrafos y subtítulos)
- **Tipografía:** Fuente condensada en mayúsculas para títulos (`Oswald` o `Barlow Condensed` desde Google Fonts) + sans-serif limpia para cuerpo (`Inter`).

## Secciones de la Landing (Scroll suave por anclas)
1. **Navbar fijo:** Logo/escudo a la izquierda, links (`INICIO`, `INSTITUCIONAL`, `AUTORIDADES`, `CATEGORÍAS`, `INDUMENTARIA`, `SPONSORS`, `CONTACTO`) e ícono de Instagram a la derecha. Menú drawer/hamburguesa en mobile.
2. **Hero Full-Screen:** Imagen de equipo con overlay oscuro, badge superior, nombre del club en tipografía gigante, bajada corta y CTAs (`QUIERO SER SOCIO` y `TIENDA OFICIAL`).
3. **Institucional (Reseña Histórica):** Dos columnas: historia a la izquierda y fotos históricas con epígrafe a la derecha.
4. **Autoridades (Comisión Directiva):** Grilla de tarjetas `#141417` con ícono de `lucide-react`, cargo en `#FE0501` y nombre.
5. **Categorías:** Grilla de tarjetas con borde izquierdo `#FE0501` detallando divisiones de rugby (Infantiles, Juveniles, Plantel Superior, Femenino) con entrenadores/horarios.
6. **Banner Indumentaria (Tienda Oficial):** Banner destacado de ancho completo con degradado oscuro y acentos `#FE0501` promocionando la indumentaria oficial con botón CTA (`VISITAR NUESTRA TIENDA →`) hacia Tienda Nube.
7. **Sponsors:** Dos niveles (`MAIN SPONSORS` y `SPONSORS PUBLICITARIOS`) con logos monocromáticos sobre fondo oscuro + bloque CTA *"¿Querés ser sponsor del club?"* con 4 beneficios y botón de contacto.
8. **Administración & Contacto + Footer:**
   - 4 tarjetas de contacto (WhatsApp, Mail oficial, Ubicación en Río Grande con link a Maps, Instagram).
   - 2 tarjetas inferiores de acción rápida: **Quiero ser socio** y **Quiero ser sponsor**, con botones directos a WhatsApp.
   - **Botón flotante inferior derecho:** Pill rojo `#FE0501` fijo con texto `QUIERO SER SOCIO`.

## Lo que NO debe incluirse
- Sin secciones de Hockey ni selector de disciplinas.
- Sin sección de Galería de fotos.
- Sin librerías pesadas innecesarias (no usar Bootstrap, Material UI ni jQuery).

## Convenciones de Código
- Componentes modulares en `src/components/` (`Navbar.tsx`, `Hero.tsx`, `Institucional.tsx`, `Autoridades.tsx`, `Categorias.tsx`, `IndumentariaBanner.tsx`, `Sponsors.tsx`, `Contacto.tsx`, `Footer.tsx`, `FloatingSocioButton.tsx`).
- Todos los textos, horarios, nombres, URLs y datos editables centralizados en `src/data/clubData.ts` con interfaces TypeScript bien definidas en `src/types/club.ts`.
