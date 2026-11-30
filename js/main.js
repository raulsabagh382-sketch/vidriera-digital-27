/* =========================================================
   Vidriera Digital — comportamiento
   Menú mobile, header con scroll, links de WhatsApp,
   portfolio, animaciones y año del footer.
   ========================================================= */
(function () {
  'use strict';

  var cfg = window.VD_CONFIG;
  var reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Links de WhatsApp ----------
     En el HTML cada link ya tiene un href que funciona sin JS.
     Acá se rearman desde config.js para que el número y los
     mensajes salgan de un solo lugar.
       data-wa="general"
       data-wa="servicio" data-wa-item="un menú digital"
       data-wa="proyecto" data-wa-item="Mostra La Hilacha"
       data-wa="estudiante" data-wa-item="una presentación"         */
  function armarLinksWhatsApp(raiz) {
    if (!cfg) return;
    (raiz || document).querySelectorAll('[data-wa]').forEach(function (a) {
      var tipo = a.getAttribute('data-wa');
      var item = a.getAttribute('data-wa-item') || '';
      var texto = cfg.mensajes.general;
      if (tipo === 'servicio' && item) texto = cfg.mensajes.servicio(item);
      if (tipo === 'proyecto' && item) texto = cfg.mensajes.proyecto(item);
      if (tipo === 'estudiante' && item) texto = cfg.mensajes.estudiante(item);
      a.href = cfg.linkWhatsApp(texto);
    });

    (raiz || document).querySelectorAll('[data-ig]').forEach(function (a) {
      a.href = cfg.instagramUrl;
    });
    (raiz || document).querySelectorAll('[data-mail]').forEach(function (a) {
      a.href = 'mailto:' + cfg.email;
    });
  }

  /* ---------- Portfolio (datos en js/trabajos.js) ---------- */
  function renderPortfolio() {
    if (typeof window.VD_renderTrabajos === 'function') {
      window.VD_renderTrabajos();
    }
  }

  /* ---------- Menú mobile ---------- */
  function iniciarMenu() {
    var boton = document.querySelector('.menu-boton');
    var nav = document.getElementById('nav-principal');
    if (!boton || !nav) return;

    function abrir() {
      boton.setAttribute('aria-expanded', 'true');
      boton.setAttribute('aria-label', 'Cerrar menú');
      nav.classList.add('abierto');
    }
    function cerrar(devolverFoco) {
      boton.setAttribute('aria-expanded', 'false');
      boton.setAttribute('aria-label', 'Abrir menú');
      nav.classList.remove('abierto');
      if (devolverFoco) boton.focus();
    }

    boton.addEventListener('click', function () {
      boton.getAttribute('aria-expanded') === 'true' ? cerrar(false) : abrir();
    });

    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { cerrar(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') cerrar(true);
    });

    document.addEventListener('click', function (e) {
      if (boton.getAttribute('aria-expanded') === 'true' &&
          !nav.contains(e.target) && !boton.contains(e.target)) {
        cerrar(false);
      }
    });

    // Si se agranda la pantalla con el menú abierto, se cierra
    window.matchMedia('(min-width: 1100px)').addEventListener('change', function (mq) {
      if (mq.matches) cerrar(false);
    });
  }

  /* ---------- Header con borde al hacer scroll ---------- */
  function iniciarHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var actualizar = function () {
      header.classList.toggle('con-scroll', window.scrollY > 8);
    };
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
  }

  /* ---------- Botón flotante ----------
     Se oculta mientras se ven el hero, el CTA final o el footer:
     ahí ya hay botones de WhatsApp grandes y así no tapa contenido. */
  function iniciarFlotante() {
    var flotante = document.querySelector('.wa-flotante');
    var zonas = document.querySelectorAll('.hero, .cta-final, .site-footer, .footer-simple');
    if (!flotante || !zonas.length || !('IntersectionObserver' in window)) return;
    var visibles = new Set();
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        en.isIntersecting ? visibles.add(en.target) : visibles.delete(en.target);
      });
      flotante.classList.toggle('oculto', visibles.size > 0);
    }, { threshold: 0.15 });
    zonas.forEach(function (z) { obs.observe(z); });
  }

  /* ---------- Aparición suave de secciones ---------- */
  function iniciarRevelar() {
    var elementos = document.querySelectorAll('.revelar');
    if (reducirMovimiento || !('IntersectionObserver' in window)) {
      elementos.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          obs.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    elementos.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Año automático ---------- */
  function ponerAnio() {
    var anio = String(new Date().getFullYear());
    document.querySelectorAll('[data-anio]').forEach(function (el) { el.textContent = anio; });
  }

  renderPortfolio();
  armarLinksWhatsApp();
  iniciarMenu();
  iniciarHeader();
  iniciarFlotante();
  iniciarRevelar();
  ponerAnio();
})();
