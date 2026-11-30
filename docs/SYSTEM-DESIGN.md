# Sistema de diseño — Polpo Studio

Fuente: Figma, página "03 · Guía visual" (variables y estilos locales del archivo). Este documento los resume para implementarlos como variables CSS / tokens.

## 1. Color

Dos ejes independientes: **modo** (Oscuro / Claro) y **paleta** (Violeta, Lima, Coral, Cian, Ámbar, o tono personalizado).

### Tema (neutros) — colección "Polpo · Tema"

| Token | Oscuro | Claro | Uso |
|---|---|---|---|
| `tema/fondo` | `#07070A` | `#F6F4FB` | Fondo de página |
| `tema/superficie` | `#111113` | `#FFFFFF` | Tarjetas, paneles, terminal |
| `tema/superficie-2` | `#1A1A1F` | `#EFECF6` | Superficies secundarias |
| `tema/texto` | `#FFFFFF` | `#16131D` | Texto principal |
| `tema/texto-suave` | `#9A9AA3` | `#5F5A68` | Texto secundario |
| `tema/borde` | `#FFFFFF` 12 % | `#16131D` 12 % | Bordes y divisores |
| `tema/linea-base` | `#25232E` | `#DCD8E8` | Líneas de ilustración en reposo, rieles |
| `tema/error` | `#F87171` | `#DC2626` | Errores de formulario |
| `tema/acento-texto` | → `paleta/acento-suave` | → `paleta/acento-profundo` | Texto y etiquetas de acento |
| `tema/acento-ui` | → `paleta/acento` | → `paleta/acento-profundo` | Botón primario, chips activos, rellenos de acento |

`acento-texto` y `acento-ui` son **alias por modo**: úsalos en la interfaz para que el contraste se mantenga en claro.

### Paletas — colección "Polpo · Paleta"

| Paleta | acento | acento-2 | acento-suave | acento-profundo | sobre-acento |
|---|---|---|---|---|---|
| **Violeta** (por defecto) | `#8B5CF6` | `#E879F9` | `#C4B5FD` | `#7C3AED` | `#FFFFFF` |
| **Lima** (segunda) | `#C6F432` | `#2DD4BF` | `#E3FA8F` | `#65A30D` | `#050505` |
| Coral | `#FF5A36` | `#FFB199` | `#FFB8A6` | `#E0431F` | `#FFFFFF` |
| Cian | `#22D3EE` | `#3B82F6` | `#A5F3FC` | `#0891B2` | `#050505` |
| Ámbar | `#F5A524` | `#EF4444` | `#FCD38D` | `#D97706` | `#050505` |

- Las ilustraciones de líneas usan además un tono "profundo" de inicio del degradado: Violeta `#4F46E5`, Lima `#0F766E`, Coral `#9A3412`, Cian `#1E3A8A`, Ámbar `#B45309`.
- **Tono personalizado:** el visitante elige un tono (rueda/slider + saturación/brillo + HEX); de él se derivan los tokens de paleta con estas reglas (HSL, valores en %):

| Token | Regla (a partir del tono elegido `h, s, l`) |
|---|---|
| `acento` | el tono elegido tal cual |
| `acento-2` | **tono +35°** · `s + 8` (máx. 100) · `l + 8` (máx. 85). Si su luminancia relativa (WCAG) pasa de **0,70**, bajar `l` de 1 en 1 hasta quedar ≤ 0,70 (evita amarillos estridentes, p. ej. naranja `#F97316` → `#E1E000` en vez de `#FFFE39`) |
| `acento-suave` | mismo tono y saturación, `l = 82` |
| `acento-profundo` | mismo tono y saturación, `l − 12` |
| profundo de ilustraciones | tono −15°, misma saturación, `l = máx(30, l − 12)` |
| `sobre-acento` | `#050505` si la luminancia relativa de `acento` > 0,45; si no, `#FFFFFF` |

  Ejemplos con la regla de acento-2: `#7C5CFF` → `#E485FF` · `#10B981` → `#0AB0E8` · `#F97316` → `#E1E000`. Comparación de opciones en Figma, página "11 · Decisión · Acento-2" (elegida A · Tono +35°).
  La escala de 6 pasos del popover (p. ej. `#EDE9FF` → `#3B2394` para `#7C5CFF`) es solo de visualización y sigue el componente "Popover · Tono personalizado" de Figma.
