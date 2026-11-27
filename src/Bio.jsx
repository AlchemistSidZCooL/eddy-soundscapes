import { useState } from 'react'
import eddyProfile from './assets/eddy-profile.jpg'
import { whatsapp } from './contacto'

const CIFRAS = [
  ['25+', 'años de trayectoria'],
  ['3', 'países: Colombia, Panamá y España'],
  ['4', 'formatos: solista, dúo, trío y banda'],
]

export default function Bio() {
  const [abierta, setAbierta] = useState(false)

  return (
    <>
      <ul className="stats">
        {CIFRAS.map(([cifra, texto]) => (
          <li key={texto}><span>{cifra}</span>{texto}</li>
        ))}
      </ul>

      <div className="bio-grid">
        <div>
          <div className={abierta ? 'bio-text' : 'bio-text cerrada'} id="bio">
            <p><strong>Eddy Castaño</strong> es un músico, guitarrista, compositor, productor musical y cantautor colombiano con <strong>más de 25 años de trayectoria artística</strong>. Durante los últimos años ha desarrollado su actividad musical en Colombia, Ciudad de Panamá y España, donde, durante el verano de 2026, realizó diversas presentaciones en vivo y <strong>grabó el videoclip oficial</strong> de su sencillo <i>Me Tienes Mal</i>. Actualmente, radicado en Colombia, continúa desarrollando su carrera artística con presentaciones entre <strong>Bogotá y el Eje Cafetero</strong>.</p>
            <p>Su identidad musical se construye entre el rock alternativo, el pop contemporáneo, el funk y las influencias de la música latina. Su propuesta en directo combina la <strong>energía de la guitarra eléctrica</strong> con la sensibilidad y la <strong>intimidad del formato acústico</strong>, adaptándose a diferentes escenarios, desde grandes conciertos hasta <strong>experiencias musicales privadas y exclusivas</strong>.</p>
            <p>A lo largo de su carrera ha formado parte de agrupaciones regionales y nacionales, compartiendo escenario con reconocidos artistas colombianos como <strong>Adriana Lucía, Carlos Vives y Santiago Cruz</strong>, en el evento Cantar de los Cantores (2007), así como con la emblemática banda española de rock <strong>Los Toreros Muertos</strong>, en la Plaza de Toros de Manizales (2013).</p>
            <p>En 2015 lanzó su álbum <strong><i>Caminos Paralelos</i></strong>, un proyecto que fusiona elementos del funk, el reggae, el pop y el blues. Su catálogo musical también incluye sencillos como <i>Paraíso</i> y <i>Estaré Esperándote</i>, este último caracterizado por la combinación de grooves de funk con la sensibilidad del pop romántico.</p>
            <p>Actualmente trabaja en la creación y producción de su <strong>nuevo EP</strong>, una propuesta que explora sonoridades contemporáneas e influencias del electropop y el funk, sin abandonar su esencia como guitarrista y compositor. Este proyecto incluirá <i>Me Tienes Mal</i>, una canción que combina texturas electrónicas y sonidos de inspiración retro; <i>No Queda Nada</i>, cuyo lanzamiento está previsto para finales de 2026, y <i>En los Bajos de Argüelles</i>, programado para principios de 2027.</p>
            <p>Su repertorio en español e inglés abarca la música latina, el pop, el rock, el funk y la música romántica. Su versatilidad interpretativa le permite conectar con diferentes audiencias y desarrollar propuestas musicales en múltiples formatos: <strong>solista, dúo, trío y banda</strong>.</p>
            <p>Su trayectoria también comprende residencias musicales en reconocidos establecimientos de Bogotá, como La Bombonera, San Sebastián, WOW y Cuzco Cocina Peruana, además de presentaciones en <strong>festivales, eventos corporativos y escenarios privados</strong>. Paralelamente, ha desarrollado proyectos de producción musical y grabación en vivo, participado en la producción de bandas sinfónicas estudiantiles y colaborado con diferentes artistas colombianos como instrumentista y vocalista.</p>
            <p>Con una carrera marcada por la exploración sonora, la independencia creativa y la constante evolución artística, Eddy Castaño continúa consolidando una propuesta que conecta la experiencia de los escenarios con una visión contemporánea de la música, fortaleciendo su identidad como intérprete, compositor y productor de su propia obra.</p>
          </div>
          <button type="button" className="bio-more" aria-expanded={abierta} aria-controls="bio" onClick={() => setAbierta(!abierta)}>
            {abierta ? 'Mostrar menos' : 'Leer la historia completa'}
          </button>
          <div className="bio-actions">
            <a className="btn btn-primary" href={whatsapp('Hola Eddy, vengo de tu web y quiero contratarte para un evento.')} target="_blank" rel="noreferrer" data-track="cta biografia: contratar">Contratar a Eddy</a>
            <a className="btn btn-secondary" href="#escucha" data-track="cta biografia: escuchar">Escuchar su música</a>
          </div>
        </div>
        <div className="bio-image">
          <img src={eddyProfile} alt="Eddy Castaño" />
        </div>
      </div>

      <aside className="ep-card">
        <p className="ep-kicker">Nuevo EP en camino</p>
        <ul>
          <li><strong>Me Tienes Mal</strong><span>Videoclip disponible</span></li>
          <li><strong>No Queda Nada</strong><span>Finales de 2026</span></li>
          <li><strong>En los Bajos de Argüelles</strong><span>Principios de 2027</span></li>
        </ul>
        <a className="btn btn-primary" href="https://open.spotify.com/artist/6c14Cph5lRro0lzSOiQGTS" target="_blank" rel="noreferrer" data-track="cta ep: seguir en spotify">Síguelo en Spotify</a>
      </aside>
    </>
  )
}
