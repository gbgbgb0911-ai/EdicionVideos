/* Extras "4 sistemas": íconos de línea, cursor con toque, tipeo, contadores. Requiere gex-fx.js antes. */
(function () {
  const G = window.GEX;
  const I = {
    sign: '<path d="M24 44V22 M18 44h12 M8 6h26l7 7-7 7H8Z M14 13h14"/>',
    land: '<path d="M3 36l11-18h31L34 36Z M8 28h32 M11 23h31 M22 18l-7 18 M31 18l-6 18 M40 18l-6 18"/>',
    server: '<rect x="8" y="5" width="32" height="11" rx="3"/><rect x="8" y="19" width="32" height="11" rx="3"/><rect x="8" y="33" width="32" height="11" rx="3"/><path d="M14 10.5h0.5 M14 24.5h0.5 M14 38.5h0.5 M26 10.5h8 M26 24.5h8 M26 38.5h8"/>',
    page: '<rect x="11" y="4" width="26" height="40" rx="4"/><path d="M16 11h16 M16 17h16 M16 23h10 M16 33h16"/>',
    browser: '<rect x="4" y="8" width="40" height="32" rx="4"/><path d="M4 16h40"/><circle cx="9" cy="12" r="0.5"/><circle cx="14" cy="12" r="0.5"/><path d="M10 23h12 M10 29h28 M10 34h20"/>',
    panel: '<rect x="4" y="6" width="40" height="36" rx="4"/><path d="M16 6v36 M22 16h16 M22 24h16 M22 32h10 M8 14h4 M8 20h4 M8 26h4"/>',
    tag: '<path d="M6 8h16l20 20-14 14L8 22Z"/><circle cx="15" cy="16" r="3"/><path d="M20 30l10-10"/>',
    cap: '<path d="M4 18l20-9 20 9-20 9Z M12 22v10c0 3 6 6 12 6s12-3 12-6V22 M42 19v12"/>',
    plate: '<circle cx="24" cy="26" r="15"/><circle cx="24" cy="26" r="8"/><path d="M5 6v8a3 3 0 0 0 6 0V6 M8 6v36 M43 6c-4 3-4 12 0 14v22"/>',
    gallery: '<rect x="4" y="8" width="40" height="32" rx="4"/><circle cx="16" cy="18" r="4"/><path d="M6 36l12-11 8 8 6-6 10 10"/>',
    sheet: '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 16h36 M6 26h36 M18 6v36 M30 6v36"/>',
    eyeoff: '<path d="M3 24c5-9 12-14 21-14s16 5 21 14c-5 9-12 14-21 14S8 33 3 24Z"/><circle cx="24" cy="24" r="6"/><path d="M8 8l32 32"/>',
    finger: '<path d="M18 26V8a4 4 0 0 1 8 0v14 M26 20a4 4 0 0 1 8 0v4 M34 23a4 4 0 0 1 7 2v7c0 7-5 12-12 12h-3c-5 0-8-3-11-7l-6-8a4 4 0 0 1 6-5l3 4"/>',
    user: '<circle cx="24" cy="16" r="8"/><path d="M8 42c2-9 9-13 16-13s14 4 16 13"/>',
    users: '<circle cx="18" cy="16" r="7"/><circle cx="34" cy="19" r="5.5"/><path d="M4 40c1.5-8 7-11 14-11s12.5 3 14 11 M33 29c6 0 10 3 11 9"/>',
    chat: '<path d="M7 9h34v23H22l-9 8v-8H7Z"/><path d="M15 18h18 M15 24h11"/>',
    mail: '<rect x="6" y="11" width="36" height="26" rx="4"/><path d="M8 14l16 12 16-12"/>',
    phone: '<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 37h6"/>',
    doc: '<path d="M12 5h17l9 9v29H12Z M29 5v9h9 M18 24h14 M18 31h14"/>',
    clock: '<circle cx="24" cy="24" r="17"/><path d="M24 14v10l7 5"/>',
    box: '<path d="M6 15l18-9 18 9v19l-18 9-18-9Z M6 15l18 9 18-9 M24 24v19"/>',
    truck: '<path d="M4 12h24v20H4Z M28 19h9l7 7v6H28Z"/><circle cx="13" cy="36" r="4"/><circle cx="35" cy="36" r="4"/>',
    card: '<rect x="5" y="11" width="38" height="26" rx="4"/><path d="M5 19h38 M11 29h10"/>',
    receipt: '<path d="M11 5h26v38l-4.5-3-4.5 3-4.5-3-4.5 3-4.5-3-4.5 3Z M17 15h14 M17 22h14 M17 29h8"/>',
    chart: '<path d="M6 42h36 M12 34V25 M22 34V15 M32 34V21"/>',
    store: '<path d="M6 18l4-11h28l4 11Z M9 18v24h30V18 M19 42V30h10v12"/>',
    cart: '<path d="M4 8h6l5 22h22l4-15H12"/><circle cx="18" cy="38" r="3"/><circle cx="34" cy="38" r="3"/>',
    cash: '<rect x="4" y="12" width="40" height="24" rx="4"/><circle cx="24" cy="24" r="6"/>',
    calendar: '<rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 18h36 M15 5v8 M33 5v8"/>',
    sun: '<circle cx="24" cy="24" r="8"/><path d="M24 4v6 M24 38v6 M4 24h6 M38 24h6 M10 10l4 4 M34 34l4 4 M10 38l4-4 M34 14l4-4"/>',
    laser: '<rect x="14" y="5" width="20" height="13" rx="3"/><path d="M24 18v15 M14 42h20 M24 33l-6 5 M24 33l6 5"/>',
    board: '<rect x="5" y="7" width="38" height="26" rx="3"/><path d="M12 15h14 M12 22h20 M16 33l-4 9 M32 33l4 9"/>',
    hammer: '<path d="M20 7h14l5 6-7 3-3-3h-9Z M28 15 13 39a3 3 0 0 0 5 3l15-24"/>',
    stairs: '<path d="M6 40h9v-9h9v-9h9v-9h9"/>',
    key: '<circle cx="15" cy="24" r="8"/><path d="M23 24h19 M36 24v7 M42 24v5"/>',
    edit: '<path d="M30 9l9 9-21 21H9v-9Z M26 13l9 9"/>',
    sync: '<path d="M38 18a15 15 0 0 0-27-3 M10 30a15 15 0 0 0 27 3 M38 8v10H28 M10 40V30h10"/>',
    layers: '<path d="M24 6l18 9-18 9-18-9Z M6 24l18 9 18-9 M6 33l18 9 18-9"/>',
    video: '<rect x="5" y="13" width="26" height="22" rx="4"/><path d="M31 21l11-6v18l-11-6Z"/>',
    send: '<path d="M43 5 5 21l14 6 4 15 6-10 10 7Z M19 27l24-22"/>',
    plug: '<path d="M17 5v10 M31 5v10 M11 15h26v8a13 13 0 0 1-26 0Z M24 36v8"/>',
    book: '<path d="M24 12c-5-4-12-4-18-2v28c6-2 13-2 18 2 5-4 12-4 18-2V10c-6-2-13-2-18 2Z M24 12v28"/>',
    share: '<circle cx="36" cy="11" r="6"/><circle cx="12" cy="24" r="6"/><circle cx="36" cy="37" r="6"/><path d="M17 21l14-7 M17 27l14 7"/>',
    flag: '<path d="M10 44V6 M10 8h26l-6 9 6 9H10"/>',
    eye: '<path d="M3 24c5-9 12-14 21-14s16 5 21 14c-5 9-12 14-21 14S8 33 3 24Z"/><circle cx="24" cy="24" r="6"/>',
    wand: '<path d="M8 40 30 18 M27 15l6 6 M24 6l2 6 M36 10l6-2 M36 22l8 2 M30 4l1 4"/>',
    tool: '<path d="M30 6a10 10 0 0 0-9 14L6 35a4 4 0 0 0 6 6l15-15a10 10 0 0 0 14-9l-6 6-6-2-2-6Z"/>',
    magnet: '<path d="M10 8v16a14 14 0 0 0 28 0V8h-9v16a5 5 0 0 1-10 0V8Z M10 15h9 M29 15h9"/>',
    coin: '<circle cx="24" cy="24" r="17"/><path d="M29 17c-2-2-9-2-10 2s10 4 10 8-8 4-10 2 M24 12v4 M24 32v4"/>',
    bot: '<rect x="9" y="14" width="30" height="24" rx="7"/><path d="M24 8v6 M18 25v0 M30 25v0 M19 32h10 M5 23v7 M43 23v7"/><circle cx="24" cy="6" r="2"/>',
    link: '<path d="M20 28l8-8 M17 22l-5 5a6 6 0 0 0 9 9l5-5 M31 26l5-5a6 6 0 0 0-9-9l-5 5"/>',
    heart: '<path d="M24 40C10 30 6 23 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 6-4 13-18 23Z"/>',
    pause: '<path d="M17 12v24 M31 12v24"/>',
    check: '<path d="M10 25l9 9 19-20"/>',
    x: '<path d="M13 13l22 22 M35 13 13 35"/>',
    bell: '<path d="M12 34V22a12 12 0 0 1 24 0v12l4 4H8Z M20 42h8"/>',
    folder: '<path d="M5 12h14l4 5h20v23H5Z"/>',
    fork: '<path d="M13 5v13a4 4 0 0 0 8 0V5 M17 5v38 M33 5c-5 3-5 16 0 18v20"/>',
    basket: '<path d="M6 18h36l-4 22H10Z M16 18l6-12 M32 18l-6-12 M18 26v8 M24 26v8 M30 26v8"/>',
    shirt: '<path d="M16 6l-10 6 4 9 5-3v24h18V18l5 3 4-9-10-6c-1 4-4 6-8 6s-7-2-8-6Z"/>',
    sliders: '<path d="M8 14h32 M8 24h32 M8 34h32"/><circle cx="16" cy="14" r="4"/><circle cx="32" cy="24" r="4"/><circle cx="20" cy="34" r="4"/>',
    search: '<circle cx="21" cy="21" r="12"/><path d="M30 30l12 12"/>',
    bulb: '<path d="M17 30c0-4-6-6-6-14a13 13 0 0 1 26 0c0 8-6 10-6 14Z M18 36h12 M20 42h8"/>',
    code: '<path d="M16 14L6 24l10 10 M32 14l10 10-10 10 M27 9l-6 30"/>',
    shield: '<path d="M24 5l16 6v12c0 10-7 17-16 20-9-3-16-10-16-20V11Z M17 24l5 5 9-10"/>',
    grid: '<rect x="6" y="6" width="15" height="15" rx="3"/><rect x="27" y="6" width="15" height="15" rx="3"/><rect x="6" y="27" width="15" height="15" rx="3"/><rect x="27" y="27" width="15" height="15" rx="3"/>',
    wa: '<path d="M8 40l3-9a16 16 0 1 1 6 6Z"/><path d="M18 17c0 7 6 13 13 13l2-4-4-2-2 2c-2-1-4-3-5-5l2-2-2-4Z"/>',
    building: '<path d="M8 42V8h20v34 M28 18h12v24 M4 42h40 M14 15h8 M14 23h8 M14 31h8"/>',
    plus: '<path d="M24 10v28 M10 24h28"/>',
    alert: '<path d="M24 6l20 36H4Z M24 19v10 M24 35v1"/>',
    gear: '<circle cx="24" cy="24" r="7"/><path d="M24 4v6 M24 38v6 M4 24h6 M38 24h6 M10 10l4 4 M34 34l4 4 M10 38l4-4 M34 14l4-4"/>',
    bolt: '<path d="M27 4 10 27h12l-3 17 19-25H26Z"/>',
    lock: '<rect x="10" y="21" width="28" height="21" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/>',
    unlock: '<rect x="10" y="21" width="28" height="21" rx="4"/><path d="M16 21v-6a8 8 0 0 1 15-4"/>',
    scissors: '<circle cx="12" cy="36" r="6"/><circle cx="36" cy="36" r="6"/><path d="M16 32 38 6 M32 32 10 6"/>',
    moto: '<circle cx="11" cy="34" r="7"/><circle cx="37" cy="34" r="7"/><path d="M11 34h13l6-12h7l4 12 M20 22h10 M30 22l-4-8h-6"/>',
    pin: '<path d="M24 44s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24Z"/><circle cx="24" cy="20" r="5"/>',
    headset: '<path d="M8 28v-4a16 16 0 0 1 32 0v4"/><rect x="6" y="26" width="8" height="12" rx="3"/><rect x="34" y="26" width="8" height="12" rx="3"/><path d="M40 38c0 4-4 6-10 6h-4"/>',
    bag: '<path d="M10 16h28l-3 26H13Z M17 16a7 7 0 0 1 14 0"/>',
    fwd: '<path d="M26 10l14 12-14 12v-7c-10 0-16 3-20 10 1-10 6-18 20-19Z"/>',
    money: '<rect x="4" y="12" width="40" height="24" rx="4"/><path d="M24 17v14 M28 20c-1-2-7-2-7 1s7 2 7 5-6 3-7 1"/>',
  };
  // Sello "DÍA X" de la serie (número editable en assets/dia.js).
  G.sello = function (parent, tl, dur) {
    const n = (window.GEX_DIA && window.GEX_DIA.n) || 1;
    const el = document.createElement("div"); el.className = "sello"; el.id = "sello";
    el.innerHTML = '<i></i><span>DÍA <b class="sn">' + n + "</b></span>";
    parent.appendChild(el);
    if (tl) tl.to(el.querySelector("i"), { scale: 0.5, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((dur || 4) / 0.45) - 1) }, 0);
    return el;
  };
  // Reemplaza cada [data-ic] por su SVG (data-col = color del trazo, data-sw = grosor).
  G.icons = function (root) {
    (root || document).querySelectorAll("[data-ic]").forEach((el) => {
      const c = el.getAttribute("data-col") || "#0b958b";
      const sw = el.getAttribute("data-sw") || "4.5";
      el.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' + I[el.getAttribute("data-ic")] + "</svg>";
    });
  };

  G.cursorSvg = '<svg viewBox="0 0 46 46"><path d="M8 4l30 20-13 3-6 13Z" fill="#ffffff" stroke="#ea5a14" stroke-width="4" stroke-linejoin="round"/></svg>';

  // Crea cursor + onda dentro de `parent` (coordenadas relativas a parent).
  G.cursor = function (parent) {
    const r = document.createElement("div"); r.className = "ripple";
    const c = document.createElement("div"); c.className = "cursor"; c.innerHTML = G.cursorSvg;
    parent.appendChild(r); parent.appendChild(c);
    return { c, r };
  };
  // Mueve el cursor a (x,y) y toca.
  G.tap = function (tl, cur, x, y, t, move) {
    move = move == null ? 0.4 : move;
    tl.to(cur.c, { x: x, y: y, duration: move, ease: "power2.inOut" }, t);
    tl.to(cur.c, { keyframes: [{ scale: 0.8, duration: 0.08 }, { scale: 1, duration: 0.16 }], transformOrigin: "10% 10%", ease: "sine.out" }, t + move);
    tl.fromTo(cur.r, { x: x + 8, y: y + 6, scale: 0.2, autoAlpha: 1 }, { x: x + 8, y: y + 6, scale: 1.6, autoAlpha: 0, duration: 0.45, ease: "circ.out", immediateRender: false }, t + move);
  };

  // Escribe texto letra a letra (seek-safe).
  G.type = function (tl, el, text, t, dur) {
    const p = { n: 0 };
    el.textContent = "";
    tl.fromTo(p, { n: 0 }, { n: text.length, duration: dur, ease: "none", onUpdate: () => { el.textContent = text.slice(0, Math.round(p.n)); } }, t);
  };

  // Contador con prefijo/sufijo y separador de miles determinista.
  G.fmt = function (v, dec) {
    const s = v.toFixed(dec || 0).split(".");
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return s.join(".");
  };
  G.count = function (tl, el, from, to, t, dur, pre, suf, dec) {
    const p = { v: from };
    el.textContent = (pre || "") + G.fmt(from, dec) + (suf || "");
    tl.fromTo(p, { v: from }, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { el.textContent = (pre || "") + G.fmt(p.v, dec) + (suf || ""); } }, t);
  };
})();

