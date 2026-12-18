/* PRINCE FITNESS CLUB · St. 400 — interacciones */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Video del hero ---------- */
  const video = $("#heroVideo");
  if (video) {
    if (reduceMotion || saveData) {
      // Solo póster: no descargar el video
      video.removeAttribute("autoplay");
      $$("source", video).forEach((s) => s.remove());
      video.load();
    } else {
      video.muted = true;
      const tryPlay = () => video.play().catch(() => {});
      tryPlay();
      document.addEventListener("visibilitychange", () => (document.hidden ? video.pause() : tryPlay()));
    }
  }

  /* ---------- Pantalla de carga ---------- */
  const loader = $("#loader");
  const start = performance.now();
  const MIN_SHOW = reduceMotion ? 0 : 1900;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    const wait = Math.max(0, MIN_SHOW - (performance.now() - start));
    setTimeout(() => {
      loader && loader.classList.add("is-done");
      body.classList.remove("is-loading");
      void body.offsetWidth;
      body.classList.add("is-ready");
      startObservers();
    }, wait);
  };
  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish);
  setTimeout(finish, 4500); // nunca bloquear más de 4.5 s

  /* ---------- Navegación ---------- */
  const nav = $("#nav");
  const menu = $("#navMenu");
  const toggle = $("#navToggle");
  const fab = $(".fab");
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 24);
    // Ocultar al bajar, mostrar al subir (no con el menú abierto)
    if (!body.classList.contains("menu-open")) {
      nav.classList.toggle("is-hidden", y > lastY && y > 400);
    }
    fab.classList.toggle("is-visible", y > window.innerHeight * 0.8);
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    body.style.overflow = open ? "hidden" : "";
    if (open) nav.classList.remove("is-hidden");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); closeLightbox(); } });
  window.addEventListener("resize", () => { if (window.innerWidth > 960 && menu.classList.contains("is-open")) setMenu(false); });

  // Enlace activo según la sección visible
  const links = new Map($$('.nav__menu a[href^="#"]').map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove("is-active"));
      const a = links.get(e.target.id);
      if (a) a.classList.add("is-active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Revelado + contadores ---------- */
  const fmt = new Intl.NumberFormat("es-MX");
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    if (reduceMotion) { el.textContent = prefix + fmt.format(target); return; }
    const dur = 1600, t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = prefix + fmt.format(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = prefix + "0";
    requestAnimationFrame(step);
  };

  function startObservers() {
    // Escalonar elementos hermanos
    $$(".zones__list, .plans__grid, .gallery__grid").forEach((group) =>
      $$(":scope > .reveal", group).forEach((el, i) => el.style.setProperty("--d", (i % 4) * 0.09 + "s"))
    );

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        $$("[data-count]", e.target).forEach(countUp);
        if (e.target.matches("[data-count]")) countUp(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal, .img-reveal").forEach((el) => io.observe(el));

    // Contadores del hero
    $$(".hero [data-count]").forEach((el) => setTimeout(() => countUp(el), reduceMotion ? 0 : 900));
  }

  /* ---------- Parallax suave ---------- */
  const para = $$("[data-parallax]");
  if (para.length && !reduceMotion) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      para.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * -Number(el.dataset.parallax);
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Visor de fotos ---------- */
  const lb = $("#lightbox");
  const lbImg = $("img", lb);
  let lastFocus = null;
  function openLightbox(img) {
    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lb.hidden = false;
    body.style.overflow = "hidden";
    void lb.offsetWidth; // forzar reflow para que la transición se ejecute
    lb.classList.add("is-open");
    $(".lightbox__close", lb).focus();
  }
  function closeLightbox() {
    if (lb.hidden) return;
    lb.classList.remove("is-open");
    body.style.overflow = body.classList.contains("menu-open") ? "hidden" : "";
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute("src"); }, 400);
    if (lastFocus) lastFocus.focus();
  }
  $$(".g").forEach((btn) => btn.addEventListener("click", () => openLightbox($("img", btn))));
  lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLightbox(); });
})();
