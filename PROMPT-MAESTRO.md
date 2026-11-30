# PROMPT MAESTRO — Web de Vidriera Digital

> Pegá esto en Claude Code, en una carpeta vacía donde ya estén los archivos del logo, en `assets/logo/`.

---

## 0. Tu rol

Sos un diseñador web y desarrollador frontend senior. Te especializás en sitios de marca personal para freelancers y en conversión para negocios locales. Vas a construir el sitio oficial de **Vidriera Digital**, completo y listo para publicar.

**Cómo vas a trabajar:**
1. Leé este documento completo antes de tocar código.
2. Respondé primero con un **plan corto**: estructura de carpetas, secciones y cualquier duda real. Esperá mi OK.
3. Construí **por etapas**, en el orden de la sección 10. Al terminar cada etapa, mostrame qué hiciste en 3 a 5 líneas.
4. Revisá cada etapa en el navegador en **375 px, 768 px y 1280 px** antes de darla por terminada.

---

## 1. El negocio

| Dato | Valor |
|---|---|
| Marca | **Vidriera Digital** |
| Responsable | Raúl, diseñador y desarrollador web |
| Ubicación | Frías, Santiago del Estero, Argentina. **Trabaja con clientes de todo el país, de forma remota** |
| WhatsApp | +54 9 385 449-2121 → `https://wa.me/5493854492121` |
| Instagram | `@vidriera.digital26` → `https://instagram.com/vidriera.digital26` |
| Email | `vidrieradigital27@gmail.com` |
| Dominio | `https://vidrieradigital.pages.dev` (gratuito de Cloudflare Pages; si ese nombre está tomado, Cloudflare asigna uno parecido y lo actualizo) |
| Hosting | Cloudflare Pages conectado a un repositorio de GitHub: cada `git push` a `main` publica solo |
| Repositorio | `https://github.com/raulsabagh382-sketch/vidriera-digital-27.git` (rama `main`) |

**Qué hace Vidriera Digital:** arma páginas web para negocios y profesionales que hoy dependen solo de Instagram o WhatsApp, para que aparezcan en Google, se vean profesionales y reciban consultas directo por WhatsApp.

**Servicios** (usar estos 4, en este orden):
1. **Web profesional / landing page:** la presencia online del negocio, con botón a WhatsApp, ubicación, horarios y servicios.
2. **Catálogo de productos:** los productos con fotos y precios; el cliente arma el pedido y lo manda por WhatsApp.
3. **Menú digital:** carta online para restaurantes, bares y cafeterías, con QR para las mesas.
4. **Sistema de turnos y gestión:** reservas online para barberías, consultorios, gimnasios y talleres, más paneles a medida.

**Lo que NO hace** (aclararlo en las preguntas frecuentes): no hace tiendas con pago online integrado. Los pedidos y los pagos se coordinan por WhatsApp.

**Público objetivo:**
- Profesionales con consultorio o estudio propio: médicos, odontólogos, psicólogos, abogados, contadores.
- Gimnasios, barberías, peluquerías y centros de estética.
- Restaurantes, parrillas y cafeterías.
- Talleres mecánicos y comercios de barrio: ropa, perfumería, accesorios.

Son dueños de pymes, de 25 a 60 años, que no saben de tecnología. Entran sobre todo **desde el celular**, en general desde Instagram o WhatsApp.

**Objetivo del sitio (una sola conversión):** que el visitante **toque "Escribime por WhatsApp"**. Todo el sitio empuja a eso.

---

## 2. Identidad visual (OBLIGATORIA)

### 2.1 Paleta y proporción 60 / 30 / 10

