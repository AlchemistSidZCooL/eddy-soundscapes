// Expectativa del próximo sencillo, con la estética de su portada (cromo, luces cian y naranja).
const REELS = [
  { codigo: 'DgDthNVz0YH', texto: 'Hay historias que comienzan en blanco y negro… hasta que las emociones lo cambian todo.' },
  { codigo: 'DgJINZVxZtW', texto: 'Afinando los últimos detalles, cuidando cada sonido y disfrutando el proceso.' },
]

export default function Lanzamiento() {
  return (
    <section id="lanzamiento" className="lanzamiento">
      <div className="container">
        <p className="lanz-kicker"><span className="lanz-punto" aria-hidden="true" />Nuevo sencillo · Muy pronto</p>
        <div className="lanz-titulo-marco">
          <h2 className="lanz-titulo">No Queda Nada</h2>
        </div>
        <p className="lanz-texto">
          La nueva canción de Eddy, del EP que explora el electropop y el funk sin perder la guitarra.
          Estreno previsto para <strong>finales de 2026</strong>.
        </p>

        <div className="lanz-reels">
          {REELS.map(({ codigo, texto }) => (
            <figure key={codigo} className="lanz-reel">
              <iframe src={`https://www.instagram.com/reel/${codigo}/embed/`} title={`Reel de Instagram: ${texto}`} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" />
              <figcaption>{texto}</figcaption>
            </figure>
          ))}
        </div>

        <div className="lanz-acciones">
          <a className="btn lanz-btn" href="https://open.spotify.com/artist/6c14Cph5lRro0lzSOiQGTS" target="_blank" rel="noreferrer" data-track="lanzamiento: spotify">Síguelo en Spotify para el estreno</a>
          <a className="btn lanz-btn lanz-btn-sec" href="https://www.instagram.com/eddycamusic/" target="_blank" rel="noreferrer" data-track="lanzamiento: instagram">Ver más en Instagram</a>
        </div>
      </div>
    </section>
  )
}
