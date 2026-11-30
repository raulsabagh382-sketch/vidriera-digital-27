/* =========================================================
   PORTFOLIO — Vidriera Digital
   Para sumar un trabajo, copiá un bloque { ... } y cambiá los datos.
   - etiqueta: 'Cliente' | 'Demo' | 'Proyecto propio'  (sé honesto)
   - captura: ruta a una imagen WebP en assets/trabajos/ (1280×800).
     Si no existe, se muestra un recuadro con el nombre del proyecto.
   - destacado: true solo para el caso principal (va arriba, a todo el ancho).
   El orden del array es el orden en la página.
   ========================================================= */
window.VD_TRABAJOS = [
  {
    nombre: 'Mostra La Hilacha',
    rubro: 'Indumentaria urbana y casual de mujer (Frías)',
    tipo: 'Catálogo online con pedidos por WhatsApp + sistema de gestión propio para la dueña',
    etiqueta: 'Cliente',
    url: 'https://mostralahilacha.onrender.com/',
    captura: 'assets/trabajos/mostra-desktop.webp',
    alt: 'Página de inicio del catálogo online de Mostra La Hilacha, con las categorías de ropa',
    capturaMobile: 'assets/trabajos/mostra-mobile.webp',
    altMobile: 'El mismo catálogo de Mostra La Hilacha visto desde el celular',
    textoCatalogo: 'Las clientas recorren la ropa por categoría, arman su pedido y lo mandan por WhatsApp. Pensado para verse bien en el celular, que es desde donde compran.',
    destacado: true,
    // Sistema de gestión privado: SIN link y solo con la captura del formulario vacío
    gestion: {
      captura: 'assets/trabajos/mostra-gestion-cargar-producto.webp',
      capturaRespaldo: 'assets/trabajos/mostra-gestion-cargar-producto.png',
      alt: 'Formulario vacío "Cargar producto" del panel de gestión de Mostra La Hilacha',
      funciones: [
        ['Cargar productos', 'nombre, categoría, fotos, descripción breve y completa, y tres precios (costo, contado y lista con tarjeta). Se publican o quedan en borrador, y se pueden destacar en la home.'],
        ['Productos', 'listado con buscador y filtros por categoría, estado, sin stock o sin precio de costo. Desde ahí se edita, despublica o borra.'],
        ['Stock por talle y variante', 'si un talle llega a 0, en el catálogo aparece "sin stock".'],
        ['Ventas', 'registro de ventas con la ganancia del día, del mes y total, y el historial completo.'],
        ['Promociones', 'para armar y mostrar ofertas en el catálogo.']
      ],
      cierre: 'No es solo una web: es la herramienta con la que maneja su negocio todos los días.'
    }
  },
  {
    nombre: "Barbero's Studios",
    rubro: 'Barbería y cafetería',
    tipo: 'Web con servicios y precios, equipo de barberos, turno por WhatsApp con el barbero elegido, carta de café, ubicación y preguntas frecuentes',
    etiqueta: 'Demo',
    nota: 'Proyecto de muestra para el rubro.',
    url: 'https://barbero-s-studios.onrender.com/',
    captura: 'assets/trabajos/barberos-desktop.webp',
    alt: "Inicio de la web demo de Barbero's Studios, con el título «No hacemos el mismo corte para todos»"
  },
  {
    nombre: 'Force Training',
    rubro: 'Gimnasio',
    tipo: 'Web con planes y precios, galería, horarios, mapa y reserva de clase de prueba por WhatsApp',
    etiqueta: 'Demo',
    nota: 'Proyecto de muestra para el rubro.',
    url: 'https://force-gym.onrender.com/',
    captura: 'assets/trabajos/force-desktop.webp',
    alt: 'Inicio de la web demo de Force Training, con el título «Entrená para ser más fuerte»'
  },
  {
    nombre: 'La Terca, Burger & Beer',
    rubro: 'Hamburguesería y cervecería',
    tipo: 'Web con carta online, horarios, ubicación, medios de pago, delivery y pedidos por WhatsApp',
    etiqueta: 'Demo',
    nota: 'Proyecto de muestra para el rubro.',
    url: 'https://la-terca-olive.vercel.app/',
    captura: 'assets/trabajos/la-terca-desktop.webp',
    alt: 'Inicio de la web demo de La Terca, con una hamburguesa y el botón «Ver el menú»'
  },
  {
    nombre: 'Mundo Kit',
    rubro: 'Producto digital (juegos imprimibles)',
    tipo: 'Landing de venta: qué incluye, cómo funciona, galería, próximos lanzamientos con lista de espera y preguntas frecuentes',
    etiqueta: 'Proyecto propio',
    nota: 'Nuestra propia marca de juegos imprimibles: la landing que la vende.',
    url: 'https://kits-juegos.vercel.app/',
    captura: 'assets/trabajos/mundo-kit-desktop.webp',
    alt: 'Landing de Mundo Kit que vende el kit de juegos navideños «La Sobremesa»'
  }
];

