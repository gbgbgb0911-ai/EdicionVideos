# GEX — Guía de marca para motion graphics

Fuente única de verdad del estilo GEX. Cualquier sesión de edición debe seguir esto.
Tokens: `marca/gex-tokens.css` (CSS) y `marca/gex-tokens.json` (otras herramientas). Carta visual: `marca/carta-de-marca.png`.

## 1. Colores

| Token | Hex | Uso |
|---|---|---|
| **teal-hi** | `#1fc4b8` | Acento **sobre negro**: líneas, palabra destacada, anillos, sello "DÍA X", estelas |
| **teal** | `#0b958b` | **Relleno sólido** con texto blanco encima (píldoras, botones, cabeceras); texto/íconos sobre blanco |
| teal-oficial | `#039991` | Teal oscuro oficial. Solo sobre fondos claros, **nunca** sobre negro (se pierde al quitar el negro) |
| **orange-hi** | `#fe6820` | Acento **sobre negro**: diagonales "/", chispas, punto del sello, flechas |
| **orange** | `#ea5a14` | Relleno sólido con texto blanco (tags, píldoras de alerta, segunda opción) |
| green | `#179a4a` | Check, confirmación, WhatsApp |
| amber | `#b86e00` | Aviso suave ("sin registrar") |
| grey | `#6f807f` | Estado apagado / caído / deshabilitado |
| white | `#ffffff` | Texto sobre negro y tarjetas UI |
| soft | `#eef4f3` | Bloques dentro de tarjetas blancas |
| line | `#dfe7e6` | Separadores, barras de wireframe |
| ink | `#12403c` | Texto largo sobre blanco |
| black | `#000000` | Fondo del render (el usuario lo quita en CapCut) |

Reglas:
- Fondo siempre `#000000`. Texto principal blanco; **una** palabra clave en teal-hi (o naranja si es alerta/contraste).
- Proporción aproximada: 70% blanco/negro · 20% teal · 10% naranja. El naranja es acento, no protagonista.
- Sobre negro usar las versiones **-hi**; para rellenos con texto blanco usar `teal` / `orange` (contraste ≥ 3:1).
- Nada de degradados fuertes, sombras (`drop-shadow`), rellenos oscuros ni semitransparentes: se rompen al quitar el negro.
- Trazos ≥ 5 px. Íconos de línea (set propio en `assets/sis.js`, `data-ic="..."`), sin 3D.

## 2. Tipografía
- **Outfit** (archivos en `marca/fonts/`): 800 títulos · 700 UI/etiquetas · 500 texto.
- Títulos 60–90 px (base 1080×1920), máx. ~6 palabras por pantalla, 1–2 líneas.
- Etiquetas tipo tag: MAYÚSCULAS, 800, `letter-spacing: 0.12em`.
- Para CapCut: instalar Outfit desde Google Fonts (fonts.google.com/specimen/Outfit).

## 3. Logo
- `marca/logo/gex-full.png` (completo). Variantes: `gex-g`, `gex-e`, `gex-x-*`.
- Sobre negro va dentro de una caja blanca redondeada (radio 18–30 px). Presencia discreta al cierre.

## 4. Componentes recurrentes (ya hechos en `videos/_plantilla-gex/assets`)
- Tarjeta UI blanca (`.win`, `.wb`, `.phone`), píldoras (`.pill`, `.chip`), tag (`.tag`), sello de serie (`GEX.sello`), tarjeta "DÍA X" (`.dcard`), personas (`.per`), pasos (`.it`), subtítulos en píldora (`GEX.captions`).
- Acentos en movimiento: diagonales naranjas `.sl`, chispas teal `.sp`, anillos que pulsan.
- Transición cámara→motion: círculo teal que crece / se cierra (`tools/mk_intro.sh`).

## 5. Animación
- Nada quieto: en el "hold" siempre hay flotación, pulsos, giros lentos o partículas.
- Texto por palabra o letra (stagger). Entradas 0.3–0.5 s con ease-out y rebote mínimo (`back.out`).
- Golpe de escala en palabras clave. Salidas en piezas que se dispersan (`GEX.scatter`), no solo fade.
- Línea de tiempo GSAP determinista y "seek-safe" (cambios de texto con proxy + `immediateRender:false`).

## 6. Sonido
- Kit `assets-shared/sfx-premium/` (copiado en `assets/sfx/`): whoosh, whoosh-out, pop, click, tick, ding, success, impact, shimmer.
- 3–6 sonidos por escena, volumen 0.2–0.5, nunca más de 2 a la vez.

## 7. Formatos de entrega
| Tipo | Lienzo | Render | Sufijo |
|---|---|---|---|
| Pantalla completa | 1080×1920 | `--resolution portrait-4k --fps 60 --crf 10` | `-COMPLETA` |
| Sobre cámara (overlay) | 1080×1920, contenido en tercio inferior/superior | igual | `-SOBRE-CAMARA` |
| Pantalla dividida (mitad superior) | 2160×1920 con `split.css` | `--fps 60 --crf 10` | `-DIVIDIDA` |
- Siempre MP4 H.264 con fondo negro. Nunca MOV/WebM con alfa (CapCut no los acepta).
- Zona segura TikTok: nada importante en 220 px superiores, 420 px inferiores ni 140 px del borde derecho.

## 8. Contenido
- Respetar el diálogo exacto del guion. No inventar precios, resultados ni funciones como datos reales; si se usa un dato de ejemplo, avisarlo.
- Interfaces conceptuales no se presentan como software real de GEX.
