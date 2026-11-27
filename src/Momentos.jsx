import { useState } from 'react'

// Vídeos verticales recientes, revisados el 2026-11-27.
const FUENTES = {
  youtube: {
    nombre: 'YouTube Shorts',
    player: (id) => `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
    miniatura: (id) => `https://i.ytimg.com/vi/${id}/oardefault.jpg`,
    perfil: 'https://www.youtube.com/@EDDYMUSICA/shorts',
    videos: [
      { id: '5uMPUALl_fA', titulo: 'No Queda Nada', nota: 'Muy pronto' },
      { id: 'sVolSrXmbWk', titulo: 'No Queda Nada', nota: 'La portada' },
      { id: 'S8_SQimVOm0', titulo: 'Entre tomas', nota: 'En el estudio' },
      { id: 'L-DMwe-TwIc', titulo: 'Nuevo sonido', nota: 'Electropop' },
      { id: 'AtKrZbfsYyc', titulo: 'Blanco y negro', nota: 'Adelanto' },
      { id: '9jYZtB7aD88', titulo: 'Noche de amores rotos', nota: 'En directo' },
      { id: 'LGES6gAqkMg', titulo: 'En vivo', nota: 'Agosto 2026' },
      { id: 'QENM2xPsiVE', titulo: 'Verano 2026', nota: 'España' },
    ],
  },
  tiktok: {
    nombre: 'TikTok',
    player: (id) => `https://www.tiktok.com/player/v1/${id}?autoplay=1&music_info=0&description=0&rel=0`,
    // Miniaturas guardadas en public/momentos (las de TikTok caducan).
    miniatura: (id) => `/momentos/tt-${id}.jpg`,
    perfil: 'https://www.tiktok.com/@eddycamusic',
    videos: [
      { id: '7711884159161011464', titulo: 'Últimos detalles', nota: 'No Queda Nada' },
      { id: '7711104178919181576', titulo: 'Blanco y negro', nota: 'Adelanto' },
      { id: '7709933979297828097', titulo: 'Entre tomas', nota: 'Hace un año' },
      { id: '7709559569005006098', titulo: 'Se viene nueva canción', nota: 'Muy pronto' },
      { id: '7706365799778356498', titulo: 'Nuevo sonido', nota: 'Electropop' },
      { id: '7704434001532144904', titulo: 'Nueva música', nota: 'Electropop' },
      { id: '7701396720302771474', titulo: 'Muy pronto', nota: 'Nuevo lanzamiento' },
      { id: '7702162711945301255', titulo: 'Baterista por un día', nota: 'Detrás de cámaras' },
      { id: '7701826560864570642', titulo: 'Hoy', nota: 'Versión de Gian Marco' },
      { id: '7701475070274751752', titulo: 'En presentación', nota: 'En vivo' },
      { id: '7696252943934295303', titulo: 'La fuerza que me ató a ti', nota: 'Acústico' },
      { id: '7695847385456545032', titulo: 'Vuelve', nota: 'Versión de Ricky Martin' },
    ],
  },
}

export default function Momentos({ onPlay }) {
  const [fuente, setFuente] = useState('youtube')
  const [activo, setActivo] = useState(null)
  const { nombre, player, miniatura, perfil, videos } = FUENTES[fuente]

  const reproducir = (id) => {
    setActivo(id)
    onPlay?.()
  }

  const cambiar = (clave) => {
    setFuente(clave)
    setActivo(null)
  }

  return (
    <div className="momentos">
      <h3 className="gallery-title">Momentos <span>| Reels y vídeos cortos</span></h3>
      <div className="momentos-pestanas" role="tablist" aria-label="Plataforma">
        {Object.entries(FUENTES).map(([clave, f]) => (
          <button key={clave} type="button" role="tab" aria-selected={fuente === clave} className={fuente === clave ? 'on' : ''} onClick={() => cambiar(clave)}>{f.nombre}</button>
        ))}
      </div>
      <div className="momentos-fila" key={fuente}>
        {videos.map(({ id, titulo, nota }) => (
          <div key={id} className="momento">
            {activo === id ? (
              <iframe src={player(id)} title={`${titulo} (${nota})`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <button type="button" onClick={() => reproducir(id)} data-track={`momento ${fuente}: ${titulo} (${nota})`} aria-label={`Reproducir ${titulo} (${nota}) de ${nombre}`}>
                <img src={miniatura(id)} alt="" loading="lazy" />
                <span className="momento-play" aria-hidden="true">▶</span>
                <span className="momento-texto"><strong>{titulo}</strong>{nota}</span>
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="momentos-enlaces">
        <a href={perfil} target="_blank" rel="noreferrer">Ver todo en {nombre} →</a>
        <a href="https://www.instagram.com/eddycamusic/" target="_blank" rel="noreferrer">Más en Instagram →</a>
      </div>
    </div>
  )
}
