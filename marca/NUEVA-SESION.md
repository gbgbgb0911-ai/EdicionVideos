# Mensaje para abrir una sesión nueva de edición (copiar y pegar)

Vas a editar videos de mi marca GEX en este repositorio. Antes de empezar:
1. Lee `CLAUDE.md` (raíz) y `marca/GEX-MARCA.md`: colores, tipografía, animación, sonido y formatos son obligatorios.
2. Para un video nuevo, copia `videos/_plantilla-gex/` a `videos/<nombre-del-proyecto>/` y trabaja ahí. Usa sus escenas `escenas/ejemplo-*.html` como referencia de estilo (completa, sobre cámara, dividida, subtítulos, cierre con logo).
3. Usa solo los tokens de `marca/gex-tokens.css`; no inventes colores nuevos.
4. Revisa cada escena con `tools/qa.sh` y mira el contact sheet antes de renderizar.
5. Renderiza con `tools-shared/render-proyecto.sh` y arma la previa con `tools-shared/previa.sh`.
6. Entrega MP4 4K 60 fps con fondo negro y un resumen corto de los textos o datos de ejemplo que agregaste.

Mis archivos de video/audio están en: <ruta en mi laptop>