| Rol | Color | Hex | Proporción | Dónde va |
|---|---|---|---|---|
| **Principal** | Hueso | `#F3F1EA` | **60 %** | Fondo general del sitio, tarjetas sobre secciones oscuras, texto sobre fondo petróleo |
| **Secundario** | Petróleo | `#0F4C5C` | **30 %** | Textos y títulos sobre fondo claro, header al hacer scroll, footer, 2 o 3 secciones oscuras de contraste (hero o CTA final, "Cómo trabajamos") |
| **Acento** | Lima | `#B8F35C` | **10 %** | SOLO botones principales (CTA WhatsApp), el cursor del logo, subrayados o resaltados de palabras clave **sobre fondo petróleo** |
| Acento sobre claro | Lima oscuro | `#5E8F1A` | (dentro del 10 %) | Íconos, checks y detalles sobre fondo hueso |

Colores de apoyo derivados (usalos con moderación):
- Petróleo oscuro, para hover y bordes: `#08303A`
- Gris texto secundario sobre hueso: `#4A6E78`
- Borde suave sobre hueso: `#DCD8CC`

**Reglas de contraste (no negociables):**
- **Nunca** pongas texto lima sobre fondo hueso: no se lee. El lima va sobre petróleo.
- Los botones lima llevan el texto en **petróleo** (`#0F4C5C`), nunca en blanco.
- Sobre hueso, el botón principal es **petróleo con texto hueso**. Sobre petróleo, es **lima con texto petróleo**.
- Todo el texto tiene que cumplir WCAG AA (4,5:1).

Definí todo como variables CSS en `:root` (`--hueso`, `--petroleo`, `--lima`, `--lima-oscuro`, etc.) y no escribas colores sueltos en el código.

### 2.2 Tipografía
- **Títulos:** Space Grotesk 700, con tracking levemente negativo (`-0.02em`).
- **Subtítulos, botones y etiquetas:** Space Grotesk 500.
- **Cuerpo:** Inter 400 y 500, 17 a 18 px en mobile, interlineado de 1.6.
- Cargalas desde Google Fonts con `display=swap` y `preconnect`.
- Escala fluida con `clamp()`. El H1 del hero va de unos 40 px en mobile a 72 px en desktop.

### 2.3 Logo
Los archivos ya están en `assets/logo/`:
- `vidriera-logo-horizontal-transparente-para-fondo-claro.svg` → header sobre hueso
- `vidriera-logo-horizontal-transparente-para-fondo-oscuro.svg` → footer y secciones petróleo
- `vidriera-icono-transparente-para-fondo-oscuro.svg` y `...-para-fondo-claro.svg` → favicon y usos chicos
- `vidriera-icono-perfil.png` → base para el `apple-touch-icon` y la imagen OG

El logo es el ícono **"V + cursor"** más el texto **`vidriera_`**, con el guion bajo como cursor de texto. **No lo redibujes ni lo cambies**: usá los SVG.

**Recurso de marca:** el guion bajo `_` como cursor parpadeante (animación CSS de opacidad, 1 s) puede repetirse con moderación, por ejemplo al final del H1 del hero. Respetá `prefers-reduced-motion`.

### 2.4 Estilo general
Moderno, limpio, con aire y confiable. Una web de "agencia chica pero seria", no de plantilla.
- Bordes redondeados: 16 px en las tarjetas, `999px` en botones y chips.
- Sombras mínimas o ninguna. Separá con color de fondo y espacio.
- Íconos de línea (stroke 1.5–2 px), propios en SVG inline o de Lucide.
- Microinteracciones sutiles: hover de botones y aparición suave de secciones al hacer scroll, desactivable con `prefers-reduced-motion`.

**PROHIBIDO:**
- Degradados de colores, fondos con "blobs" o glassmorphism.
- Emojis como íconos.
- Testimonios, estadísticas, logos de clientes o números inventados.
- Lorem ipsum. Si falta un dato, dejá un `[PLACEHOLDER]` visible y anotalo en la lista final.
- Fotos de stock genéricas de gente sonriendo frente a una laptop.
- Carruseles automáticos, popups y música.

---

## 3. Tono de voz