/* Extras Taba Wash: zapatilla, burbujas, barrido de transición. */
(function () {
  const G = window.GEX;
  // Zapatilla de perfil (relleno de color + suela blanca).
  G.shoe = function (fill, stripe) {
    stripe = stripe || "#ffffff";
    return '<svg viewBox="0 0 140 70"><path d="M8 52C8 42 12 32 22 30L50 25C58 14 70 8 84 8L93 10C97 22 107 30 122 36C132 40 135 46 135 52V56H8Z" fill="' + fill + '"/>' +
      '<rect x="5" y="54" width="132" height="12" rx="6" fill="#ffffff" stroke="#cfdcdb" stroke-width="3"/>' +
      '<path d="M58 22l9 8M66 17l9 8M74 13l9 8" stroke="' + stripe + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M36 46C66 48 94 42 118 35" fill="none" stroke="' + stripe + '" stroke-width="5" stroke-linecap="round"/></svg>';
  };
  G.shoes = function (root) {
    (root || document).querySelectorAll("[data-shoe]").forEach((el) => {
      el.innerHTML = G.shoe(el.getAttribute("data-shoe"), el.getAttribute("data-stripe"));
    });
  };
  // Barrido de marca (3 franjas diagonales) que cruza la pantalla en t.
  G.wipe = function (tl, parent, t, w, h) {
    w = w || 1080; h = h || 1920;
    const cols = ["#1fc4b8", "#fe6820", "#ffffff"];
    cols.forEach((c, i) => {
      const b = document.createElement("div");
      b.style.cssText = "position:absolute;top:" + (-h * 0.25) + "px;left:0;width:" + Math.round(w * 0.42) + "px;height:" + Math.round(h * 1.5) + "px;background:" + c + ";z-index:40;";
      parent.appendChild(b);
      gsap.set(b, { rotation: 18, x: -w * 0.9 });
      tl.fromTo(b, { x: -w * 0.9 }, { x: w * 1.4, duration: 0.55, ease: "power3.inOut", immediateRender: false }, t + i * 0.06);
    });
  };
})();

