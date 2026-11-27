# Changelog

All notable changes to this project will be documented in this file.

## [1.7.1] - 2026-11-27

### Mantenimiento
- `.gitignore`: los documentos internos (informes, auditoría, guion y mensajes para Eddy) ya no se suben, porque el repositorio es público.
- README y PENDIENTES actualizados.

## [1.7.0] - 2026-11-27 (publicado, commit `4b9dd94`)

### Idea de diseño
La web "suena" y adopta la estética del nuevo sencillo *No Queda Nada*: letra cursiva cromada, luces cian y naranja, ambiente nocturno y electropop. El nombre se forma letra a letra con un ritmo sincopado, como un *groove* de funk, y termina con un golpe final al unísono. Se mantienen el vídeo de fondo y el ámbar como acento del resto de la web. Daniel prefiere animaciones lentas y elegantes, sin rebotes.

### Añadido (Added)
- **Portada:** el nombre en Exo 2 cursiva se forma con tres estilos que se turnan cada 8,5 s (*Barras*, *Espectro* y *Cuerdas*, ver "En prueba"); línea cian-blanco-naranja que se traza y un destello la recorre; foco que sigue al ratón; luces magenta y cian; botón del videoclip sutil (cristal con punto rojo); botón de contacto; redes en círculos con onda expansiva. Se descartaron por el camino la entrada con rebote, el título de cine palabra a palabra, la cuerda que vibraba y las primeras versiones de *Trazo*, *Espectro* y *Cuerdas*.
- **Hover musical:** ondas de sonido bajo los enlaces, destello y rebote en botones, ecos en el botón de reproducir.
- **Sonido:** iconos nuevos de pausa y sonido, ecualizador cuando suena, burbuja "Toca aquí para escucharme" y burbujas al pasar el ratón por pausa y sonido.
- **Ganchos y llamadas a la acción:** cifras (25+ años, 3 países, 4 formatos), palabras clave destacadas, botones "Contratar a Eddy" y "Escuchar su música", tarjeta del nuevo EP, un botón de WhatsApp por servicio y frase en "Conecta".
- **Animaciones de scroll:** entrada en cascada, línea bajo los títulos, subrayado de palabras clave y barra de progreso (en navegadores compatibles).

### Cambiado (Changed)
- **Biografía:** nuevo texto entregado por Eddy; se muestran tres párrafos y "Leer la historia completa". En móvil la foto va antes del texto.
- **Legibilidad:** texto más claro y con sombra sobre el vídeo de fondo.

- **Pie:** crédito "Diseñado por danisid.com" destacado en una tarjeta, con botones de WhatsApp y Email.

### Añadido (Added) — estética de "No Queda Nada"
- **Sección de lanzamiento "No Queda Nada · Muy pronto"** tras la portada: título cromado en cursiva con luces cian y naranja (inspirado en la portada del sencillo), destello animado, estreno previsto para finales de 2026, dos reels de Instagram (22 y 24 de noviembre) y botones a Spotify e Instagram.
- **Momentos:** fila deslizable con 8 vídeos verticales recientes (YouTube Shorts); el reproductor solo carga al pulsar. Enlaces a TikTok e Instagram.
- **Portada:** el nombre usa la tipografía Exo 2 en cursiva; las barras toman un tono de cian a naranja de izquierda a derecha y terminan en blanco cromado con halo de color. La línea bajo el nombre pasa a cian, blanco y naranja.

### En prueba (sin decidir)
- **Título principal, tres estilos que se turnan cada 8,5 s** (sin etiqueta) para elegir uno. Los tres comparten la entrada sincopada letra a letra, un patrón propio por letra, el tono de cian a naranja de izquierda a derecha y el mismo golpe final en que todas las letras pasan a blanco al unísono:
  - *Barras:* 12 franjas verticales finas por letra que suben y bajan como un ecualizador.
  - *Espectro:* columnas de LED de un analizador de espectro que suben a saltos.
  - *Cuerdas:* 12 cuerdas horizontales por letra que entran pulsadas desde los lados, alternando, y vibran hasta quedarse quietas.
- Al pasar el ratón, la letra se vuelve a formar.
- Descartadas tras verlas: las primeras versiones de *Trazo*, *Espectro* y *Cuerdas* (demasiado básicas).