- Español rioplatense, con **"vos"**: "escribime", "tu negocio", "te armo".
- Cercano, directo y sin tecnicismos. Nada de "soluciones integrales", "sinergia" ni "transformación digital".
- Hablale al dolor del cliente: no aparece en Google, contesta lo mismo 20 veces por día, depende solo de Instagram.
- Frases cortas. Un mensaje por sección.
- Primera persona del singular ("te armo", "trabajo con vos") porque Raúl atiende personalmente. "Cómo trabajamos" se mantiene como nombre de sección.

---

## 4. Estructura del sitio

Sitio principal de **una sola página** (`index.html`) con anclas, más páginas secundarias.

### Header (sticky)
- Logo a la izquierda.
- Navegación: Servicios · Trabajos · Cómo trabajamos · Preguntas.
- Botón "Escribime" (WhatsApp) a la derecha.
- En mobile: menú hamburguesa accesible (`aria-expanded`, cierre con Esc y al tocar un link) y el botón de WhatsApp siempre visible.
- Fondo hueso. Al hacer scroll suma un borde inferior sutil.

### 1. Hero (fondo petróleo)
- Etiqueta chica: "Páginas web para negocios y profesionales".
- H1, por ejemplo: **"Tu negocio, abierto las 24 hs en internet_"** (con el cursor lima). Proponé 2 alternativas más en tu respuesta.
- Subtítulo: "Te armo una web profesional para que te encuentren en Google y te escriban directo por WhatsApp."
- Botón principal lima "Escribime por WhatsApp" y botón secundario de contorno "Ver trabajos" (ancla).
- Una línea de confianza abajo: "Atención personalizada · Clientes en todo el país · Desde Frías, Santiago del Estero".
- Visual: mockup de celular y laptop hecho en HTML/CSS que muestre capturas de los trabajos (sección 5). Nada de imágenes de stock.

### 2. El problema (fondo hueso)
Título: "¿Te pasa esto?". Muestra 3 tarjetas con ícono:
- "Te buscan en Google y no aparecés."
- "Contestás los mismos precios y horarios todo el día."
- "Si mañana se cae Instagram, desaparecés."

Cierre: "Una web propia lo resuelve."

### 3. Servicios (fondo hueso)
Las 4 tarjetas de la sección 1, cada una con:
- ícono,
- título,
- descripción de 2 líneas,
- "Ideal para: …",
- link "Consultar" que abre WhatsApp con un mensaje precargado del servicio, por ejemplo `?text=Hola Raúl, quiero consultar por un menú digital`.

### 4. Para quién (franja corta)
Chips con los rubros: Consultorios · Estudios jurídicos · Contadores · Gimnasios · Barberías · Estética · Restaurantes · Talleres · Comercios.

### 5. Trabajos / Portfolio (fondo hueso)
Grilla de tarjetas. Cada una tiene:
- captura (WebP, en `assets/trabajos/`),
- nombre,
- rubro,
- tipo de proyecto,
- una etiqueta que diga si es **"Cliente"**, **"Demo"** o **"Proyecto propio"**,
- botón "Ver web" que abre en pestaña nueva.

**Sé honesto:** las demos se marcan como "Demo". Nunca las presentes como clientes reales.

Datos de las tarjetas (las URLs y capturas las completo yo):

| Proyecto | Rubro | Tipo | Etiqueta | URL |
|---|---|---|---|---|
| Mostra La Hilacha | Indumentaria urbana y casual de mujer (Frías) | Catálogo online con pedidos por WhatsApp + sistema de gestión propio para la dueña | **Cliente** | `https://mostralahilacha.onrender.com/` |
| Barbero's Studios | Barbería y cafetería | Web con servicios y precios, equipo de barberos, reserva de turno por WhatsApp con el barbero elegido, carta de café, ubicación y preguntas frecuentes | **Demo** | `https://barbero-s-studios.onrender.com/` |
| Force Training | Gimnasio | Web con planes y precios, galería, horarios, mapa y reserva de clase de prueba por WhatsApp | **Demo** | `https://force-gym.onrender.com/` |
| La Terca, Burger & Beer | Hamburguesería y cervecería | Web con carta online, horarios, ubicación, medios de pago, delivery y pedidos por WhatsApp | **Demo** | `https://la-terca-olive.vercel.app/` |
| Mundo Kit | Producto digital (juegos imprimibles) | Landing de venta de un producto digital: qué incluye, cómo funciona, galería, próximos lanzamientos con lista de espera y preguntas frecuentes | **Proyecto propio** | `https://kits-juegos.vercel.app/` |