- Proporción 60 · 30 · 10: fondo · superficies y texto · acento.

### Acento-2 como color de texto (hover, enlaces, degradados)

`acento-2` está pensado para el modo oscuro. Cuando se usa como **color de texto**, en modo claro se reemplaza por una versión derivada con contraste garantizado:

- **Modo oscuro:** `acento-2` tal cual (para el degradado de "idea." se aclara 35 % hacia blanco).
- **Modo claro:** partir de la mezcla 50/50 de `acento-2` y `acento-profundo` y oscurecer (×0,97 por canal, paso a paso) hasta alcanzar, **contra la superficie donde está el texto** (`tema/superficie` en tarjetas, `tema/fondo` en la página):
  - **4,5:1 para texto normal** — enlaces, hover de enlaces, etiquetas, botones de texto (AA).
  - **3:1 para texto grande** (≥ 24 px, o ≥ 18,66 px SemiBold) — p. ej. el final del degradado de "idea.".
- Vale para todas las paletas y para el tono personalizado (calcular en tiempo de ejecución o al cambiar de paleta).
- Mantener el subrayado en los hover de enlaces aunque el color ya cumpla.

Referencia en modo claro sobre tarjeta blanca (`#FFFFFF`), texto normal 4,5:1:

| Paleta | Texto normal (4,5:1) | Texto grande (3:1, sobre `#F6F4FB`) |
|---|---|---|
| Violeta | `#9E4FD7` | `#B25AF3` |
| Lima | `#348649` | `#3D9C55` |
| Coral | `#B65D46` | `#DB6F54` |
| Cian | `#1E7ABC` | `#228AD4` |
| Ámbar | `#C45020` | `#E45E25` |

Sobre `tema/fondo` claro (`#F6F4FB`), texto normal: Violeta `#944BCA` · Lima `#317E45` · Coral `#AB5742` · Cian `#1C73B1` · Ámbar `#B84C1E`.

## 2. Tipografía

Familias: **Sora** (Regular 400, SemiBold 600; Bold 700 solo en el logotipo) y **JetBrains Mono** (Regular 400, Medium 500). Máximo dos pesos de Sora por pantalla.

### Escritorio (estilos "Polpo/…")

| Estilo | Familia | Tamaño / interlínea | Tracking |
|---|---|---|---|
| Display | Sora SemiBold | 92 / 96 | −4 % |
| H1 | Sora SemiBold | 64 / 70 | −3 % |
| H2 | Sora SemiBold | 44 / 52 | −2 % |
| H3 | Sora SemiBold | 28 / 36 | −1 % |
| Cuerpo L | Sora Regular | 18 / 28 | 0 |
| Cuerpo | Sora Regular | 16 / 26 | 0 |
| Pequeño | Sora Regular | 14 / 22 | 0 |
| Botón | Sora SemiBold | 15 / 20 | 0 |
| Mono Etiqueta | JetBrains Mono | 12 / 16 | +6 % (mayúsculas) |
| Mono Código | JetBrains Mono | 15 / 24 | 0 |

### Móvil (estilos "Polpo/Móvil/…")

| Estilo | Tamaño / interlínea | Tracking |
|---|---|---|
| Display | 44 / 48 | −3 % |
| H1 | 34 / 40 | −2 % |
| H2 | 26 / 32 | −1 % |
| H3 | 20 / 28 | −0,5 % |

Tablet (834 px): titular del banner en H1 de escritorio (64), títulos de sección en H2 (44).

## 3. Espacio y radios