### Añadido (Added) — Momentos
- Pestañas **YouTube Shorts / TikTok**: 12 vídeos recientes de TikTok con el reproductor oficial, que carga solo al pulsar. Sus miniaturas se guardan en `public/momentos/` porque las de TikTok caducan.

### Accesibilidad
- Con "reducir movimiento" activado se desactivan las animaciones.

## [1.6.0] - 2026-11-26

### Añadido (Added)
- **Galería de vídeos:** 8 vídeos del canal @EDDYMUSICA con miniaturas; el reproductor solo carga al pulsar.
- **Medición de clics:** evento `clic` en Google Analytics para enlaces y botones (etiqueta, destino y zona), sin correos ni texto de los mensajes.

### Cambiado (Changed)
- **Biografía:** trayectoria completa unida al texto anterior. Eddy ya no figura como establecido en España: vive entre Manizales y Bogotá tras tres meses tocando en España.

### Corregido (Fixed)
- La tilde de la Ñ de "CASTAÑO" ya no se monta sobre "EDDY".
- Se retiran los títulos erróneos "Último Lanzamiento" (era el lyric video) y "En Directo" (era el álbum completo).

## [1.5.0] - 2026-11-26

### Añadido (Added)
- **Apoya al Artista:** PayPal, DolarApp y Transferencia agrupados bajo su propio título, con iconos.
- **Redes al final:** fila de iconos (Instagram, Facebook, TikTok, YouTube, Spotify, SoundCloud) después de "Conecta".

## [1.4.0] - 2026-11-25

### Añadido (Added)
- **TikTok:** enlace con icono al perfil oficial (@eddycamusic) en la cabecera y README.
- **WhatsApp:** botones de contacto y contratación apuntan al número colombiano +57 317 4937982.

### Eliminado (Removed)
- **Número de España:** retirado de la web; ya no pertenece al artista.

## [1.3.1] - 2026-08-11

### Añadido (Added)
- **Apoyo económico:** botones de PayPal, DolarApp (copia el cashtag) y Transferencia (copia el IBAN). Entrada registrada a posteriori a partir del historial de git.

## [1.3.0] - 2026-08-09

### Añadido (Added)
- **Controles de Audio Interactivos:** Integrados botones funcionales (Play/Pausa y Sonido) en la barra de navegación para controlar la música de fondo.
- **Dashboard de Promoción (`copys_promocion_eddy.html`):** Panel HTML independiente con diseño premium *Glassmorphism* y grid 3x3. Segmentado en copys personalizados para Amigas, Parceros, Industria, Grupos Colombianos, Historias y Feed, con botones de copiar al portapapeles y links automáticos listos para compartir.

### Cambiado (Mejoras UI/UX)
- **Motor de Video Nativo:** Migración de `react-player` (que causaba conflictos con Vite/React 19) a una implementación nativa de la API Iframe de YouTube, garantizando estabilidad total.
- **Refinamiento Visual:** Reducción del padding global (de 8rem a 4rem) en las secciones principales de `index.css` para lograr un diseño más compacto, directo y "luxury".
- **Enlaces de Streaming:** Añadido el canal de YouTube de Eddy (@EDDYMUSICA) al bloque de links directos.

### Eliminado (Removed)
- **Limpieza de Layout:** Eliminadas las secciones temporales "Lives" y "Covers" en `App.jsx` para focalizar la experiencia web 100% en el lanzamiento actual ("Me Tienes Mal").

## [1.2.0] - 2026-08-06

### Añadido (Added)
- **Visualizador de Frecuencias Dinámico (`visor_onda.html`):** Desarrollo desde cero de una herramienta gráfica usando la Web Audio API que renderiza un oscilograma de cascada y horizontal panorámico, con soporte completo para analizar picos y rango dinámico (loudness).
- **Controles de Análisis:** Integración de "Zoom Vertical" (Amplitud de onda) y "Zoom Horizontal" (Resolución Temporal) combinados con "Auto-scroll inteligente" que rastrea el *playhead* en directo.
- **Mastering Console (Concept):** Creado borrador arquitectónico (`concepto_mastering_console.md`) para el desarrollo en futuras sesiones de un *glue compressor* y EQ web a medida estilo IK Multimedia Lurssen.
- **Inicialización de Proyecto Adjunto:** Creada estructura base y `README.md` en `/01_Proyectos_Activos/Edgar_Furgonetas_Seguridad/` para las nuevas vías de negocio logístico/seguridad.

