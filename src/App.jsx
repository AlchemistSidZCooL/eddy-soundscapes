import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import Icon from './Icons'
import Gallery from './Gallery'
import trackClicks from './track'
import Bio from './Bio'
import Lanzamiento from './Lanzamiento'
import Momentos from './Momentos'
import Portada from './Portada'
import Controles from './Controles'
import revealOnScroll from './reveal'
import { whatsapp } from './contacto'

const SOCIALS = [
  { name: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/eddycamusic/' },
  { name: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/eddycamusic/' },
  { name: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@eddycamusic' },
  { name: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@EDDYMUSICA' },
  { name: 'spotify', label: 'Spotify', url: 'https://open.spotify.com/artist/6c14Cph5lRro0lzSOiQGTS' },
  { name: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/eddycastano' },
]

const SERVICIOS = [
  { titulo: 'Eventos Privados', texto: 'Sesiones acústicas exclusivas para terrazas, inauguraciones y eventos VIP.', boton: 'Reservar fecha', mensaje: 'Hola Eddy, vengo de tu web y quiero cotizar tu música para un evento.' },
  { titulo: 'Clases Privadas', texto: 'Aprende guitarra y composición con un cantautor y músico de sesión. (Presencial/Online)', boton: 'Pedir clases', mensaje: 'Hola Eddy, vengo de tu web y me interesan las clases de guitarra y composición.' },
  { titulo: 'Producción', texto: 'Grabación de guitarras y arreglos para proyectos musicales y de estudio.', boton: 'Hablar de mi proyecto', mensaje: 'Hola Eddy, vengo de tu web y quiero hablar de un proyecto de producción musical.' },
]

function App() {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [listo, setListo] = useState(false);
  const playerRef = useRef(null);

  useEffect(() => trackClicks(), []);
  useEffect(() => revealOnScroll(), []);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      
      window.onYouTubeIframeAPIReady = () => {
        playerRef.current = new window.YT.Player('yt-player-bg', {
          videoId: 'V2aTjthmw7M',
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            showinfo: 0,
            rel: 0,
            modestbranding: 1,
            loop: 1,
            playlist: 'V2aTjthmw7M',
            cc_load_policy: 3,
            iv_load_policy: 3
          },
          events: {
            onReady: (event) => {
              setListo(true);
              event.target.playVideo();
              setTimeout(() => {
                try {
                  event.target.unloadModule("captions");
                  event.target.unloadModule("cc");
                } catch (err) {}
              }, 1000);
            }
          }
        });
      };
    }
  }, []);

  const togglePlay = () => {
    if (playerRef.current && typeof playerRef.current.pauseVideo === 'function') {
      if (playing) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
      setPlaying(!playing);
    }
  };

  const toggleMute = () => {
    if (playerRef.current && typeof playerRef.current.unMute === 'function') {
      if (muted) {
        playerRef.current.unMute();
        playerRef.current.playVideo();
        setPlaying(true);
      } else {
        playerRef.current.mute();
      }
      setMuted(!muted);
    }
  };

  // Si el fondo tiene sonido, se silencia al reproducir un vídeo de la galería.
  const silenciarFondo = () => {
    playerRef.current?.mute?.();
    setMuted(true);
  };

  return (
    <>
      <div className="video-background">
        <div id="yt-player-bg" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', minWidth: '100vw', minHeight: '56.25vw', width: '177.77vh', height: '100vh', pointerEvents: 'none', opacity: 0.3 }}></div>
      </div>
      <div className="noise-overlay"></div>
      <nav className="navbar fade-in">
          <div className="logo" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>E.C</div>
          
          <Controles listo={listo} playing={playing} muted={muted} onPlay={togglePlay} onSound={toggleMute} />

          <a href="https://wa.me/573174937982?text=Hola%20Eddy,%20vengo%20de%20tu%20web%20y%20me%20interesa%20contactarte%20para..." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Contactar</a>
      </nav>

      <Portada redes={SOCIALS.filter(({ name }) => ['instagram', 'facebook', 'tiktok', 'soundcloud'].includes(name))} />

      <main>
          <Lanzamiento />

          <section id="artista" className="about-section">
              <div className="container">
                  <h2 className="section-title">El Artista</h2>
                  <Bio />
              </div>
          </section>

          <section id="escucha" className="discography-section">
              <div className="container">
                  <h2 className="section-title">Escucha</h2>
                  <Gallery onPlay={silenciarFondo} />

                  <Momentos onPlay={silenciarFondo} />

                  {/* Channel Link and Streaming Platforms Links */}
                  <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                      <a href="https://www.youtube.com/@EDDYMUSICA" target="_blank" rel="noreferrer" style={{ display: 'inline-block', fontSize: '0.9rem', color: 'var(--accent)', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 'bold' }}>▶ Suscribirse al Canal Oficial</a>
                  </div>
                  <div className="streaming-links" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                      <a href="https://open.spotify.com/artist/6c14Cph5lRro0lzSOiQGTS" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '50px' }}>
                          🎧 Abrir en Spotify
                      </a>
                      <a href="https://music.apple.com/co/artist/eddy-casta%C3%B1o/1837016024" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '50px' }}>
                          🎵 Apple Music
                      </a>
                      <a href="https://www.youtube.com/@EDDYMUSICA" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', borderRadius: '50px' }}>
                          ▶ YouTube
                      </a>
                  </div>

                  {/* Spotify Embed */}
                  <div className="spotify-embed-container" style={{ marginTop: '4rem', maxWidth: '900px', margin: '4rem auto 0 auto' }}>
                      <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)', marginBottom: '1.5rem', fontSize: '1.5rem', textAlign: 'center' }}>
                          Discografía Oficial <span style={{ color: '#1DB954' }}>| Spotify</span>
                      </h3>
                      <div style={{ boxShadow: '0 10px 40px rgba(29, 185, 84, 0.1)', borderRadius: '12px' }}>
                          <iframe data-testid="embed-iframe" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/artist/6c14Cph5lRro0lzSOiQGTS?utm_source=generator" width="100%" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                      </div>
                  </div>
              </div>
          </section>

          {/* Secciones de Lives y Covers ocultas temporalmente para limpiar el diseño y hacer la web más compacta y premium */}
          
          <section className="repertoire-section">
              <div className="container">
                  <h2 className="section-title">Servicios & Booking</h2>
                  <ul className="repertoire-list">
                      {SERVICIOS.map(({ titulo, texto, boton, mensaje }) => (
                          <li key={titulo}>
                              <h3>{titulo}</h3>
                              <p>{texto}</p>
                              <a className="card-cta" href={whatsapp(mensaje)} target="_blank" rel="noreferrer" data-track={`servicio: ${titulo}`}>{boton} →</a>
                          </li>
                      ))}
                  </ul>
              </div>
          </section>

          <section className="cta-section">
              <div className="container">
                  <h2 className="section-title">Conecta</h2>
                  <p className="cta-hook">¿Tienes un evento en mente? <strong>Hagamos que suene.</strong></p>
                  <div className="cta-buttons" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                      <a href="https://wa.me/573174937982?text=Hola%20Eddy,%20vengo%20de%20tu%20web%20y%20me%20interesa%20contactarte%20para..." target="_blank" rel="noreferrer" className="btn btn-primary btn-glow">Contratación</a>
                      <a href="mailto:eddycamusic1@gmail.com" target="_blank" rel="noreferrer" className="btn btn-secondary">Email</a>
                  </div>

                  <h3 className="cta-subtitle">Apoya al Artista</h3>
                  <p className="cta-note">Si te gusta mi música, puedes apoyarme con un aporte.</p>
                  <div className="cta-buttons" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                      <a href="https://paypal.me/eddycamusic" target="_blank" rel="noreferrer" className="btn btn-secondary btn-icon"><Icon name="paypal" />PayPal</a>
                      <a href="#" className="btn btn-secondary btn-icon" onClick={(e) => {
                          e.preventDefault();
                          navigator.clipboard.writeText('$eddy22');
                          alert('¡Cashtag $eddy22 copiado al portapapeles! Abre tu DolarApp y pégalo para enviarle apoyo.');
                      }}><Icon name="dolar" />DolarApp</a>
                      <a href="#" className="btn btn-secondary btn-icon" onClick={(e) => {
                          e.preventDefault();
                          navigator.clipboard.writeText('LU084080000029624948');
                          alert('¡IBAN copiado al portapapeles!\n\nPara hacer la transferencia ingresa estos datos:\nBeneficiario: Bridge Building Sp. Z.o.o.\nIBAN: LU08 4080 0000 2962 4948');
                      }}><Icon name="transfer" />Transferencia</a>
                  </div>

                  <h3 className="cta-subtitle">Sígueme</h3>
                  <div className="social-row">
                      {SOCIALS.map(({ name, label, url }) => (
                          <a key={name} href={url} target="_blank" rel="noreferrer"><Icon name={name} size={24} /><span>{label}</span></a>
                      ))}
                  </div>
              </div>
          </section>
      </main>

      <footer className="footer">
          <div className="container">
              <div className="credito">
                  <p className="credito-kicker">¿Quieres una web así para tu proyecto?</p>
                  <p className="credito-firma">
                      Diseñado por <a href="https://danisid.com" target="_blank" rel="noreferrer" className="credito-marca">danisid.com</a>
                      <span className="credito-sep" aria-hidden="true">|</span>
                      <a href="https://maison-quintessence.netlify.app/" target="_blank" rel="noreferrer" className="neon-text-link">Maison Quintessence</a>
                  </p>
                  <div className="credito-botones">
                      <a href="https://wa.me/34641868620?text=Hola,%20vengo%20de%20ver%20el%20portafolio%20de%20Eddy%20Castaño%20y%20me%20gustaría%20cotizar%20un%20proyecto%20web." target="_blank" rel="noreferrer" className="credito-btn credito-btn-wa" data-track="credito: whatsapp">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>
                          WhatsApp
                      </a>
                      <a href="mailto:garciadanielsid@gmail.com?subject=Cotización%20Proyecto%20Web" target="_blank" rel="noreferrer" className="credito-btn" data-track="credito: email">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>
                          Email
                      </a>
                  </div>
              </div>
              <p className="copyright">&copy; {new Date().getFullYear()} Eddy Castaño</p>
          </div>
      </footer>
    </>
  );
}

export default App;
