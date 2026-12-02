# Serie "DÍA X" — plantilla

Para el siguiente video (Día 2, Día 3…) edita **solo** `assets/dia.js`:

```js
window.GEX_DIA = { n: 2, sig: 3, tema: "Tema del día 3" };
```

- `n`: número del sello de la esquina (todas las escenas lo leen).
- `sig` y `tema`: tarjeta "DÍA X → tema" del cierre (escena 09); el sello gira de `n` a `sig`.

Reutilizables:
- Sello: `GEX.sello(scene, tl, duración)` (assets/sis.js) + estilo `.sello` (assets/sis.css).
- Tarjeta: clase `.dcard` (assets/sis.css), ver `escenas/09-cierre.html`.
- Overlay "X = tu Y" con transición de círculo: `tools/mk_intro.sh`.