/* Hoja de cálculo genérica: G.sheet(titulo, columnas, filas) → HTML. */
(function () {
  window.GEX.sheet = function (title, cols, rows) {
    let h = '<div class="xh"><i></i>' + title + '</div><div class="xg" style="grid-template-columns: repeat(' + cols.length + ', 1fr)">';
    cols.forEach((c) => (h += '<span class="h">' + c + "</span>"));
    rows.forEach((r) => r.forEach((v) => (h += "<span>" + v + "</span>")));
    return h + "</div>";
  };
})();

/* Barra de pasos del proceso GEX. */
(function () {
  const STEPS = ["Contacto", "Reunión", "Propuesta", "Revisión", "50% inicial", "MVP", "50% restante", "Integraciones y ajustes", "Entrega"];
  window.GEX.stepper = function (el, cur) {
    let h = '<div class="row">';
    STEPS.forEach((s, i) => {
      if (i) h += '<i class="sl' + (i <= cur ? " done" : "") + '"></i>';
      h += '<span class="sd' + (i < cur ? " done" : i === cur ? " cur" : "") + '">' + (i < cur ? "✓" : i + 1) + "</span>";
    });
    el.innerHTML = h + '</div><span class="chip o">PASO ' + (cur + 1) + " · " + STEPS[cur].toUpperCase() + "</span>";
  };
})();