**Mostra La Hilacha va primera** porque es el cliente real. Va como **caso destacado**: una tarjeta ancha, a todo el ancho de la grilla, separada en dos partes.

1. **Catálogo público:** captura del catálogo y botón "Ver web", que lleva solo a `mostralahilacha.onrender.com`.
2. **Sistema de gestión (privado):** el panel que usa la dueña para manejar su tienda. Explicalo con una lista corta de lo que hace:
   - **Cargar productos:** nombre, categoría, fotos, descripción breve y completa, y tres precios (costo, contado y lista con tarjeta). Se publican o se dejan en borrador, y se marcan como destacados en la home.
   - **Productos:** listado con buscador y filtros por categoría, estado, sin stock o sin precio de costo. Desde ahí se edita, despublica o borra.
   - **Stock por talle y variante:** si un talle se pone en 0, aparece "sin stock" en el catálogo.
   - **Ventas:** se registran las ventas y se ve la ganancia del día, del mes y total, con el historial de ventas.
   - **Promociones.**

   Cerrá con una línea tipo: "No es solo una web: es la herramienta con la que maneja su negocio todos los días."

**Reglas del panel (privado):**
- **No** pongas link al panel.
- La única captura permitida es la del formulario **"Cargar producto"**, porque está vacío y no muestra datos. La guardo en `assets/trabajos/mostra-gestion-cargar-producto.png`. Mostrala dentro de un marco de navegador hecho en CSS.
- **No** uses capturas de Productos, Stock ni Ventas: muestran precios de costo, ganancias y ventas reales de la clienta.
- No inventes ni muestres cifras de ventas.

**Demos:** son proyectos de muestra, y sus datos (direcciones, precios, nombres del equipo) son ficticios. En la tarjeta usá la etiqueta "Demo" y una línea como "Proyecto de muestra para el rubro". No los presentes como negocios reales.

Si no te paso capturas, sacalas vos de cada sitio en vivo: vista desktop 1280 px y mobile 390 px, exportadas en WebP. Esperá a que cada sitio termine de cargar, porque están en Render y la primera carga puede tardar.

Grilla: Mostra La Hilacha arriba, a todo el ancho. Abajo, los otros 4 proyectos en una grilla de 2×2 en desktop y tablet. En mobile, todo en 1 columna. Que siempre se vea completa y prolija, sin huecos.

**Mundo Kit** es una marca propia de Raúl. Etiquetala "Proyecto propio", con una línea como "Mi propia marca de juegos imprimibles: la landing que la vende". Muestra que también hace landings para vender productos digitales.

Requisitos de la grilla:
- Que sea fácil sumar proyectos: los datos van en un array en `js/trabajos.js` y las tarjetas se generan desde ahí.
- Si una captura no existe, mostrá un placeholder con el color de la marca y el nombre del proyecto.

### 6. Cómo trabajamos (fondo petróleo)
4 pasos numerados, con los números grandes en lima:
1. **Charlamos por WhatsApp.** Me contás qué hace tu negocio y qué necesitás.
2. **Te paso una propuesta.** Diseño, contenido y presupuesto, sin compromiso.
3. **Diseño y ajustes.** Te muestro la web y la ajustamos juntos.
4. **Publicación y soporte.** Queda online con tu dominio y te acompaño después.

