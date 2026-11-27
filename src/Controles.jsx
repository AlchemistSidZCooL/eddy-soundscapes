import { useEffect, useState } from 'react'

const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

// Pausa/reproducción y sonido del vídeo de fondo, con una burbuja que invita a escuchar.
export default function Controles({ listo, playing, muted, onPlay, onSound }) {
  const [cerrada, setCerrada] = useState(false)
  const burbuja = listo && muted && !cerrada

  useEffect(() => {
    // La burbuja se retira sola cuando la persona ya está leyendo más abajo.
    const alBajar = () => { if (window.scrollY > window.innerHeight * 0.6) setCerrada(true) }
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  const sonido = () => {
    setCerrada(true)
    onSound()
  }

  return (
    <div className={burbuja ? 'controles con-burbuja' : 'controles'}>
      <button type="button" className="control" onClick={onPlay} aria-label={playing ? 'Pausar el vídeo' : 'Reproducir el vídeo'} data-tip={playing ? 'Pausar vídeo' : 'Reproducir vídeo'}>
        <Svg>
          {playing
            ? <path d="M9 6v12M15 6v12" strokeWidth="2.6" />
            : <path d="M8 5.5v13l11-6.5z" fill="currentColor" />}
        </Svg>
      </button>
      <button type="button" className={muted ? 'control' : 'control sonando'} onClick={sonido} aria-label={muted ? 'Activar sonido' : 'Silenciar'} data-tip={muted ? 'Toca para escucharme' : 'Silenciar'}>
        {muted ? (
          <Svg><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" /><path d="m16 9.5 5 5m0-5-5 5" /></Svg>
        ) : (
          <span className="ecualizador" aria-hidden="true"><i /><i /><i /><i /></span>
        )}
      </button>
      {burbuja && (
        <div className="burbuja">
          <button type="button" className="burbuja-texto" onClick={sonido} data-track="burbuja: escuchar">
            <span className="ecualizador" aria-hidden="true"><i /><i /><i /><i /></span>
            Toca aquí para escucharme
          </button>
          <button type="button" className="burbuja-cerrar" onClick={() => setCerrada(true)} aria-label="Cerrar aviso">×</button>
        </div>
      )}
    </div>
  )
}