/* Globo de líneas (meridianos animables .m1/.m2). */
(function () {
  window.GEX.globe = function (el, k) {
    k = k || 1;
    const L = (y) => Math.sqrt(10000 - y * y).toFixed(1);
    el.innerHTML = '<svg viewBox="-110 -110 220 220" fill="none" stroke="#1fc4b8" stroke-linecap="round">' +
      '<circle r="100" stroke-width="' + 5 * k + '"/>' +
      '<ellipse class="m1" rx="70" ry="100" stroke-width="' + 4 * k + '"/><ellipse class="m2" rx="30" ry="100" stroke-width="' + 4 * k + '"/><line y1="-100" y2="100" stroke-width="' + 4 * k + '"/>' +
      [-50, 0, 50].map((y) => '<line x1="-' + L(y) + '" x2="' + L(y) + '" y1="' + y + '" y2="' + y + '" stroke-width="' + 4 * k + '"/>').join("") + "</svg>";
  };
  // Rotación aparente: los meridianos cambian de ancho.
  window.GEX.spin = function (tl, sel, t0, t1) {
    tl.fromTo(sel + " .m1", { attr: { rx: 70 } }, { attr: { rx: 10 }, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((t1 - t0) / 1.2) | 1) }, t0);
    tl.fromTo(sel + " .m2", { attr: { rx: 30 } }, { attr: { rx: 85 }, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((t1 - t0) / 1.2) | 1) }, t0);
  };
})();