Plazo de referencia: "Tu web lista en 5 a 7 días hábiles".

### 7. Precios (OPCIONAL: dejalo armado pero oculto)
- 3 planes de referencia con `[PRECIO]`.
- Ocultá la sección con una clase `is-hidden` y dejá en el código un comentario que explique cómo mostrarla.
- Por defecto el sitio dice "Presupuesto a medida, consultame".

### 8. Preguntas frecuentes (acordeón accesible con `<details>`)
- ¿Cuánto tarda? → Entre 5 y 7 días hábiles, según el proyecto.
- ¿Necesito tener dominio? → No, te ayudo a conseguirlo.
- ¿Puedo cobrar online desde la web? → No integro pagos; los pedidos te llegan por WhatsApp y coordinás el pago como ya lo hacés.
- ¿Puedo hacer cambios después? → Sí, `[CONDICIONES DE CAMBIOS / MANTENIMIENTO]`.
- ¿Trabajás solo en Santiago del Estero? → No, trabajo con negocios de todo el país, todo online.
- ¿Qué necesito para empezar? → Tu logo (si tenés), fotos, textos básicos y ganas.

### 9. CTA final (fondo petróleo)
- "¿Arrancamos con tu web?_"
- Botón lima grande de WhatsApp.
- Link a Instagram.

### Footer (petróleo oscuro `#08303A`)
- Logo para fondo oscuro.
- Línea: "Páginas web para negocios y profesionales".
- WhatsApp, Instagram, email (`mailto:vidrieradigital27@gmail.com`) y ubicación (Frías, Santiago del Estero).
- © año automático.
- "Hecho por Vidriera Digital".

### Botón flotante de WhatsApp
- Abajo a la derecha, en todas las páginas.
- Círculo lima con el ícono en petróleo, de 56 px.
- No tiene que tapar el contenido en mobile.
- Lleva `aria-label`.

### Páginas extra
- `404.html` con la marca y un botón para volver al inicio.
- `gracias.html` no hace falta, porque no hay formularios.

---

## 5. Enlaces de WhatsApp

Centralizá el número en un solo lugar (`js/config.js`) y armá los links con mensajes precargados según el botón:
- General: "Hola Raúl, vi tu web y quiero consultar por una página para mi negocio."
- Por servicio: "Hola Raúl, quiero consultar por [servicio]."
- Por proyecto del portfolio: "Hola Raúl, vi el trabajo de [proyecto] y quiero algo parecido."

Codificá los textos con `encodeURIComponent`. Los links tienen que funcionar aunque JS no cargue: dejá un `href` base en el HTML y que JS lo mejore.

---

## 6. Requisitos técnicos

- **Stack:** HTML5 semántico, CSS moderno (custom properties, grid, flex, `clamp`) y JavaScript vanilla. Sin frameworks y **sin paso de build**: se sube tal cual a Cloudflare Pages.
- **Estructura:**
  ```
  /
  ├── index.html
  ├── 404.html
  ├── css/styles.css
  ├── js/config.js        (número, links, datos editables)
  ├── js/trabajos.js      (array del portfolio)
  ├── js/main.js          (menú, animaciones, año, links)
  ├── assets/logo/…
  ├── assets/trabajos/…   (capturas WebP)
  ├── assets/og-image.png (1200×630)
  ├── favicon.svg, apple-touch-icon.png
  ├── robots.txt, sitemap.xml
  └── _headers            (cache y seguridad para Cloudflare Pages)
  ```
- **Mobile first.** Breakpoints aproximados de 640, 960 y 1200 px. Contenido con `max-width` de 1200 px.
- **Performance:** objetivo de Lighthouse ≥ 90 en las 4 categorías.
  - Imágenes WebP con `width`/`height` declarados y `loading="lazy"`, salvo las del hero.
  - Fuentes con `preconnect`.
  - Nada de librerías pesadas.
