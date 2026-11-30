# Polpo Studio — sitio web

Estudio digital independiente de estrategia, diseño y desarrollo web. Este repositorio contiene su sitio: la puerta de entrada al universo de Polpo (conocer el estudio, sus servicios, proyectos y proceso, e iniciar un proyecto). A largo plazo podrá crecer hacia un espacio de clientes (propuestas, avances, archivos, aprobaciones).

El nombre viene de *polpo* (“pulpo” en italiano): inteligencia, curiosidad, adaptabilidad y muchas capacidades conectadas por una misma visión. El pulpo **nunca se dibuja literal**: se expresa con **ilustraciones de líneas** que se curvan, se agrupan y reaccionan.

## Cómo trabajar en este proyecto (instrucciones del dueño)

- **No hagas suposiciones: pregunta cada decisión**, en especial las visuales. Cuando haya alternativas, muéstralas (por ejemplo, comparaciones en Figma o capturas) para que el dueño elija.
- Usa las skills de diseño disponibles (**impeccable**, **frontend-design**) y el MCP/plugin de **Figma**.
- El sitio debe sentirse **dinámico, fácil de usar y de entender**, y **resaltar el concepto de diseño + desarrollo**.
- Idioma: **español es el principal**. Habrá selector ES / EN; **los textos en inglés se definen en el código** (no existen en Figma).
- **Tecnologías:** React 19 · TypeScript · Vite · pnpm 11.10.0 · Tailwind CSS 4 · **Polpo** (librería de UI, `polpo` + `polpo-tailwind-config`; usa la skill `polpo`) · `polpo-eslint-config` · `polpo-typescript-config` · react-i18next · React Router 8 · fuentes con Fontsource. Usa la skill **modern-web-guidance** para HTML/CSS/JS del cliente. Cualquier otra librería, hosting o CMS: pregunta antes.
- **Código en inglés** (nombres, comentarios, commits). Los textos del sitio existen en ES y EN (`src/i18n/locales`).
- Idioma por defecto: el del navegador; si no es ES ni EN, inglés. URLs con prefijo `/es` y `/en` y slugs traducidos (`src/routes/paths.ts`).
- Modo claro/oscuro: sigue al sistema por defecto; la barra de tema guarda la preferencia. Los componentes de Polpo están mapeados a los tokens del estudio (`src/styles/tokens.css`).
- El contenido real (proyectos, correo, WhatsApp, redes, dominio, equipo, razón social/NIT) lo define el dueño después. Mientras tanto se usan los **datos de ejemplo** del diseño, marcados como tales.

## Fuentes de verdad

1. **Figma** — archivo “Polpo Studio — Website”: https://www.figma.com/design/3ygfaajIScwKhoFZye5giL (fileKey `3ygfaajIScwKhoFZye5giL`). Léelo con el MCP de Figma (contexto de diseño, variables, estilos, capturas).
2. `docs/DESIGN.md` — registro de todas las decisiones aprobadas.
3. `docs/SYSTEM-DESIGN.md` — tokens (color, tipo, espacio, radios, movimiento), componentes y breakpoints.
4. `docs/LINE-ILLUSTRATIONS.md` — cómo se generan los fondos y gráficos de líneas (fórmulas) y el loader.
5. `docs/CONTENT.md` — todos los textos del sitio en español.
6. `docs/CONCEPT.md` — el brief original de la marca.
7. Prototipo animado de los loaders (referencia de movimiento): https://claude.ai/artifact/Sa5rqiz3MYnLhCT3kqpdHw

### Mapa de páginas en Figma