/* Tres pasos del trabajo remoto. */
(function () {
  const S = [["video", "Reunión"], ["doc", "Propuesta"], ["code", "Avances"]];
  window.GEX.steps3 = function (el, cur) {
    el.innerHTML = S.map((s, i) => (i ? '<i class="ln3"></i>' : "") + '<span class="it' + (i < cur ? " done" : i === cur ? " cur" : "") + '"><span class="ico" data-ic="' + s[0] + '" data-col="' + (i === cur ? "#ea5a14" : "#0b958b") + '" data-sw="4.5"></span>' + s[1] + "</span>").join("");
  };
})();

/* Subtítulos por bloques: [[texto, t0, t1, [índices destacados]], ...] dentro de #cap. */
(function () {
  window.GEX.captions = function (tl, root, chunks) {
    chunks.forEach(([text, t0, t1, hl], i) => {
      const ck = document.createElement("div"); ck.className = "ck";
      const pp = document.createElement("div"); pp.className = "pp";
      const W = text.split(" "), H = hl || [];
      for (let j = 0; j < W.length; j++) {
        const s = document.createElement("span"), on = H.indexOf(j) >= 0;
        let t = W[j];
        while (on && H.indexOf(j + 1) >= 0) t += " " + W[++j];
        s.className = "wd" + (on ? " hl" : ""); s.textContent = t; pp.appendChild(s);
      }
      ck.appendChild(pp); root.appendChild(ck);
      const ws = pp.querySelectorAll(".wd"), step = Math.min(0.12, (t1 - t0) * 0.5 / ws.length);
      gsap.set(ck, { autoAlpha: 0 });
      tl.fromTo(ck, { autoAlpha: 0, y: 40, scale: 0.85 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, t0);
      tl.fromTo(ws, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.22, ease: "back.out(2.6)", stagger: step, immediateRender: false }, t0 + 0.05);
      pp.querySelectorAll(".wd.hl").forEach((h) => tl.to(h, { keyframes: [{ scale: 1.15, duration: 0.12 }, { scale: 1, duration: 0.2 }], ease: "sine.inOut" }, t0 + 0.3));
      if (i < chunks.length - 1) tl.to(ck, { y: -30, scale: 0.9, autoAlpha: 0, duration: 0.15, ease: "power2.in" }, t1 - 0.15);
      else tl.to(ck, { y: 60, scale: 0.8, autoAlpha: 0, duration: 0.25, ease: "power3.in" }, t1);
    });
  };
})();
