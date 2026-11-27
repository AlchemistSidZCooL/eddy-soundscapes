# Eddy Castaño | Soundscapes (EPK oficial)

Código fuente del **Electronic Press Kit (EPK)** y web oficial de Eddy Castaño, músico, guitarrista, compositor, productor y cantautor colombiano. Vive y toca entre Bogotá y el Eje Cafetero.

*   **Producción:** [eddycamusic.netlify.app](https://eddycamusic.netlify.app). Netlify publica automáticamente cada push a `main`.
*   **Historial de cambios:** [CHANGELOG.md](CHANGELOG.md) · **Tareas:** [PENDIENTES.md](PENDIENTES.md)

## 🚀 Arquitectura técnica
*   **Framework:** React 19 + Vite.
*   **Estilos:** CSS propio (`src/index.css`), sin librerías.
*   **Integraciones:** YouTube Iframe API (vídeo de fondo y vídeos), Spotify Embed, reels de Instagram, reproductor de TikTok, WhatsApp Click-to-Chat y Google Analytics.

### Componentes (`src/`)
| Archivo | Qué hace |
|---|---|
| `App.jsx` | Página completa: vídeo de fondo, barra superior, secciones y pie. Lista de redes (`SOCIALS`) y servicios (`SERVICIOS`). |
| `Portada.jsx` | Portada: título, línea, oficios, botones y redes. Foco que sigue al ratón. |
| `Titulo.jsx` | Nombre animado letra a letra con 12 franjas por letra. Estilos `barras`, `espectro` y `cuerdas`, ritmo y patrones por letra. |
| `Controles.jsx` | Botones de pausa y sonido del vídeo de fondo, burbuja "Toca aquí para escucharme" y burbujas al pasar el ratón. |
| `Lanzamiento.jsx` | Sección "No Queda Nada · Muy pronto" con reels de Instagram. |
| `Bio.jsx` | Cifras, biografía con "Leer la historia completa", botones de contratación y tarjeta del EP. |
| `Gallery.jsx` | Galería de 8 vídeos de YouTube; el reproductor solo carga al pulsar. |
| `Momentos.jsx` | Carrusel de vídeos verticales con pestañas YouTube Shorts / TikTok. |
| `Icons.jsx` | Iconos SVG de redes y pagos. |
| `reveal.js` | Animaciones de entrada al hacer scroll (respeta "reducir movimiento"). |
| `track.js` | Envía cada clic a Google Analytics como evento `clic`. |
| `contacto.js` | Enlaces de WhatsApp con mensaje prellenado. |

Las miniaturas de TikTok se guardan en `public/momentos/`, porque las de TikTok caducan.

## 🎨 Dirección de arte
*   **Base "Stage Lighting Luxury":** fondo oscuro, vídeo del videoclip detrás, textura de ruido, luces de escenario magenta y cian, acento **ámbar** (`#E58E26`).
*   **Estética "No Queda Nada"** (portada y lanzamiento): cursiva cromada **Exo 2**, luces **cian** (`#2fd3ff`) y **naranja** (`#ff7a1a`), destellos horizontales.
*   **Movimiento:** lento y elegante, con ritmo musical; el hover tiene *groove*. Con "reducir movimiento" se desactiva.

## ✏️ Cómo actualizar contenidos
*   **Biografía, cifras y EP:** `src/Bio.jsx`.
*   **Vídeos:** `src/Gallery.jsx` y `src/Momentos.jsx`. Para TikTok, guardar la miniatura como `public/momentos/tt-<id>.jpg`.
*   **Reels del lanzamiento:** `src/Lanzamiento.jsx`, con el código de la URL del reel.
*   **Redes y servicios:** `SOCIALS` y `SERVICIOS` en `src/App.jsx`.
*   **Estilo del título:** `MODOS` en `src/Titulo.jsx`. Hoy está en prueba con los tres estilos en bucle.

## 📊 Medición
Los clics se envían a Google Analytics como evento `clic` con `etiqueta`, `destino` y `zona`. Para verlos por botón, crear esas dimensiones personalizadas en Analytics. Los clics dentro de los reproductores de YouTube, Spotify, Instagram o TikTok no se registran.

## 📦 Desarrollo local
1.  `npm install`
2.  `npm run dev`
3.  `npm run build` para generar la versión de producción.

## 🔗 Enlaces
*   **Instagram:** [@eddycamusic](https://www.instagram.com/eddycamusic/)
*   **TikTok:** [@eddycamusic](https://www.tiktok.com/@eddycamusic)
*   **Facebook:** [Eddy Castaño Music](https://www.facebook.com/eddycamusic/)
*   **YouTube:** [Canal oficial](https://www.youtube.com/@EDDYMUSICA)
*   **Spotify:** [Eddy Castaño](https://open.spotify.com/artist/6c14Cph5lRro0lzSOiQGTS)
*   **SoundCloud:** [Eddy Castaño](https://soundcloud.com/eddycastano)
*   **WhatsApp (booking):** +57 317 4937982
*   **Email:** eddycamusic1@gmail.com

## 💛 Apoya al Artista
Al final de la web: PayPal ([paypal.me/eddycamusic](https://paypal.me/eddycamusic)), DolarApp (copia el cashtag) y transferencia (copia el IBAN).

## 🔒 Documentos internos
El repositorio es **público**. Los informes, la auditoría, el guion de Luna y los mensajes para Eddy se quedan solo en local (ver `.gitignore`). No subir códigos de invitación ni datos privados.

---
*Diseño y desarrollo: [danisid.com](https://danisid.com) · Maison Quintessence.*
