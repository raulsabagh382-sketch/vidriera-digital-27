# Vidriera Digital — sitio web

Sitio oficial de **Vidriera Digital**: páginas web para negocios y profesionales.
HTML, CSS y JavaScript sin frameworks y **sin paso de build**: se sube tal cual a Cloudflare Pages.

- Sitio: https://vidrieradigital.pages.dev
- Repositorio: https://github.com/raulsabagh382-sketch/vidriera-digital-27 (rama `main`)

---

## Estructura

```
/
├── index.html              Página principal (una sola página con anclas)
├── 404.html                Página de error
├── css/styles.css          Estilos (colores y tipografías en :root, arriba de todo)
├── js/config.js            Número de WhatsApp, redes, email, dominio y mensajes
├── js/trabajos.js          Datos del portfolio (las tarjetas se arman desde acá)
├── js/main.js              Menú mobile, animaciones, año del footer y links
├── assets/logo/            Logos de la marca (no modificar)
├── assets/trabajos/        Capturas del portfolio en WebP
├── assets/og-image.png     Imagen que aparece al compartir el link (1200×630)
├── favicon.svg, apple-touch-icon.png
├── robots.txt, sitemap.xml
└── _headers                Cache y seguridad para Cloudflare Pages
```

## Verlo en tu compu

Abrí `index.html` con doble clic, o mejor, levantá un servidor local en la carpeta:

```powershell
npx serve .
```

---

## Cómo cambiar el número de WhatsApp (o Instagram, email)

1. Abrí `js/config.js` y cambiá `whatsapp` (formato `549` + característica + número, sin `+` ni espacios) y `whatsappVisible`.
2. Los HTML también traen el número escrito en cada link, para que funcionen aunque JavaScript no cargue.
   Buscá y reemplazá `5493854492121` en `index.html` y `404.html` por el número nuevo, y el texto `+54 9 385 449-2121` del footer.
3. Los mensajes precargados de WhatsApp también están en `js/config.js` (sección `mensajes`).

## Cómo sumar un trabajo al portfolio

1. Guardá la captura en `assets/trabajos/`, en WebP, de 1280×800 (vista de escritorio). Ejemplo: `mi-cliente-desktop.webp`.
2. Abrí `js/trabajos.js` y copiá uno de los bloques `{ ... }` de los demos.
3. Cambiá `nombre`, `rubro`, `tipo`, `url`, `captura` y `alt` (una descripción corta de la imagen).
4. En `etiqueta` poné **`'Cliente'`**, **`'Demo'`** o **`'Proyecto propio'`**. Sé honesto: los demos se marcan como Demo.
5. Si no tenés captura, dejá `captura: ''` y se muestra un recuadro con el nombre del proyecto.
6. Subí el número de `?v=` de `js/trabajos.js` en `index.html` (ver "Cache" más abajo).

La grilla está pensada para 4 tarjetas debajo del caso destacado (2×2). Si sumás una quinta, sumá también una sexta para que no quede un hueco, o cambiá alguna de lugar.

## Cómo mostrar la sección de precios

Está armada pero oculta. En `index.html`, buscá el comentario `CÓMO MOSTRAR LOS PRECIOS` y seguí los 3 pasos:
completá los `[PRECIO]`, sacá la clase `is-hidden` de la sección y agregásela al aviso "Presupuesto a medida, consultame".

---

## Cómo publicar (GitHub → Cloudflare Pages)

### La primera vez

1. Subí el código a GitHub:
   ```powershell
   git push -u origin main
   ```
2. Entrá a https://dash.cloudflare.com → **Workers & Pages** → **Create** → pestaña **Pages** → **Connect to Git**.
3. Elegí el repositorio `vidriera-digital-27`.
4. Configuración del build:
   - **Project name:** `vidrieradigital` (define la URL `vidrieradigital.pages.dev`; si está tomado, Cloudflare te propone otro).
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** dejalo vacío
   - **Build output directory:** `/`
5. **Save and Deploy**. En un minuto queda online.

Si Cloudflare te asignó otra URL, cambiala siguiendo los pasos de "Dominio propio".

### Las siguientes veces

Cada `git push` a `main` publica solo:

```powershell
git add -A
```
```powershell
git commit -m "Describí el cambio"
```
```powershell
git push
```

### Cache

`_headers` le pide al navegador que guarde CSS, JS e imágenes por un año (la web carga más rápido).
Por eso los HTML piden los archivos con un número de versión, por ejemplo `css/styles.css?v=1`.
**Cada vez que cambies un CSS o JS, subí ese número** (`?v=2`, `?v=3`…) en `index.html` (y en `404.html` si corresponde).
Si reemplazás una imagen, usá un nombre de archivo nuevo.

---

## Cómo pasar a dominio propio (por ejemplo, `vidrieradigital.com.ar`)

1. Comprá el dominio (para `.com.ar`, en https://nic.ar).
2. En Cloudflare Pages → tu proyecto → **Custom domains** → **Set up a custom domain**, y seguí los pasos (te indica qué DNS configurar).
3. Reemplazá `https://vidrieradigital.pages.dev` por el dominio nuevo en:
   - `js/config.js` (`siteUrl`)
   - `index.html` (canónica, Open Graph, Twitter y el bloque JSON-LD; están juntos en el `<head>`)
   - `sitemap.xml`
   - `robots.txt`
4. Hacé commit y push.

## Métricas (opcional)

El sitio no usa cookies ni trackers. Si querés ver visitas, activá **Cloudflare Web Analytics** desde el panel del proyecto
(Metrics → Web Analytics): no usa cookies. En el `<head>` de `index.html` hay un comentario con el script, por si lo preferís manual.
