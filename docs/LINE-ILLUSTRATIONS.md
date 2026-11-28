# Ilustraciones de líneas — cómo se generan

Todas las ilustraciones del diseño se generaron con estas fórmulas (en Figma se importaron como SVG). En el sitio deben generarse en código (SVG o canvas) para poder animarlas y recolorearlas con la paleta activa. Los valores son los usados en el diseño de escritorio (1440 × 900); escálalos proporcionalmente.

## Suavizado común

Las curvas se trazan pasando una spline Catmull-Rom por los puntos, convertida a Bézier cúbicas:

```
para cada segmento p1 → p2 (con vecinos p0 y p3):
  c1 = p1 + (p2 − p0) / 6
  c2 = p2 − (p3 − p1) / 6
  C c1 c2 p2
```

En curvas cerradas los vecinos se toman de forma circular.

## Color de las líneas

- Reposo: `tema/linea-base`. Activa: degradado `profundo → acento → acento-2` de la paleta.
- Grosor: 0,6 – 1,3 px (más grueso solo donde la línea está "activa").
- Siempre un fundido del color de fondo detrás del texto (izquierda en el banner) para que las líneas no compitan con titulares ni botones.

## 1. Campo (fondo del banner)

Líneas verticales cada **10 px** que se apartan alrededor de un punto (la "lente" = el cursor).

```
lente (lx, ly) — en reposo ≈ (1010, 400); sigue al cursor con interpolación 0.12
σ = 165, empuje máximo = 120
para x de −10 a W+10, paso 10:
  para y de −20 a H+20, paso 30:
    d  = distancia((x,y), lente)
    f  = exp(−d² / (2σ²))
    punto = (x + dx/d · 120·f,  y + dy/d · 120·f · 0.35)
  cercanía = máx f de la línea
  t = min(1, cercanía · 1.5)
  color = t < 0.6 ? mezcla(linea-base, acento, t/0.6) : mezcla(acento, acento-2, (t−0.6)/0.4)
  grosor = 0.6 + cercanía · 0.7
```

Adornos: círculo de radio 46 en la lente, punto central de radio 3 y etiqueta mono con coordenadas (`x 1010 · y 400`). En táctil, la lente deriva sola lentamente.

## 2. Núcleo (fondo alternativo, Estudio, OG genérica, loader)

36 contornos cerrados, de afuera hacia adentro.

```
L = 36, R = 330 (≈ 0.92 en el banner, centro ≈ (1000, 420))
para k de 0 a L−1:
  s  = 1 − k / (L + 6)
  ph = k · 0.09            (+ tiempo para que "respire")
  centro_k = (cx + 18·sin(k·0.25), cy + 12·cos(k·0.2))
  para i de 0 a 95:  θ = i/96 · 2π
    r = R · s · (1 + 0.15·sin(3θ + 3ph) + 0.09·sin(5θ − 2ph + 1) + 0.06·sin(2θ + 4ph + 2))
    punto = centro_k + (r·cosθ, r·sinθ · 0.86)
  color = mezcla(profundo→acento-2, k/(L−1))   # en Violeta: #4F46E5 → #EC4899
grosor 0.9; opacidad del grupo 0.75–0.8 (oscuro) / 0.7 (claro)
```

Interacción: se deforma hacia el cursor; al hacer scroll se abre en capas (corte topográfico).

## 3. Cinta (ribbon)

Haz de N líneas interpoladas entre dos curvas A y B que se cruzan (eso crea los "giros").

```
para i de 0 a N−1:  t = i/(N−1)
  puntos = A[k] + (B[k] − A[k]) · t   (para cada punto k)
  color  = mezcla(colorA, colorB, t)
```

Se usa en: brazo de cada servicio (fila abierta, página de servicio), miniaturas de proyectos, imágenes OG, estados del formulario.

## 4. Hebras (transición banner → Servicios)

Las líneas del Campo convergen en 8 puntos (uno por servicio), separados 160 px, a lo largo de 170 px de alto, con interpolación suave `e = t²(3 − 2t)`.

## 5. Loader inicial — opción B "El núcleo se dibuja"

Ver prototipo: https://claude.ai/artifact/Sa5rqiz3MYnLhCT3kqpdHw

```
duración carga = 1200 ms; progreso p = easeInOutCubic(t)
anillos visibles n = p · 36; el anillo en curso se dibuja parcialmente (fracción del perímetro)
degradado cónico (profundo, acento, acento-2, profundo) centrado, ángulo = tiempo / 900 rad
opacidad del anillo k = 0.35 + 0.65 · k/36
ph incluye tiempo/1400 para que respire mientras carga
número en el centro (JetBrains Mono); debajo "Preparando las líneas…"
al 100 %: "✓", respiración +6 % (seno durante 500 ms), pausa 700 ms,
salida 450 ms: escala ×(1 + 2.4·e) y opacidad 1 − e
```

En cada carga completa del sitio; reducir movimiento → fundido del logo.

## 6. 404 y 500

- **404:** campo de líneas verticales oscuras; una línea (acento) se escapa del campo, da vueltas y se pierde hacia la derecha con un punto acento-2 al final. "404" grande en contorno (acento 75 %).
- **500:** 16 copias de una curva enredada (`x = cx + 260·(0.75 sin(3t+ph) + 0.25 sin 7t)`, `y = cy + 200·(0.7 cos(2t+ph) + 0.3 sin(5t−ph))`) con degradado y una línea punteada que sale del nudo.
