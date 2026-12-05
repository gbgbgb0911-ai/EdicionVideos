#!/usr/bin/env bash
# Uso: tools/mk_intro.sh <archivo> "<título doc>" <dur> "<TÍTULO>" "<= texto>" <icono> <color-icono>
f="$1"; D="$3"; IR=$(python3 -c "print(round($D-0.45,2))")
"$(dirname "$0")/mk.sh" full "$2" > "$f"
cat >> "$f" <<EOT
      #row { position: absolute; left: 140px; top: 1200px; display: flex; align-items: center; gap: 34px; }
      #ib { width: 170px; height: 170px; border-radius: 40px; background: #ffffff; display: flex; align-items: center; justify-content: center; flex: none; }
      #ib svg { width: 110px; height: 110px; }
      #tx { display: flex; flex-direction: column; gap: 4px; }
      #t1 { font-weight: 800; font-size: 92px; line-height: 1; color: #1fc4b8; white-space: nowrap; letter-spacing: 0.02em; }
      #t2 { font-weight: 800; font-size: 54px; line-height: 1.1; color: #ffffff; white-space: nowrap; }
      #ir { position: absolute; left: 225px; top: 1285px; width: 200px; height: 200px; margin: -100px 0 0 -100px; border-radius: 50%; background: #0b958b; z-index: 30 !important; }
    </style>
  </head>
  <body>
    <div id="stage" data-composition-id="main" data-start="0" data-duration="$D" data-fps="60" data-width="1080" data-height="1920">
      <section id="scene" class="scene clip" data-start="0" data-duration="$D" data-track-index="0">
        <div id="row"><span id="ib" data-ic="$6" data-col="$7" data-sw="3.5"></span><div id="tx"><div id="t1">$4</div><div id="t2">$5</div></div></div>
        <span class="sl" id="sl1" style="left: 90px; top: 1130px"></span><span class="sl" id="sl2" style="left: 880px; top: 1380px"></span>
        <span class="sp" id="sp1" style="left: 860px; top: 1180px"></span>
        <span id="ir"></span>
      </section>
      <audio id="s-in" src="assets/sfx/whoosh.wav" data-start="0.03" data-volume="0.36"></audio>
      <audio id="s-eq" src="assets/sfx/pop.wav" data-start="0.55" data-volume="0.24"></audio>
      <audio id="s-ir" src="assets/sfx/whoosh.wav" data-start="$IR" data-volume="0.34"></audio>
    </div>
    <script>
      GEX.icons();
      const tl = gsap.timeline({ paused: true });
      const D = $D, IR = $IR;
      const scene = document.getElementById("scene");
      GEX.sello(scene, tl, D);
      const T1 = GEX.split(document.getElementById("t1")), T2 = GEX.split(document.getElementById("t2"));
      gsap.set(["#ir", "#sp1"], { autoAlpha: 0 });
      tl.fromTo("#ib", { scale: 0.3, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2)" }, 0.03);
      GEX.reveal(tl, T1.chars, 0.1, "rise", { stagger: 0.025, duration: 0.3 });
      GEX.reveal(tl, T2.words, 0.5, "pop", { stagger: 0.07, duration: 0.3 });
      tl.to("#ib", { y: -8, rotation: 4, duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((IR - 0.6) / 0.35) - 1) }, 0.6);
      tl.fromTo(".sl", { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "back.out(2)", stagger: 0.1 }, 0.2);
      tl.to(".sl", { y: 20, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 3, stagger: 0.2 }, 0.5);
      tl.fromTo("#sp1", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, 0.6);
      // transición: el ícono crece hasta llenar la pantalla
      tl.to("#ib", { scale: 1.25, duration: 0.15, ease: "power2.out" }, IR - 0.1);
      tl.fromTo("#ir", { scale: 0.4, autoAlpha: 1 }, { scale: 24, autoAlpha: 1, duration: 0.42, ease: "power3.in", immediateRender: false }, IR);
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
EOT
