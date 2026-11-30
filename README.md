# Vidriera Digital — sitio web

Sitio oficial de **Vidriera Digital**: páginas web para negocios y profesionales.
HTML, CSS y JavaScript sin frameworks y **sin paso de build**: se sube tal cual a Vercel.

- Sitio: https://vidrieradigital.vercel.app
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
└── vercel.json             URLs limpias, cache y cabeceras de seguridad para Vercel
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

## Cómo publicar (GitHub → Vercel)

### La primera vez

1. Subí el código a GitHub:
   ```powershell
   git push -u origin main
   ```
2. Entrá a https://vercel.com e iniciá sesión con tu cuenta de GitHub.
3. **Add New…** → **Project**. En la lista de repositorios, tocá **Import** en `vidriera-digital-27`.
   Si no aparece, tocá **Adjust GitHub App Permissions** y dale acceso a ese repositorio.
4. En **Configure Project**:
   - **Project Name:** `vidrieradigital` (define la URL `vidrieradigital.vercel.app`; si está tomado, Vercel usa otro nombre parecido).
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (la raíz del repo)
   - **Build and Output Settings:** dejá **Build Command** vacío y **Output Directory** en la raíz. No hay nada que compilar.
5. **Deploy**. En menos de un minuto queda online.

Si Vercel te asignó otra URL, cambiala siguiendo los pasos de "Dominio propio".

### Las siguientes veces

Cada `git push` a `main` publica solo en producción:

```powershell
git add -A
```
```powershell
git commit -m "Describí el cambio"
```
```powershell
git push
```

Si subís otra rama, Vercel arma una **vista previa** con su propio link, sin tocar la web publicada. Sirve para probar cambios antes de pasarlos a `main`.

### Qué hace `vercel.json`

- `cleanUrls`: las páginas se ven sin `.html` (por ejemplo, `/404` en vez de `/404.html`).
- Cabeceras de seguridad básicas (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Cache de un año para `/assets`, `/css` y `/js`.
- La página `404.html` la usa Vercel sola para cualquier dirección que no exista.

### Cache

Como el navegador guarda CSS, JS e imágenes por un año (la web carga más rápido), los HTML piden esos archivos con un número de versión, por ejemplo `css/styles.css?v=1`.
**Cada vez que cambies un CSS o JS, subí ese número** (`?v=2`, `?v=3`…) en `index.html` (y en `404.html` si corresponde).
Si reemplazás una imagen, usá un nombre de archivo nuevo.

---

## Cómo pasar a dominio propio (por ejemplo, `vidrieradigital.com.ar`)

1. Comprá el dominio (para `.com.ar`, en https://nic.ar).
2. En Vercel → tu proyecto → **Settings** → **Domains** → **Add**, escribí el dominio y seguí los pasos (te indica qué registros DNS cargar donde compraste el dominio).
3. Reemplazá `https://vidrieradigital.vercel.app` por el dominio nuevo en:
   - `js/config.js` (`siteUrl`)
   - `index.html` (canónica, Open Graph, Twitter y el bloque JSON-LD; están juntos en el `<head>`)
   - `sitemap.xml`
   - `robots.txt`
4. Hacé commit y push.

## Métricas (opcional)

El sitio no usa cookies ni trackers. Si querés ver visitas, usá **Vercel Web Analytics** (no usa cookies):

1. En Vercel → tu proyecto → **Analytics** → **Enable**.
2. En el `<head>` de `index.html` hay un comentario `MÉTRICAS`: descomentá la línea del script, subí el cambio y listo.