| Página | Contenido |
|---|---|
| 01 · Exploración banner | 10 conceptos iniciales (histórico) |
| 02 · Refinamiento A · D · H | Banner final oscuro/claro; componentes **Nav**, **Barra de tema**, **Popover · Tono personalizado**; estados de la barra |
| 03 · Guía visual | Marca, color (variables), tipografía, espacio, líneas, componentes (**Botón**, **Chip**, **Terminal · idea**), movimiento |
| 04 · Landing | Escritorio oscuro, con notas de animación por sección |
| 05 · Landing claro | Mismas secciones en modo claro |
| 06 · Landing móvil | 390 px, oscuro y claro; menú abierto; hoja de tema |
| 07 · Páginas internas | Servicio, Caso, Proyectos, Servicios, Estudio, Contacto (+ estados del formulario), Política de datos, Términos, aviso de cookies; fila en modo claro |
| 08 · Marca y recursos | Isotipo, logos, favicons/iconos de app, iconos de interfaz, imágenes OG, 404 y 500 |
| 09 · Tablet | Landing a 834 px |
| 10 · Loader inicial | Opción **B** elegida, con especificación de movimiento |
| 11 · Decisión · Acento-2 | Regla de acento-2 del tono personalizado (opción **A**) |
| 12 · Decisión · Selector de idioma | Comportamiento ES / EN (opción **A**) |
| 13 · Decisión · "idea." del titular | Degradado de tokens solo en escritorio (opción **A**) |
| 14 · Páginas de servicio | Los otros 7 servicios (contenido de ejemplo); la plantilla 04 está en la página 07 |
| 15 · Páginas internas · móvil y tablet | Las 6 plantillas internas (Servicio, Caso, Proyectos, Servicios, Estudio, Contacto) a 390 y 834 px |
| 16 · Decisión · Enlaces legales | Columna "Legal" en el pie (opción **B**) |
| 17 · Decisión · Configurar cookies | Interruptores dentro del aviso (opción **A**) |
| 18 · Decisión · Combinaciones frecuentes | Enlaces a cada servicio + botón a Contacto (**A + C**, enlaces en blanco) |
| 19 · Decisión · Aviso de datos en formulario | Casilla obligatoria (opción **B**) |

## Decisiones clave (resumen)

- Nombre comercial **Polpo Studio**; logotipo **POLPO**. Isotipo: **“P de líneas”** (tres contornos). El componente maestro del isotipo fue ajustado a mano por el dueño: **no lo modifiques** sin pedirlo; exporta desde Figma.
- Logo en la navegación: **[P]OLPO studio** — el isotipo reemplaza la primera letra, a **1.2× la altura de las mayúsculas**, apoyado en la línea base.
- Tipografía **Sora** (voz) + **JetBrains Mono** (etiquetas, código, terminal).
- Paleta por defecto **Violeta**; segunda **Lima**; además Coral, Cian y Ámbar, y **tono personalizado**.
- **Barra de tema** vertical, centrada en el lateral derecho: modo claro/oscuro · 5 paletas · tono personalizado · líneas de fondo (Campo / Núcleo). En móvil y tablet es un botón flotante que abre una hoja.
- Fondo de líneas del banner: **al azar en cada visita** entre **Campo** y **Núcleo**.
- Banner: “Hagamos real tu próxima idea.” con una **terminal** donde se escribe la idea + chips de sugerencia; marquesina de servicios al pie.
- **Loader inicial: opción B “El núcleo se dibuja”** — en cada carga completa del sitio (no al navegar entre páginas).
- 404: “Buscamos hasta debajo de cada línea… y nada.” — evitar la palabra “brazos” en mensajes de error.

## Reglas de implementación

- Todo color, espacio, radio y tipo sale de los **tokens** (`docs/SYSTEM-DESIGN.md`), expuestos como variables CSS. El modo (oscuro/claro) y la paleta cambian solo variables.
- Las ilustraciones de líneas se **generan en código** (SVG o canvas) con los parámetros documentados; toman los colores de la paleta activa.
- Accesibilidad: contraste AA, foco visible (anillo 2 px), objetivos táctiles ≥ 44 px, navegación por teclado, `prefers-reduced-motion` respetado (líneas estáticas, sin seguimiento del cursor, marquesina detenida, loader = fundido del logo).
- Rendimiento: las animaciones de líneas deben mantenerse fluidas (canvas/WebGL si hace falta, pausar fuera de pantalla).
- Los textos legales (política de datos y términos) son **de referencia y deben ser revisados por un abogado** antes de publicar.
- Persistir en el navegador las preferencias del visitante (modo, paleta, tono, fondo elegido manualmente).

## Pendiente

- Hosting, CMS y analítica.
- Contenido real y revisión legal.
- Textos en inglés.
- Alcance del futuro espacio de clientes.
