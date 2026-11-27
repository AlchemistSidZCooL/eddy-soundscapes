import Icon from './Icons'
import Titulo from './Titulo'

const OFICIOS = ['Cantautor', 'Compositor', 'Live Performer']

export default function Portada({ redes }) {
  // Un foco de escenario sigue al ratón y el nombre se inclina apenas hacia él.
  const seguir = (e) => {
    if (e.pointerType !== 'mouse') return
    const portada = e.currentTarget
    const r = portada.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    portada.style.setProperty('--x', `${x}px`)
    portada.style.setProperty('--y', `${y}px`)
    portada.style.setProperty('--dx', (x / r.width - 0.5).toFixed(3))
    portada.style.setProperty('--dy', (y / r.height - 0.5).toFixed(3))
  }

  return (
    <header className="hero" onPointerMove={seguir}>
      <div className="foco-raton" aria-hidden="true" />
      <div className="hero-content">
        <Titulo />

        <div className="linea" aria-hidden="true" />

        <p className="subtitle">
          {OFICIOS.map((oficio) => <span key={oficio}>{oficio}</span>)}
        </p>

        <div className="hero-acciones">
          <a className="btn btn-video" href="https://www.youtube.com/watch?v=V2aTjthmw7M" target="_blank" rel="noreferrer">
            <span className="btn-video-icono" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg></span>
            Ver nuevo videoclip
          </a>
          <a className="btn btn-contacto" href="mailto:eddycamusic1@gmail.com">Contacto</a>
        </div>

        <nav className="hero-redes" aria-label="Redes sociales">
          {redes.map(({ name, label, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" data-track={`portada: ${label}`}>
              <span><Icon name={name} size={22} /></span>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <a className="scroll-indicator" href="#artista">
        <span>Descubre</span>
        <div className="line"></div>
      </a>
    </header>
  )
}
