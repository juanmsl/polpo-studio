# Polpo — Registro de decisiones de diseño

Última actualización: 28 de noviembre de 2026.

## Decididas
- Nombre comercial: **Polpo Studio**. Identidad visual principal (logotipo): **POLPO**. Frases como "Made by Polpo" o "Build with Polpo" forman parte del sistema verbal.
- **Isotipo: opción C · P de líneas.** El dueño ajustó a mano su componente principal ("Isotipo" › "Opción=P de líneas", página 08 de Figma): no modificarlo sin pedirlo; exportar desde Figma.
- **Logo en la navegación: opción 2** — [P]OLPO studio: el isotipo reemplaza la primera letra, a 1.2× la altura de las mayúsculas, apoyado en la línea base. Componente "Logo · Navegación" (Oscuro / Claro). El pie de página conserva POLPO completo en contorno.
- Idioma del sitio: **español principal**, con selector ES / EN. **Los textos en inglés se definen en el código.**
- Navegación: logo [P]OLPO studio · Estudio, Servicios, Proyectos, Proceso, Contacto · ES/EN · Iniciar proyecto.
- **Selector de idioma (opción A, página 12 de Figma):**
  - Escritorio: "ES / EN" son dos enlaces; el idioma actual va resaltado (relleno acento 18 % + texto acento-suave).
  - Móvil y tablet: una píldora junto al botón de menú que **muestra el idioma actual** ("ES" en español, "EN" en inglés); al tocarla cambia al otro idioma. En el menú abierto siguen los chips Español / English.
  - Cambiar de idioma lleva a la **página equivalente** en el otro idioma (no al inicio) y la elección se recuerda.
  - Accesibilidad: el nombre accesible de la píldora dice el idioma actual y la acción (p. ej. "Idioma: Español. Cambiar a English"); `lang`/`hreflang` correctos en los enlaces.
- Tipografía: **Sora + JetBrains Mono**.
- Color: **violeta por defecto**, **lima como segunda paleta** (además Coral, Cian, Ámbar y tono personalizado).
- **Barra de tema:** vertical en el lateral derecho, centrada — toggle claro/oscuro, 5 paletas, tono personalizado (tono, saturación, HEX, escala generada) y selector de líneas de fondo (Campo / Núcleo). En móvil y tablet: botón flotante que abre una hoja.
- **Tono personalizado:** acento-2 = tono +35°, algo más claro y saturado, con brillo limitado (regla exacta en `SYSTEM-DESIGN.md` › Color). Opción A en Figma, página 11.
- Fondo de líneas del banner: **al azar en cada visita** entre Campo y Núcleo; el visitante puede cambiarlo.
- **Loader inicial: opción B · "El núcleo se dibuja".**
- Aprobados: banner (oscuro y claro), guía visual v1, landing (escritorio oscuro/claro, móvil, tablet), páginas internas, marca y recursos.
- 404: "Buscamos hasta debajo de cada línea… y nada." Evitar la palabra "brazos" en mensajes de error; preferir frases divertidas.
- **Contenido real** (proyectos, contacto, redes, dominio, equipo, razón social/NIT) lo define el dueño después; mientras tanto, datos de ejemplo (Tostadora Andina / Ruta / Atlas, hola@polpo.studio, +57 300 000 0000).
- **Tecnologías:** React 19, TypeScript, Vite, pnpm, Tailwind 4, Polpo, react-i18next, React Router 8 (ver CLAUDE.md).

## Banner principal
- Texto: "Hagamos real tu próxima idea." + "~/polpo-studio ● disponible para nuevos proyectos".
- **"idea." del titular (opción A, página 13 de Figma):** en **escritorio** lleva un degradado horizontal de tokens, para que funcione con todas las paletas y el tono personalizado (en Figma estaba con violetas fijos; queda reemplazado). En **tablet y móvil**, acento-texto sólido.
  - Oscuro: `acento-suave` → `acento-2` mezclado 35 % hacia blanco.
  - Claro: `acento-profundo` → mezcla 50/50 de `acento-2` y `acento-profundo`; si ese color no llega a contraste 3:1 sobre `tema/fondo` claro, oscurecerlo (×0,97 por paso) hasta lograrlo.
  - Resultados de referencia (claro, final del degradado): Violeta `#B25AF3` · Lima `#3D9C55` · Coral `#DB6F54` · Cian `#228AD4` · Ámbar `#E45E25`.
  - Implementación: degradado con `background-clip: text` solo sobre la palabra; el color sólido como respaldo.
