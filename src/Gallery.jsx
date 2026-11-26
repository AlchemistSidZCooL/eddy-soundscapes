import { useState } from 'react'

// Selección del canal @EDDYMUSICA (revisado el 2026-11-26): estreno, directo reciente y los más vistos.
const VIDEOS = [
  { id: 'V2aTjthmw7M', titulo: 'Me Tienes Mal', tipo: 'Videoclip oficial · 2026' },
  { id: 'T0CAnod7m-Q', titulo: 'Me Tienes Mal', tipo: 'En directo · Plaza de Bolívar, Manizales' },
  { id: 'AWJFq-pVeGs', titulo: 'Me Tienes Mal', tipo: 'Lyric video' },
  { id: 'NU0LwJJ3ymI', titulo: 'Paraíso Travel', tipo: 'Versión de Fonseca' },
  { id: 'nGAxEJHXCOQ', titulo: 'Estaré esperándote', tipo: 'Canción' },
  { id: 'qp9mso7-TIE', titulo: 'Pretendo', tipo: 'Canción' },
  { id: 'mvRvINeK-pc', titulo: 'Paraíso', tipo: 'Canción' },
  { id: 'rAaXIxU1M3o', titulo: 'Caminos Paralelos', tipo: 'Álbum completo' },
]

const miniatura = (id, calidad = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${calidad}.jpg`

export default function Gallery({ onPlay }) {
  const [actual, setActual] = useState(VIDEOS[0])
  const [reproduciendo, setReproduciendo] = useState(false)

  const reproducir = (video) => {
    setActual(video)
    setReproduciendo(true)
    onPlay?.()
  }

  const nombre = (v) => `${v.titulo} (${v.tipo})`

  return (
    <div className="gallery">
      <h3 className="gallery-title">{actual.titulo} <span>| {actual.tipo}</span></h3>
      <div className="gallery-player">
        {reproduciendo ? (
          <iframe key={actual.id} src={`https://www.youtube.com/embed/${actual.id}?autoplay=1&rel=0&iv_load_policy=3`} title={nombre(actual)} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" onClick={() => reproducir(actual)} aria-label={`Reproducir ${nombre(actual)}`} data-track={`video: ${nombre(actual)}`} style={{ backgroundImage: `url(${miniatura(actual.id, 'maxresdefault')})` }}>
            <span className="gallery-play">▶</span>
          </button>
        )}
      </div>
      <div className="gallery-grid">
        {VIDEOS.map((v) => (
          <button type="button" key={v.id} className={v.id === actual.id ? 'on' : ''} onClick={() => reproducir(v)} data-track={`video: ${nombre(v)}`}>
            <img src={miniatura(v.id)} alt="" loading="lazy" />
            <strong>{v.titulo}</strong>
            <small>{v.tipo}</small>
          </button>
        ))}
      </div>
    </div>
  )
}