/* ---------- Render de tarjetas (no hace falta tocar esto) ---------- */
window.VD_renderTrabajos = function () {
  var lista = document.getElementById('trabajos-lista');
  if (!lista || !window.VD_TRABAJOS) return;

  function el(tag, clase, texto) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  function icono(id) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icono');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }

  function claseEtiqueta(etiqueta) {
    if (etiqueta === 'Cliente') return 'sello sello--cliente';
    if (etiqueta === 'Proyecto propio') return 'sello sello--propio';
    return 'sello sello--demo';
  }

  // Captura dentro de un marco de navegador; si falta la imagen, placeholder de marca
  function captura(src, alt, nombre, respaldo, natural) {
    var marco = el('div', 'marco-navegador');
    var barra = el('div', 'marco-barra');
    barra.setAttribute('aria-hidden', 'true');
    barra.appendChild(el('span')); barra.appendChild(el('span')); barra.appendChild(el('span'));
    marco.appendChild(barra);

    // natural = { width, height }: muestra la captura entera, sin recortar
    var area = el('div', natural ? 'marco-pantalla marco-pantalla--natural' : 'marco-pantalla');
    var ponerPlaceholder = function () {
      area.innerHTML = '';
      var ph = el('div', 'captura-placeholder');
      ph.appendChild(el('span', '', nombre));
      area.appendChild(ph);
    };
    if (!src) {
      ponerPlaceholder();
    } else {
      var img = new Image();
      img.alt = alt || '';
      img.width = natural ? natural.width : 1280;
      img.height = natural ? natural.height : 800;
      img.decoding = 'async';
      img.loading = 'lazy';
      img.addEventListener('error', function () {
        if (respaldo && img.src.indexOf(respaldo) === -1) { img.src = respaldo; }
        else { ponerPlaceholder(); }
      });
      img.src = src;
      area.appendChild(img);
    }
    marco.appendChild(area);
    return marco;
  }

  function botones(t) {
    var cont = el('div', 'trabajo-acciones');
    var ver = el('a', 'btn btn--contorno btn--chico');
    ver.href = t.url;
    ver.target = '_blank';
    ver.rel = 'noopener';
    ver.setAttribute('aria-label', 'Ver web de ' + t.nombre + ' (se abre en una pestaña nueva)');
    ver.appendChild(document.createTextNode('Ver web'));
    ver.appendChild(icono('i-externo'));
    cont.appendChild(ver);

    var wa = el('a', 'link-flecha');
    wa.setAttribute('data-wa', 'proyecto');
    wa.setAttribute('data-wa-item', t.nombre);
    wa.href = window.VD_CONFIG ? window.VD_CONFIG.linkWhatsApp(window.VD_CONFIG.mensajes.proyecto(t.nombre)) : '#';
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Quiero algo parecido a ' + t.nombre + ', escribir por WhatsApp');
    wa.appendChild(document.createTextNode('Quiero algo así'));
    wa.appendChild(icono('i-flecha'));
    cont.appendChild(wa);
    return cont;
  }

  function cabecera(t, nivel) {
    var frag = document.createDocumentFragment();
    frag.appendChild(el('span', claseEtiqueta(t.etiqueta), t.etiqueta));
    frag.appendChild(el(nivel, 'trabajo-nombre', t.nombre));
    var dl = el('dl', 'trabajo-datos');
    dl.appendChild(el('dt', '', 'Rubro')); dl.appendChild(el('dd', '', t.rubro));
    dl.appendChild(el('dt', '', 'Proyecto')); dl.appendChild(el('dd', '', t.tipo));
    frag.appendChild(dl);
    if (t.nota) frag.appendChild(el('p', 'trabajo-nota', t.nota));
    return frag;
  }

  function tarjetaDestacada(t) {
    var li = el('li', 'trabajo trabajo--destacado revelar');

    var intro = el('div', 'destacado-intro');
    intro.appendChild(cabecera(t, 'h3'));
    li.appendChild(intro);

    var partes = el('div', 'destacado-partes');

    // Parte 1: catálogo público
    var p1 = el('div', 'destacado-parte');
    p1.appendChild(el('h4', 'parte-titulo', 'Catálogo público'));
    p1.appendChild(captura(t.captura, t.alt, t.nombre));
    var fila = el('div', 'destacado-fila');
    if (t.capturaMobile) {
      var celu = el('div', 'mini-celu');
      var imgCelu = new Image();
      imgCelu.alt = t.altMobile || '';
      imgCelu.width = 780;
      imgCelu.height = 1688;
      imgCelu.loading = 'lazy';
      imgCelu.decoding = 'async';
      imgCelu.addEventListener('error', function () { celu.remove(); });
      imgCelu.src = t.capturaMobile;
      celu.appendChild(imgCelu);
      fila.appendChild(celu);
    }
    var texto = el('div', 'destacado-fila-texto');
    texto.appendChild(el('p', 'parte-texto', t.textoCatalogo || ''));
    texto.appendChild(botones(t));
    fila.appendChild(texto);
    p1.appendChild(fila);
    partes.appendChild(p1);

    // Parte 2: sistema de gestión (privado, sin link)
    if (t.gestion) {
      var p2 = el('div', 'destacado-parte');
      var tit = el('h4', 'parte-titulo', 'Sistema de gestión ');
      tit.appendChild(el('span', 'parte-privado', 'privado'));
      p2.appendChild(tit);
      p2.appendChild(captura(t.gestion.captura, t.gestion.alt, 'Panel de gestión', t.gestion.capturaRespaldo, { width: 1400, height: 644 }));
      p2.appendChild(el('p', 'parte-texto', 'El panel que usa la dueña para manejar su tienda:'));
      var ul = el('ul', 'lista-check');
      ul.setAttribute('role', 'list');
      t.gestion.funciones.forEach(function (f) {
        var item = el('li');
        item.appendChild(icono('i-check'));
        var txt = el('span');
        txt.appendChild(el('strong', '', f[0] + ': '));
        txt.appendChild(document.createTextNode(f[1]));
        item.appendChild(txt);
        ul.appendChild(item);
      });
      p2.appendChild(ul);
      partes.appendChild(p2);
    }
    li.appendChild(partes);

    if (t.gestion && t.gestion.cierre) {
      li.appendChild(el('p', 'destacado-cierre', t.gestion.cierre));
    }
    return li;
  }

  function tarjeta(t) {
    var li = el('li', 'trabajo revelar');
    li.appendChild(captura(t.captura, t.alt, t.nombre));
    var cuerpo = el('div', 'trabajo-cuerpo');
    cuerpo.appendChild(cabecera(t, 'h3'));
    cuerpo.appendChild(botones(t));
    li.appendChild(cuerpo);
    return li;
  }

  lista.innerHTML = '';
  window.VD_TRABAJOS.forEach(function (t) {
    lista.appendChild(t.destacado ? tarjetaDestacada(t) : tarjeta(t));
  });
};
