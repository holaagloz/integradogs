/* IntegraDogs · Libro de marca
   Movimiento «Aurora de recreo»: juguetón y cálido. Rebotes cortos en piezas
   chicas, entradas suaves en lo grande y un cocker que obedece. */
(() => {
  'use strict';

  /* ---------- 1. Ayudantes, banderas y tokens ---------- */
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { fn(); } catch (e) { console.warn('[libro]', e); } };

  if (!hasGSAP) html.classList.remove('js');
  else {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  const M = {
    ease: 'power3.out',     // entradas
    io: 'power2.inOut',     // correa y paneles
    pop: 'back.out(1.7)',   // stickers, estrellas, botones
    dur: 0.8,
    stagger: 0.07,
    dist: 28,
    lerp: 0.1,
  };
  const NUM = { fatima: '50671849174', studio: '50662652841' };

  /* ---------- 2. Scroll suave ---------- */
  let lenis = null;
  if (hasGSAP && !RM && window.Lenis) safe(() => {
    lenis = new Lenis({ lerp: M.lerp, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  });

  /* ---------- 3. Lo que siempre funciona (con o sin animación) ---------- */
  // WhatsApp: cada botón arma su enlace con su propio mensaje
  safe(() => $$('[data-wa]').forEach((a) => {
    const n = NUM[a.dataset.wa];
    if (n && a.dataset.msj) a.href = `https://wa.me/${n}?text=${encodeURIComponent(a.dataset.msj)}`;
  }));

  // Barra: se vuelve sólida al bajar
  safe(() => {
    const b = $('[data-barra]');
    const on = () => b.classList.toggle('es-solida', scrollY > 40);
    on(); addEventListener('scroll', on, { passive: true });
  });

  // Anclas con scroll suave
  const irA = (hash) => {
    const el = hash === '#inicio' ? d.body : $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: hash === '#inicio' ? 0 : -70, duration: 1.1 });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  };
  safe(() => $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    irA(h);
  })));

  // Índice
  safe(() => {
    const ind = $('[data-indice]'), abrir = $('[data-abrir-indice]'), cerrar = $('[data-cerrar-indice]');
    const set = (v) => {
      ind.classList.toggle('esta-abierto', v);
      abrir.setAttribute('aria-expanded', String(v));
      if (v) { lenis && lenis.stop(); setTimeout(() => cerrar.focus(), 50); }
      else { lenis && lenis.start(); }
    };
    abrir.addEventListener('click', () => set(true));
    cerrar.addEventListener('click', () => { set(false); abrir.focus(); });
    ind.addEventListener('click', (e) => {
      if (e.target === ind) { set(false); abrir.focus(); }
      const a = e.target.closest('a');
      if (a) { e.preventDefault(); e.stopPropagation(); set(false); irA(a.getAttribute('href')); }
    });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ind.classList.contains('esta-abierto')) { set(false); abrir.focus(); } });
  });

  // Copiar los colores
  safe(() => {
    const t = $('[data-copiado]'); let tm;
    $$('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
      const v = b.dataset.copiar;
      try { await navigator.clipboard.writeText(v); t.textContent = `¡Copiado! ${v}`; }
      catch (e) { t.textContent = `Código: ${v}`; }
      t.classList.add('es-visible');
      clearTimeout(tm); tm = setTimeout(() => t.classList.remove('es-visible'), 1700);
      if (hasGSAP && !RM) gsap.fromTo(b, { y: 0 }, { y: -16, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, clearProps: 'transform' });
    }));
  });

  // Bocadillo del cocker de la mascota
  const bocadillo = $('[data-bocadillo]');
  let tmBoca;
  const decir = (txt) => {
    if (!bocadillo) return;
    bocadillo.textContent = txt;
    bocadillo.classList.add('es-visible');
    clearTimeout(tmBoca); tmBoca = setTimeout(() => bocadillo.classList.remove('es-visible'), 1900);
  };

  // Sin librerías: los comandos solo hablan, todo lo demás se ve completo y quieto
  if (!hasGSAP) {
    const repetir = $('[data-ver-de-nuevo]'); if (repetir) repetir.hidden = true;
    const frases = { mirame: '¡Te estoy mirando!', pata: '¡Aquí tenés mi pata!', bien: '¡Gracias, Teacher! ⭐' };
    $$('[data-comando]').forEach((b) => b.addEventListener('click', () => decir(frases[b.dataset.comando])));
    return;
  }

  /* ---------- 4. El cocker: piezas y gestos ---------- */
  // Cada pieza puede traer su punto de giro en su atributo (data-cola="x y"); si no, usa el del cocker de perfil
  const GIROS = { cola: '244 266', ojos: '118 102', pata: '132 226', oreja: '176 62', cabeza: '150 170' };
  const partes = (svg) => {
    const p = {
      svg,
      cola: $('[data-cola]', svg), pata: $('[data-pata]', svg), cabeza: $('[data-cabeza]', svg),
      ojos: $('[data-ojos]', svg), oreja: $('[data-oreja]', svg), brillos: $$('[data-brillo]', svg),
      medalla: $('[data-medalla]', svg), o: {},
    };
    Object.keys(GIROS).forEach((k) => { p.o[k] = (p[k] && p[k].getAttribute('data-' + k)) || GIROS[k]; });
    p.angulo = parseFloat(p.pata && p.pata.dataset.angulo) || 64;
    return p;
  };
  const menear = (p, veces = 5) => gsap.timeline()
    .fromTo(p.cola, { rotation: -10 }, { rotation: 18, duration: 0.1, ease: 'sine.inOut', yoyo: true, repeat: veces * 2 - 1, svgOrigin: p.o.cola })
    .to(p.cola, { rotation: 0, duration: 0.25, svgOrigin: p.o.cola });
  const parpadear = (p) => gsap.timeline()
    .to(p.ojos, { scaleY: 0.1, duration: 0.07, svgOrigin: p.o.ojos })
    .to(p.ojos, { scaleY: 1, duration: 0.12, svgOrigin: p.o.ojos });
  const darPata = (p) => gsap.timeline()
    .to(p.pata, { rotation: p.angulo, duration: 0.32, ease: 'back.out(2)', svgOrigin: p.o.pata })
    .to(p.pata, { rotation: p.angulo - 12, duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 3, svgOrigin: p.o.pata })
    .to(p.pata, { rotation: 0, duration: 0.55, ease: 'elastic.out(1,.5)', svgOrigin: p.o.pata });
  const orejear = (p) => gsap.timeline()
    .to(p.oreja, { rotation: -9, duration: 0.12, ease: 'power2.out', svgOrigin: p.o.oreja })
    .to(p.oreja, { rotation: 0, duration: 0.8, ease: 'elastic.out(1,.32)', svgOrigin: p.o.oreja });
  const ladear = (p, lado = 1) => gsap.timeline()
    .to(p.cabeza, { rotation: 9 * lado, duration: 0.3, ease: M.pop, svgOrigin: p.o.cabeza })
    .to(p.cabeza, { rotation: 0, duration: 0.7, ease: 'elastic.out(1,.45)', svgOrigin: p.o.cabeza }, '+=.8');
  const titilar = (p) => gsap.fromTo(p.brillos, { scale: 0.3, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(3)', stagger: 0.12, transformOrigin: '50% 50%' });

  // El turbulence cambia de semilla: el trazo tiembla como dibujo animado
  if (!RM) safe(() => {
    const hs = $$('[data-hervor]'); let s = 1;
    setInterval(() => { if (d.hidden) return; s = (s % 9) + 1; hs.forEach((h, i) => h.setAttribute('seed', String(s + i * 3))); }, 140);
  });

  /* ---------- 5. La correa: une la placa del cocker con el botón ---------- */
  const portada = $('[data-portada]');
  const correaSvg = $('[data-correa]');
  const linea = $('[data-correa-linea]');
  const brillo = $('[data-correa-brillo]');
  function dibujarCorrea() {
    const P = portada.getBoundingClientRect();
    correaSvg.setAttribute('viewBox', `0 0 ${P.width} ${P.height}`);
    const pl = $('[data-placa]').getBoundingClientRect();
    const bt = $('[data-cta]').getBoundingClientRect();
    const sx = pl.left + pl.width / 2 - P.left, sy = pl.top + pl.height / 2 - P.top;
    const ex = bt.right - P.left - 6, ey = bt.top + bt.height / 2 - P.top;
    const f = (n) => n.toFixed(1);
    // El cocker está a la derecha del botón: la correa cuelga de la placa, hace un rizo y entra al botón
    const dx = sx - ex;
    let dd;
    if (dx < 200) {
      // Poco espacio (celular): placa y botón casi a la misma altura, cuelga en una curva suave, sin rizo
      const caida = Math.min(30, dx * 0.3);
      dd = `M${f(sx)} ${f(sy)} C${f(sx - dx * 0.35)} ${f(sy + caida)} ${f(ex + dx * 0.35)} ${f(ey + caida)} ${f(ex)} ${f(ey)}`;
    } else {
      // El rizo cae a la derecha del dato del curso (que va debajo del botón) y el tramo final sube pronto
      // a la altura del botón: a mitad de camino ya está a ~1/5 de la caída, así no cruza el texto.
      const dato = $('[data-dato]').getBoundingClientRect().right - P.left;
      const r = Math.min(16, dx / 14);
      const mx = Math.min(sx - 60, Math.max(ex + dx * 0.52, ex + 2 * (dato - ex) + 24));
      const my = Math.max(sy, ey) + Math.min(60, dx * 0.22);
      const w = mx - ex;
      dd = `M${f(sx)} ${f(sy)} C${f(sx - (sx - mx) * 0.2)} ${f(sy + 30)} ${f(mx + (sx - mx) * 0.5)} ${f(my)} ${f(mx)} ${f(my)}`
        + ` A${f(r)} ${f(r)} 0 0 1 ${f(mx)} ${f(my - 2 * r)} A${f(r)} ${f(r)} 0 0 1 ${f(mx)} ${f(my)}`
        + ` C${f(mx - w * 0.15)} ${f(my)} ${f(ex + w * 0.75)} ${f(ey)} ${f(ex)} ${f(ey)}`;
    }
    linea.setAttribute('d', dd);
    brillo.setAttribute('d', dd);
    return linea.getTotalLength();
  }

  /* ---------- 6. Firma: el cocker llega de un salto, la estrella es la tilde y la correa lleva al botón ---------- */
  let firma = null;
  const pc = partes($('[data-cocker-portada] svg'));
  function firmaPortada() {
    if (firma) firma.kill();
    const cocker = $('[data-cocker-portada]');
    const letras = $$('.gigante .letra');
    gsap.set('[data-portada] [data-pieza], .barra [data-pieza]', { autoAlpha: 1 });
    gsap.set(cocker, { clearProps: 'transform' });
    const L = dibujarCorrea();

    const tl = gsap.timeline({ defaults: { ease: M.ease } });
    tl.set(linea, { strokeDasharray: L, strokeDashoffset: L, autoAlpha: 0 }, 0)
      .set(linea, { autoAlpha: 1 }, 1.8)
      .set(brillo, { autoAlpha: 0 }, 0)
      .set(cocker, { autoAlpha: 0 }, 0)
      .fromTo('[data-logo], [data-etiqueta], [data-abrir-indice]', { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0)
      .fromTo('[data-sello]', { autoAlpha: 0, scale: 0.3, rotation: -90 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2)' }, 2.2)
      .fromTo('[data-chip]', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: M.pop, transformOrigin: '0% 50%' }, 0.05)
      .fromTo('.decor [data-garabato]', { autoAlpha: 0, scale: 0, rotation: -50 }, { autoAlpha: 0.9, scale: 1, rotation: 0, duration: 0.6, stagger: 0.07, ease: 'back.out(2.4)' }, 0.1)
      .fromTo('[data-linea] .palabra', { autoAlpha: 0, yPercent: 60, rotation: () => gsap.utils.random(-7, 7) }, { autoAlpha: 1, yPercent: 0, rotation: 0, duration: M.dur, stagger: M.stagger, ease: 'back.out(1.6)' }, 0.15)
      .fromTo(letras, { autoAlpha: 0, yPercent: 70, scaleY: 0.4 }, { autoAlpha: 1, yPercent: 0, scaleY: 1, duration: 0.6, stagger: 0.055, ease: M.pop }, 0.35)
      // El salto: entra por la derecha haciendo un arco
      .set(cocker, { autoAlpha: 1 }, 0.85)
      .fromTo(cocker, { xPercent: 140 }, { xPercent: 0, duration: 0.62, ease: 'power1.out', immediateRender: false }, 0.85)
      .fromTo(cocker, { yPercent: -20 }, { yPercent: -70, duration: 0.28, ease: 'power2.out', immediateRender: false }, 0.85)
      .to(cocker, { yPercent: 0, duration: 0.34, ease: 'power2.in' }, 1.13)
      .fromTo(cocker, { rotation: 18 }, { rotation: -5, duration: 0.62, ease: 'none', immediateRender: false }, 0.85)
      // Aterriza junto al sello: se apachurra y rebota
      .to(cocker, { scaleY: 0.86, scaleX: 1.08, rotation: 0, duration: 0.08, transformOrigin: '50% 100%', ease: 'power2.out' }, 1.47)
      .to(cocker, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1,.4)' }, 1.55)
      .add(orejear(pc), 1.5)
      // La estrella de graduación cae y se vuelve la tilde de «vínculo»
      .fromTo('[data-acento]', { autoAlpha: 0, y: -150, rotation: -200, scale: 0.5 }, { autoAlpha: 1, y: 0, rotation: 0, scale: 1, duration: 0.6, ease: 'bounce.out' }, 1.2)
      .add(titilar(pc), 1.75)
      .fromTo('[data-sub]', { autoAlpha: 0, y: M.dist }, { autoAlpha: 1, y: 0, duration: M.dur }, 1.55)
      // La correa se dibuja desde la placa hasta el botón
      .to(linea, { strokeDashoffset: 0, duration: 0.85, ease: M.io }, 1.8)
      .to(brillo, { autoAlpha: 1, duration: 0.4 }, 2.5)
      .fromTo('[data-cta]', { autoAlpha: 0, scale: 0.6, y: 14 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(2.4)' }, 2.45)
      .fromTo('[data-dato], [data-prueba]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, 2.6)
      .add(darPata(pc), 2.6)
      .add(menear(pc, 4), 2.7)
      .add(() => { gsap.set(linea, { strokeDasharray: 'none' }); }, '>');
    firma = tl;
    return tl;
  }

  /* ---------- 7. Arranque de la portada ---------- */
  safe(() => {
    const repetir = $('[data-ver-de-nuevo]');
    const aviso = $('[data-aviso-rm]');
    if (RM) {
      dibujarCorrea();
      if (aviso) aviso.hidden = false;
      if (repetir) repetir.addEventListener('click', () => {
        gsap.fromTo('[data-portada] [data-pieza], [data-correa]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.1, ease: 'none' });
      });
      return;
    }
    // Tope: si algo se atrasa, la portada se muestra igual
    const rescate = setTimeout(() => { if (!firma) gsap.set('[data-portada] [data-pieza], .barra [data-pieza], .decor [data-garabato]', { autoAlpha: 1 }); }, 3000);
    Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
      .then(() => { clearTimeout(rescate); firmaPortada(); ScrollTrigger.refresh(); });
    if (repetir) repetir.addEventListener('click', () => { if (firma) { gsap.set(linea, { strokeDasharray: linea.getTotalLength() }); firma.restart(); } });
    // Un toque en la portada salta la entrada
    portada.addEventListener('pointerdown', () => { if (firma && firma.isActive()) firma.progress(1); });
    // Con mouse, el cocker te da la pata cuando te acercás al botón
    if (FINE) {
      let ocupado = false;
      $('[data-cta]').addEventListener('mouseenter', () => {
        if (ocupado || (firma && firma.isActive())) return;
        ocupado = true; darPata(pc).eventCallback('onComplete', () => { ocupado = false; });
        menear(pc, 3);
      });
    }
    // Si cambia el tamaño, la correa se vuelve a trazar
    let tm;
    addEventListener('resize', () => {
      clearTimeout(tm);
      tm = setTimeout(() => { if (firma && firma.isActive()) return; dibujarCorrea(); gsap.set(linea, { strokeDasharray: 'none', strokeDashoffset: 0 }); }, 200);
    });
  });

  /* ---------- 8. Vida propia: cada cocker visible parpadea, menea la cola o mueve la oreja ---------- */
  if (!RM) safe(() => {
    const visibles = new Set();
    const io = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target); }));
    const todos = $$('svg[data-cocker]').map((s) => { io.observe(s); return partes(s); });
    setInterval(() => {
      todos.forEach((p) => {
        if (!visibles.has(p.svg) || Math.random() < 0.35) return;
        if (p === pc && firma && firma.isActive()) return;
        const r = Math.random();
        if (r < 0.55) parpadear(p);
        else if (r < 0.8) menear(p, 3);
        else orejear(p);
      });
    }, 2300);
  });

  /* ---------- 9. Comandos de la mascota ---------- */
  safe(() => {
    const svg = $('[data-cocker-mascota] svg');
    if (!svg) return;
    const p = partes(svg);
    let lado = 1;
    const acciones = {
      mirame: () => { decir('¡Te estoy mirando!'); if (RM) return; lado = -lado; ladear(p, lado); parpadear(p); orejear(p); },
      pata: () => { decir('¡Aquí tenés mi pata!'); if (RM) { gsap.set(p.pata, { rotation: p.angulo - 4, svgOrigin: p.o.pata }); setTimeout(() => gsap.set(p.pata, { rotation: 0, svgOrigin: p.o.pata }), 1200); return; } darPata(p); },
      bien: () => {
        decir('¡Gracias, Teacher! ⭐');
        if (RM) { gsap.set(p.medalla, { opacity: 1 }); return; }
        gsap.fromTo(p.medalla, { opacity: 0, scale: 0, rotation: -120 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(3)', transformOrigin: '50% 50%' });
        menear(p, 6); titilar(p);
        gsap.fromTo(svg, { y: 0 }, { y: -22, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1 });
      },
    };
    $$('[data-comando]').forEach((b) => b.addEventListener('click', () => {
      acciones[b.dataset.comando]();
      b.setAttribute('aria-pressed', 'true'); setTimeout(() => b.removeAttribute('aria-pressed'), 250);
    }));
  });

  if (RM) return;

  /* ---------- 10. Apariciones al bajar ---------- */
  safe(() => {
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: M.dur, stagger: M.stagger, ease: M.ease, overwrite: true }),
    });
    ScrollTrigger.batch('[data-pop]', {
      start: 'top 90%', once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, stagger: 0.08, ease: 'back.out(1.8)', overwrite: true }),
    });
  });

  // Títulos de capítulo: palabra por palabra
  safe(() => {
    if (!window.SplitText) return;
    const listo = d.fonts ? d.fonts.ready : Promise.resolve();
    listo.then(() => $$('[data-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'sw' });
      gsap.from(s.words, { yPercent: 115, rotation: 5, duration: M.dur, stagger: 0.06, ease: M.ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    }));
  });

  // Garabatos y tachones que se dibujan
  safe(() => {
    const prep = (el) => { const L = el.getTotalLength(); gsap.set(el, { strokeDasharray: L, strokeDashoffset: L }); return L; };
    $$('.garabato__caja').forEach((caja) => {
      const ts = $$('[data-trazo]', caja); ts.forEach(prep);
      gsap.to(ts, { strokeDashoffset: 0, duration: 1, stagger: 0.12, ease: M.io, scrollTrigger: { trigger: caja, start: 'top 88%', once: true } });
    });
    $$('.propio__dibujo [data-trazo]').forEach((t) => { prep(t); gsap.to(t, { strokeDashoffset: 0, duration: 1.2, ease: M.io, scrollTrigger: { trigger: t.closest('.propio'), start: 'top 85%', once: true } }); });
    $$('[data-tachar]').forEach((t, i) => { prep(t); gsap.to(t, { strokeDashoffset: 0, duration: 0.45, delay: 0.25 + i * 0.18, ease: 'power2.out', scrollTrigger: { trigger: t.closest('.nunca'), start: 'top 75%', once: true } }); });
  });

  // Cifras que cuentan
  safe(() => $$('[data-count]').forEach((el) => {
    const fin = +el.dataset.count, o = { v: 0 };
    gsap.to(o, { v: fin, duration: 1.4, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  }));

  // Logo: la huella se estampa y las letras se asientan
  safe(() => {
    const esc = $('[data-logo-escenario]');
    gsap.timeline({ scrollTrigger: { trigger: esc, start: 'top 75%', once: true } })
      .fromTo('[data-logo-huella]', { autoAlpha: 0, scale: 1.5, rotation: -14, svgOrigin: '480 520' }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(2.2)', svgOrigin: '480 520', clearProps: 'transform' })
      .fromTo('[data-logo-letras]', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: M.pop, clearProps: 'transform' }, '-=.25');
  });

  // Polaroids que caen y se pegan
  safe(() => ScrollTrigger.batch('[data-polaroid]', {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.fromTo(b, { autoAlpha: 0, y: -50, rotation: () => gsap.utils.random(-14, 14) }, { autoAlpha: 1, y: 0, rotation: (i, el) => parseFloat(getComputedStyle(el).getPropertyValue('--giro')) || 0, duration: 0.75, stagger: 0.1, ease: 'back.out(1.5)' }),
  }));

  // Burbujas de la voz: aparecen como en un chat
  safe(() => ScrollTrigger.batch('[data-burbuja]', {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.fromTo(b, { autoAlpha: 0, scale: 0.7, y: 14 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.14, ease: M.pop, transformOrigin: '50% 100%' }),
  }));

  // Ventas: la correa recorre los cuatro pasos con el scroll
  safe(() => {
    const emb = $('[data-embudo]'), svg = $('[data-embudo-correa]'), path = $('path', svg);
    const trazar = () => {
      const R = emb.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
      const pts = $$('.paso__icono', emb).map((i) => { const r = i.getBoundingClientRect(); return { x: r.left + r.width / 2 - R.left, y: r.top + r.height / 2 - R.top }; });
      let dd = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
        dd += ` C${a.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }
      path.setAttribute('d', dd);
      const L = path.getTotalLength();
      gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
      return L;
    };
    trazar();
    gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: emb, start: 'top 75%', end: 'bottom 55%', scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: trazar } });
  });

  // El chat: llega el mensaje, escribe y responde
  safe(() => {
    const msj = $('[data-chat-msj]'), esc = $('[data-chat-escribe]'), resp = $('[data-chat-resp]');
    gsap.set([msj, resp], { autoAlpha: 0, y: 12 });
    gsap.set(esc, { display: 'none' });
    gsap.timeline({ scrollTrigger: { trigger: '[data-chat]', start: 'top 80%', once: true } })
      .to(msj, { autoAlpha: 1, y: 0, duration: 0.45, ease: M.pop })
      .set(esc, { display: 'flex' }, '+=.4')
      .set(esc, { display: 'none' }, '+=1.3')
      .to(resp, { autoAlpha: 1, y: 0, duration: 0.45, ease: M.pop });
  });

  // Cierre: el cocker te saluda con la pata
  safe(() => {
    const p = partes($('[data-cocker-cierre] svg'));
    ScrollTrigger.create({ trigger: '[data-cocker-cierre]', start: 'top 80%', once: true, onEnter: () => { darPata(p); menear(p, 5); titilar(p); } });
  });
})();