- **Terminal** donde se escribe la idea (`$ polpo iniciar --idea "…"` + Enter) y **chips de sugerencia** que la autocompletan; Enter abre el formulario de proyecto prellenado.
- **Marquesina de servicios** al pie, en movimiento horizontal (pausa al pasar el cursor).
- Fondos: **Campo** (líneas verticales que se curvan alrededor del cursor) y **Núcleo** (organismo de contornos, sin etiquetas). Transición entre ellos: las líneas rectas se curvan y se cierran (1200 ms).

## Landing (orden)
00 Banner · 01 Servicios · 02 Proyectos · 03 Proceso · 04 Estudio · 05 Contacto · 06 Pie de página.
- Servicios: franja de transición (las líneas del banner se agrupan en 8 hebras) + lista de 8 servicios; al pasar el cursor la fila se abre (acordeón) con descripción, etiquetas, botones y su "brazo" de líneas.
- Proyectos: filtros + 1 destacado + 2; casos de ejemplo.
- Proceso: Descubrir 1–2 sem · Diseñar 2–4 sem · Construir 4–8 sem · Lanzar y evolucionar (continuo); línea que avanza con el scroll; adelanto del espacio de clientes (próximamente).
- Estudio: título "Tu aliado creativo y tecnológico." + subtítulo + 3 principios.
- Contacto: formulario "completa la frase" + contacto directo.

## Páginas internas
- Servicio (detalle), Caso de proyecto (ejemplo), Proyectos (listado), Servicios (listado + combinaciones frecuentes), Estudio, Contacto, Política de tratamiento de datos, Términos de uso.
- Formulario de contacto con estados: Normal, Error, Enviando, Enviado ("¡Idea recibida, …!").
- Aviso de cookies: Aceptar / Solo necesarias / Configurar, abajo a la izquierda.
- Legales: **texto de referencia, debe revisarlo un abogado** (Ley 1581 de 2012).

- **Móvil y tablet de páginas internas (Figma, página 15):** las 6 plantillas en 390 px y 834 px. Patrones:
  - Márgenes 24 px (móvil) / 48 px (tablet); secciones con 64 / 80 px de padding vertical.
  - Móvil: todo en una columna; títulos con los estilos `Polpo/Móvil/*`. Tablet: rejillas de tarjetas a 2 columnas (4 o 2 elementos), 3 tarjetas apiladas; equipo del Estudio en 3 columnas; "Display" baja a H1.
  - Navegación y pie de página: los de la landing móvil / tablet.
  - Hero de servicio: móvil = texto y luego el brazo a ancho completo; tablet = texto + brazo lado a lado.
  - Tarjetas de la página Servicios: el brazo se reduce (55 %) y va arriba a la derecha.
  - Preguntas frecuentes: título arriba y acordeón debajo.
  - Caso: los pies de imagen van debajo de cada visual.
  - Terminal del llamado a la acción: ocupa el ancho disponible; el texto de la idea se recorta (en código puede desplazarse horizontalmente).
  - Política y Términos no tienen versión propia: son texto en una columna con los mismos márgenes.

- **Enlaces legales (opción B, página 16 de Figma):** el pie de página suma una sexta columna **LEGAL** después de REDES, con: Política de datos · Términos · Preferencias de cookies (este último reabre el panel de "Configurar" del aviso de cookies). En móvil y tablet, LEGAL va como un grupo más de enlaces del pie. Además se enlazan desde el aviso de cookies y desde el formulario de contacto.

- **Aviso de cookies · "Configurar" (opción A, página 17 de Figma):** el aviso crece en el mismo lugar y muestra:
  - Título "Elige qué cookies aceptas" + "Puedes cambiarlo cuando quieras desde "Preferencias de cookies" en el pie de página."
  - Interruptor **Necesarias** (activo, bloqueado, 50 % de opacidad, etiqueta "Siempre activas") — "Hacen que el sitio funcione: idioma, tema y seguridad."
  - Interruptor **Medición** (apagado por defecto) — "Nos ayudan a entender qué páginas se usan. Anónimas."
  - Botones: **Guardar preferencias** (primario) · **Aceptar todas** (secundario).
  - "Preferencias de cookies" (columna Legal del pie) y el botón de la Política de datos reabren el aviso directamente en este estado.
  - Interruptor: 40 × 24 px, radio 12; activo = acento con perilla blanca a la derecha; inactivo = linea-base con perilla texto-suave a la izquierda; `role="switch"` y foco visible.