- **SEO:**
  - `<title>`: "Vidriera Digital | Páginas web para negocios y profesionales".
  - Meta description de unos 150 caracteres.
  - `lang="es-AR"`.
  - Open Graph y Twitter Card con `og-image.png`.
  - URL canónica.
  - Datos estructurados JSON-LD `ProfessionalService` con nombre, área servida (Argentina), dirección (Frías, Santiago del Estero), teléfono, email y `sameAs` de Instagram.
  - `sitemap.xml`, `robots.txt`, canónica y OG con el dominio `https://vidrieradigital.pages.dev`, que sale de un solo lugar (`js/config.js` + un comentario en el README de dónde cambiarlo en los HTML) para poder pasar a dominio propio en el futuro.
- **Accesibilidad:**
  - Un solo H1 y jerarquía de títulos correcta.
  - Foco visible: outline lima sobre petróleo y petróleo sobre hueso.
  - Áreas táctiles de 44 px o más.
  - `alt` descriptivos.
  - Contraste AA.
  - Navegable con teclado.
  - Link "Saltar al contenido".
- **Privacidad:** sin cookies ni trackers de terceros. Si querés métricas, dejá preparado un comentario para Cloudflare Web Analytics.
- **`_headers`:** cache largo para `/assets/*`, `/css/*` y `/js/*`; `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy` básicos.

---

## 7. Imagen OG y favicon
- Generá `og-image.png` (1200×630): fondo petróleo, logo horizontal para fondo oscuro y la frase "Páginas web para negocios y profesionales".
- Favicon en SVG, usando el ícono para fondo oscuro sobre un cuadrado petróleo redondeado.

---

## 8. Datos a completar (`[PLACEHOLDERS]`)

Antes de terminar, listame todos los placeholders que quedaron en el sitio. Como mínimo:
- URLs, capturas, nombres y etiquetas del portfolio,
- condiciones de cambios y mantenimiento,
- precios (si activo esa sección),
- H1 final elegido.

---

## 9. Criterios de aceptación

- [ ] La paleta respeta la proporción 60/30/10 y no hay texto lima sobre hueso.
- [ ] Todos los botones de WhatsApp abren el chat correcto con su mensaje precargado.
- [ ] Se ve y funciona perfecto en 375, 768 y 1280 px, sin scroll horizontal.
- [ ] El menú mobile es accesible y el botón flotante no tapa contenido.
- [ ] El portfolio sale de `js/trabajos.js` y distingue "Cliente", "Demo" y "Proyecto propio".
- [ ] Lighthouse ≥ 90 en Performance, Accesibilidad, Buenas prácticas y SEO.
- [ ] No hay lorem ipsum, datos inventados, emojis como íconos ni degradados.
- [ ] Están el 404, la imagen OG, el favicon, el sitemap, el robots y `_headers`.
- [ ] El README explica cómo editar el número, sumar un trabajo, publicar (GitHub → Cloudflare Pages) y cambiar a dominio propio en el futuro.

---

## 10. Orden de trabajo

1. **Plan** (esperá mi OK).
   - **Git:** si la carpeta no es un repo, inicializalo con `git init -b main`. Agregá el remoto con `git remote add origin https://github.com/raulsabagh382-sketch/vidriera-digital-27.git`, sumá un `.gitignore` (`.DS_Store`, `node_modules/`, `.env`) y hacé un primer commit. Después de cada etapa, hacé un commit con un mensaje claro en español. **Antes de cada `git push` a `main`, pedime OK**, porque cada push publica la web.
2. **Base:** estructura, variables CSS, tipografías, header, footer y botón flotante.
3. **Hero**, problema y servicios.
4. **Portfolio** con `trabajos.js`, cómo trabajamos y preguntas frecuentes.
5. **CTA final**, precios ocultos y 404.
6. **SEO**, OG, favicon, sitemap, robots, `_headers` y README.
7. **Revisión final:** pasá el checklist de la sección 9, corré Lighthouse y entregame la lista de placeholders.
