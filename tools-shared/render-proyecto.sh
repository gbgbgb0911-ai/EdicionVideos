#!/usr/bin/env bash
# Renderiza todas las escenas de un proyecto a MP4 4K 60fps (fondo negro).
# Uso: tools-shared/render-proyecto.sh videos/<proyecto> <prefijo> "<patrón sobre-cámara>"
#   ej: tools-shared/render-proyecto.sh videos/gex-dia2 dia2 "01-*|02-*|04-*|07-*|08-*"
# Escenas con data-width="2160" -> DIVIDIDA; las del patrón -> SOBRE-CAMARA; resto -> COMPLETA.
# Salida: <proyecto>/renders/<prefijo>-<escena>-<SUFIJO>.mp4 (omite las que ya existen).
set -u
P="$1"; PRE="$2"; OVER="${3:-}"
cd "$P" && mkdir -p renders
for f in escenas/[0-9]*.html; do
  n=$(basename "${f%.html}")
  if grep -q 'data-width="2160"' "$f"; then suf=DIVIDIDA; res="";
  elif [ -n "$OVER" ] && eval "case \"$n\" in $OVER) true;; *) false;; esac"; then suf=SOBRE-CAMARA; res="--resolution portrait-4k";
  else suf=COMPLETA; res="--resolution portrait-4k"; fi
  out="renders/$PRE-$n-$suf.mp4"; [ -s "$out" ] && continue
  echo "== $n -> $suf"
  for i in 1 2 3; do npx hyperframes render . -c "$f" $res --fps 60 --crf 10 -o "$out" > "renders/.log-$n.txt" 2>&1 && break; sleep 5; done
  [ -s "$out" ] && echo ok || echo "FAIL (ver renders/.log-$n.txt)"
done
