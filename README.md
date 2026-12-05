# RETO50/7 · Sitio web oficial

**Tecnología real del proyecto:** HTML + CSS + JavaScript puro (sin React, sin Next.js, sin PHP, sin paso de compilación).
Es un sitio estático de una sola página. Vercel lo sirve tal cual, no hay nada que "compilar".

## Estructura

```
index.html                 Página completa (secciones y textos)
404.html                   Página de error (Vercel la usa sola)
vercel.json                Configuración de Vercel (cabeceras y caché)
package.json               Solo metadatos (no instala nada)
data/site.json             ★ CONTENIDO EDITABLE: contacto, redes, patrocinadores, fotos, transmisión
assets/
  css/styles.css           Estilos
  js/app.js                Lógica (animaciones, mapa, calculadora, galería, formulario)
  fonts/                   Bebas Neue, Barlow Condensed ExtraBold, Montserrat (locales)
  vendor/leaflet/          Mapa (local, ya no depende de unpkg)
  vendor/qrcode/           Generador de QR (local)
  img/patrocinadores/      Logos de patrocinadores
  img/galeria/             Fotos oficiales de la galería
```

## Publicar en Vercel (una sola vez)

1. **Sube el proyecto a GitHub**
   - Crea una cuenta en https://github.com y pulsa **New repository** (nombre sugerido: `reto50-7`, privado o público).
   - Pulsa **uploading an existing file**, arrastra **el contenido** de esta carpeta (no el ZIP) y pulsa **Commit changes**.
   - O con terminal: `git init && git add . && git commit -m "RETO50/7" && git branch -M main && git remote add origin <URL> && git push -u origin main`
2. **Conecta Vercel**
   - Entra a https://vercel.com, **Sign Up → Continue with GitHub**.
   - **Add New… → Project** → elige el repositorio `reto50-7` → **Import**.
3. **Configura (valores por defecto)**
   - Framework Preset: **Other**
   - Build Command: *(vacío)* · Output Directory: *(vacío)* · Install Command: *(vacío)*
   - Pulsa **Deploy**. En ~30 segundos tendrás una URL `https://reto50-7.vercel.app`.
4. **Dominio** (opcional): Project → **Settings → Domains → Add** y sigue las instrucciones de DNS.
5. **Apagar Netlify**: cuando verifiques que Vercel funciona, si tienes dominio propio cámbialo a Vercel y luego pausa o borra el sitio en Netlify.

## Actualizar sin ZIP

Cada cambio que hagas en GitHub se publica solo (despliegue automático de Vercel):
- Edita un archivo en GitHub (lápiz ✏️) → **Commit changes** → en ~30 s está publicado.
- Cada rama o *pull request* genera una URL de vista previa para revisar antes de publicar.

### Casos comunes
| Quiero… | Edito |
|---|---|
| Agregar o quitar un patrocinador | `data/site.json` → lista `patrocinadores` (+ subir el logo a `assets/img/patrocinadores/`) |
| Poner correo, WhatsApp o Instagram | `data/site.json` → `correo`, `whatsapp`, `instagram`, `instagrams` |
| Activar la transmisión en vivo | `data/site.json` → `envivo` (link de YouTube o ID) |
| Cambiar a fotos oficiales de la galería | `data/site.json` → `galeria` (+ subir fotos a `assets/img/galeria/`) |
| Cargar el trazado oficial | subir `ruta.gpx` a `data/` y poner `"gpx": "data/ruta.gpx"` |
| Activar el QR de subida de fotos | `data/site.json` → `subirFotosUrl` |

Ejemplo de patrocinador:
```json
{ "nombre": "Mi Marca", "categoria": "oficial", "logo": "assets/img/patrocinadores/mimarca.png", "url": "https://mimarca.com", "instagram": "mimarca" }
```
Categorías: `oficial`, `estrategico`, `logistico`, `deportivo`.

## Probar en tu computador
```
npx serve .
```
(Abrir `index.html` con doble clic ya no carga `data/site.json`; usa el comando de arriba.)

## Panel de administración (preparado, aún no construido)
Todo el contenido variable está en `data/site.json` y las imágenes en `assets/img/`. Un panel futuro solo tiene que leer/escribir ese JSON y subir imágenes. Rutas posibles:
1. **CMS sobre Git (Decap CMS o Sveltia CMS)** – panel en `/admin`, guarda en GitHub y Vercel republica solo. Sin base de datos.
2. **Vercel Blob + función serverless (`/api`)** – subida de logos y fotos con login propio.
No se incluyó ninguno para no cambiar lo que ya funciona.

## Notas
- Las fotos de portada, experiencia y galería son **de referencia** (Unsplash, enlazadas). Para fotos oficiales, súbelas a `assets/img/` y cámbialas en `index.html` / `data/site.json`.
- El formulario abre el correo o WhatsApp configurados (no hay servidor). Para recibir mensajes sin abrir la app del usuario se necesita un servicio de formularios o una función `/api`.
- Subida de fotos de participantes, seguimiento GPS y panel admin siguen **pendientes de activación** (requieren servicio externo).