## [1.1.1] - 2026-08-05

### Mantenimiento y Recuperación (Maintenance & Recovery)
- **Auditoría de Sistema:** Tras una caída inesperada del sistema, se revisaron los logs (`journalctl`) determinando un apagado/reinicio limpio (sin `kernel panics` ni sobrecalentamiento crítico).
- **Estabilización de Entorno:** Recuperación exitosa del espacio de trabajo del "Proyecto Eddy Soundscapes" y validación del `visor_letras.html` y script `generar_visor_letras.py` generados previamente con la IA.

## [1.1.0] - 2026-08-04

### Añadido (Added)
- **Nuevas Secciones (App.jsx):** Integración de los contenedores para "Eddy Lives" (directos) y "Eddy Covers" (versiones acústicas), a la espera de los videos oficiales.
- **Respaldo de Catálogo:** Migración de 34 maquetas y canciones inéditas desde disco externo a `/canciones_antiguas/`.
- **Inteligencia Artificial:** Transcripción completa de las 34 canciones utilizando el modelo Whisper y generación de un `visor_letras.html` estático para revisión.
- **Biografía Actualizada:** Redacción y corrección de la biografía oficial de 2026 (incluyendo estancia en Panamá, Bogotá, lanzamiento del videoclip de *Me Tienes Mal* en Valencia y traslado definitivo a España).

## [1.0.0] - 2026-06-19

### Añadido (Added)
- **Arquitectura Base:** Migración completa de Vanilla HTML/JS/CSS a **React 18 + Vite** para escalabilidad y mantenibilidad.
- **Redes Sociales:** Integración de enlaces directos a Instagram, Facebook, SoundCloud y Correo Electrónico (`eddycamusic1@gmail.com`).
- **Reproductor Spotify:** Implementación del iframe oficial del perfil de Spotify (`ID: 6c14Cph5lRro0lzSOiQGTS`).
- **Sección Multimedia en Grid:** Dos reproductores de YouTube ("Me Tienes Mal" oficial y la versión Acústica en vivo) en una cuadrícula (grid) adaptativa (Side-by-side en Desktop).
- **Foto Oficial:** Foto de perfil extraída e inyectada en el directorio `/src/assets/eddy-profile.jpg` para renderización optimizada en la sección de biografía.
- **SEO & Open Graph:** Inyección de metaetiquetas en `index.html` para previsualizaciones premium al compartir el enlace en WhatsApp/Redes Sociales.
- **Despliegue CI/CD:** Vinculación exitosa del repositorio GitHub (`AlchemistSidZCool/eddy-soundscapes`) con Netlify.

### Correcciones (Fixed)
- **UI Móvil (Hotfix):** 
  - Ajuste de la cuadrícula multimedia (`.music-grid`) para escalar correctamente en dispositivos < 400px de ancho.
  - Corrección de desbordamiento de fuentes en `h1` y títulos de sección en resoluciones móviles.
  - Ajuste de los botones del CTA (ancho 100% en el cuerpo, pero compacto en la barra de navegación para evitar superposiciones con el logotipo).

### Cambiado (Changed)
- **Estilos Globales (CSS):** Implementación de la paleta de colores "Stage Lighting Luxury" basada en el estudio visual oficial del artista (luces magenta/cyan sobre fondo negro profundo con acentos en madera/ámbar de guitarra).
- **Navbar:** Corregido el espaciado y aplicado el efecto *Glassmorphism* y fijación en el top (sticky header) que se había perdido durante la migración a React.
- **Botones Musicales:** Actualizados los enlaces directos a las plataformas (ahora apuntan a la URL real de Apple Music).

### Eliminado (Removed)
- **Archivos Legacy:** `legacy_html` contiene la vieja maquetación en crudo para fines de archivo.

---
*Este changelog es mantenido por Maison Quintessence.*