- **Combinaciones frecuentes (página Servicios; A + C, página 18 de Figma):**
  - Cada servicio de la lista ("→ 01 Estrategia"…) es un enlace a su página. **Por defecto en blanco (`tema/texto`)**, igual que en el diseño; en hover/foco pasa a `acento-2` y se subraya (150 ms). En modo claro usa la versión de texto normal con contraste 4,5:1 (ver `SYSTEM-DESIGN.md` › Acento-2 como color de texto).
  - Debajo de la lista, botón de texto **"Empezar con este paquete →"**, enlace aparte a Contacto con el paquete ya elegido en el formulario (p. ej. `/contacto?paquete=lanzar-marca`).
  - La tarjeta completa **no** es un enlace (evita enlaces anidados).

- **Autorización de datos en el formulario (opción B, página 19 de Figma):** casilla **obligatoria** justo antes de "Enviar idea": "Acepto la política de tratamiento de datos." (enlace subrayado a la Política). Sin marcar → no envía y muestra en `tema/error`: "↳ Marca la casilla para poder enviar tu idea." Casilla 18 × 18 px, radio 5, marcada = acento con ✓ blanco; área táctil mínima 44 px (toda la línea es clicable); guardar fecha/hora de la aceptación con el envío.

## Marca y recursos
- Logos: Horizontal, Apilado, Palabra, Navegación. Espacio de respeto = altura de la O; mínimo 96 px (logo) / 16 px (isotipo).
- Iconos de app con exportación configurada en Figma: favicon 16/32/48 + favicon.svg, apple-touch-icon 180, PWA 192/512, maskable 512 (zona segura 80 %), variantes clara y sobre acento, avatar de redes 400.
- 30 iconos de interfaz ("icono/…") de 24 px, trazo 1.6 px.
- Imágenes OG 1200×630: inicio, servicio, caso, genérica y variante clara.
- Errores: 404 (escritorio y móvil) y 500 ("Algo se enredó de nuestro lado.").
- **Imágenes OG por página** (sección "09 · Imágenes OG por página" en la página 08 de Figma): 26 variantes de las plantillas, en ES y EN: inicio, genérica (Estudio, Servicios, Proyectos, Contacto y legales), los 8 servicios (cada uno con el brazo de su hero; el 04 conserva el de la plantilla) y los 3 casos (Ruta y Atlas con el visual de su tarjeta en Proyectos). Exportadas a `public/og/og-<página>-<idioma>.jpg`; si cambia un texto, se edita la variante en Figma y se vuelve a exportar.

## SEO
- Dominio: **https://polpo.studio** (`src/seo/site.ts`, una sola constante).
- **Indexación bloqueada** mientras el contenido sea de ejemplo: `SITE.indexable = false` pone `noindex, nofollow` en todas las páginas. Para publicar, cambiarlo a `true`. `robots.txt` permite rastrear (los buscadores necesitan leer el `noindex`) y apunta al sitemap.
- Cada página: título, descripción, canónica, alternativas `es` / `en` / `x-default` (→ `/`), Open Graph y tarjeta de Twitter con su imagen OG.
- Datos estructurados (JSON-LD) en todas las páginas: el estudio como `ProfessionalService` (correo, teléfono y ciudad salen de los textos del sitio), `WebSite`, migas de pan, `Service` en cada servicio y `CreativeWork` en cada caso.
- `sitemap.xml` y `robots.txt` se generan al construir (`react-router.config.ts › buildEnd`).

## Loader inicial · opción B
- En cada carga completa del sitio (recargas incluidas; no al navegar entre páginas). Duración real: 1,2 s de carga + 0,7 s en "listo" + 0,45 s de salida.
- Progreso = 36 contornos del Núcleo que se trazan en orden (el anillo en curso, parcial). Número en el centro; debajo "Preparando las líneas…".
- Degradado cónico acento-profundo → acento → acento-2 que gira (~1 vuelta cada 5,7 s). Opacidad de anillos de 35 % a 100 %.
- Final: ✓ en el centro, el núcleo "respira" (+6 %) y se expande ×3,4 mientras se desvanece.
- Reducir movimiento: solo un fundido del logo.

## Pendiente
- Contenido real (lo define el dueño) y revisión legal.
- Desarrollo: tecnologías, animaciones reales, textos en inglés, alcance del espacio de clientes.