- Escala de espacio (colección "Polpo · Espacio"): **4, 8, 12, 16, 24, 32, 48, 64, 96, 128**.
- Márgenes de página: 96 px escritorio (contenido 1248 px en 1440), 48 px tablet, 24 px móvil.
- Radios: `sm` 6 (etiquetas de código) · `md` 12 (terminal, campos) · `lg` 18 (tarjetas, paneles) · `xl` 24 (bloques grandes) · `full` 999 (botones, chips, barra de tema).

## 4. Breakpoints de referencia

| Diseño | Ancho |
|---|---|
| Móvil | 390 |
| Tablet | 834 |
| Escritorio | 1440 |

## 5. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `duracion/rapida` | 150 ms | Hover, toggles, chips |
| `duracion/base` | 300 ms | Popover, tooltips, menú |
| `duracion/lenta` | 600 ms | Cambio de paleta/modo, entrada de secciones |
| `duracion/escena` | 1200 ms | Transición Campo ↔ Núcleo |

- Curva por defecto (salida): `cubic-bezier(0.22, 1, 0.36, 1)`. Entrada-salida: `cubic-bezier(0.65, 0, 0.35, 1)`.
- Seguimiento del cursor: interpolación 0.12 por cuadro (suave, sin rebote).
- Scroll: el banner queda fijo una pantalla mientras las líneas se transforman en la siguiente sección; bloques entran con opacidad + 24 px hacia arriba, escalonados 60 ms.
- Marquesina: 40 px/s en bucle; se detiene con hover.
- Cambio de paleta/modo: fundido de 600 ms; las líneas se recolorean de adentro hacia afuera.
- `prefers-reduced-motion`: líneas estáticas, sin seguimiento del cursor, marquesina detenida, solo fundidos de opacidad; loader = fundido del logo.

## 6. Componentes (Figma)

| Componente | Variantes / propiedades | Notas |
|---|---|---|
| **Nav** | Modo = Oscuro / Claro | Logo [P]OLPO studio · enlaces · ES/EN · "Iniciar proyecto" |
| **Logo · Navegación** | Modo = Oscuro / Claro | P isotipo a 1.2× las mayúsculas + "OLPO" + "studio" |
| **Barra de tema** | Modo = Oscuro / Claro | Toggle modo · 5 paletas · tono personalizado · Líneas (Campo/Núcleo). Tooltips en hover. Tecla rápida T para el modo |
| **Popover · Tono personalizado** | — | Saturación/brillo, slider de tono, HEX, Aplicar, escala generada |
| **Botón** | Tipo = Primario / Secundario / Texto; props Texto, Flecha | Píldora; hover → acento-2 (150 ms) |
| **Chip** | Estado = Normal / Activo; prop Texto | Activo: relleno acento 14 % + borde 70 % |
| **Terminal · idea** | prop Idea | `$ polpo iniciar --idea "…"` + cursor + botón Enter |
| **Isotipo** | Opción = Núcleo / Brazos / P de líneas | Se usa **P de líneas** |
| Logo · Horizontal / Apilado / Palabra | — | |
| icono/… | 30 iconos | 24 px, trazo 1.6 px, extremos redondeados |
| Aviso de cookies | — | 420 px, abajo a la izquierda |

Estados generales: hover acento → acento-2 en 150 ms; foco = anillo 2 px en `acento-texto` (acento-suave en oscuro, acento-profundo en claro) con 2 px de separación; deshabilitado = 40 % de opacidad; objetivo táctil mínimo 44 × 44 px.

## 7. Marca

- Logotipo: POLPO en Sora Bold, tracking +2 %; "studio" en JetBrains Mono, minúsculas, alineado a la base.
- Isotipo: P de líneas (tres contornos). Toma el color de acento de la paleta activa.
- Espacio de respeto: altura de la O. Mínimos: logo 96 px de ancho, isotipo 16 px.
- Nunca deformar, rotar, sombrear ni poner sobre líneas densas.
- Tono de voz: cercano, claro, curioso, preciso, humano. Evitar jerga innecesaria, promesas vacías y tono corporativo rígido.
