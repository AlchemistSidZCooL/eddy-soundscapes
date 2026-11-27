import { useEffect, useState } from 'react'

const NOMBRE = ['EDDY', 'CASTAÑO']
const FRANJAS = 12
// Entrada sincopada de cada letra, como un groove de funk.
const RITMO = [0, 0.26, 0.38, 0.64, 1, 1.18, 1.3, 1.56, 1.7, 1.96, 2.2]
// Cada letra se forma con un patrón propio.
const PATRONES = ['ola', 'centro', 'azar', 'inversa', 'arriba', 'ola', 'azar', 'centro', 'arriba', 'inversa', 'centro']
const AZAR = [5, 0, 9, 3, 11, 7, 1, 10, 4, 8, 2, 6]
const PASO = 0.055

// PRUEBA: los tres estilos se turnan para elegir uno.
//  barras   · franjas verticales finas que suben como un ecualizador
//  espectro · columnas de LED de un analizador de espectro, que suben a saltos
//  cuerdas  · cuerdas horizontales que entran pulsadas desde los lados y vibran hasta quedarse quietas
const MODOS = ['barras', 'espectro', 'cuerdas']
const CICLO_MS = 8500

function retraso(patron, k) {
  switch (patron) {
    case 'centro': return Math.abs(k - (FRANJAS - 1) / 2) * PASO * 1.4
    case 'inversa': return (FRANJAS - 1 - k) * PASO
    case 'azar': return AZAR[k] * PASO
    default: return k * PASO
  }
}

function franja(modo, k) {
  const tam = 100 / FRANJAS
  const primera = k === 0
  const ultima = k === FRANJAS - 1
  if (modo === 'cuerdas') {
    return {
      '--t': primera ? '-40%' : `${k * tam}%`,
      '--bt': ultima ? '-15%' : `${100 - (k + 1) * tam}%`,
      '--g': `${tam * 0.4}%`,
      // cada cuerda entra por un lado, alternando, como un rasgueo
      '--desde': `${k % 2 ? 0.9 : -0.9}em`,
    }
  }
  return {
    '--l': primera ? '-30%' : `${k * tam}%`,
    '--r': ultima ? '-30%' : `${100 - (k + 1) * tam}%`,
    '--g': `${tam * 0.38}%`,
  }
}

function Letra({ letra, indice, modo }) {
  const patron = PATRONES[indice]
  const duracion = 1.6 + (indice % 3) * 0.2
  // Al pasar el ratón la letra se vuelve a formar.
  const repetir = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--d', '0s')
    el.style.setProperty('--T', '2.3s')
    ;[el, ...el.querySelectorAll('.barra')].forEach((b) => b.getAnimations().forEach((a) => { a.cancel(); a.play() }))
  }
  return (
    <span className={`letra patron-${patron}`} onPointerEnter={repetir} style={{
      '--d': `${RITMO[indice]}s`,
      '--dur': `${duracion}s`,
      '--mezcla': `${Math.round((indice / (RITMO.length - 1)) * 100)}%`,
    }}>
      {letra}
      {Array.from({ length: FRANJAS }, (_, k) => (
        <span key={k} className={`barra b${k % 3}`} style={{ ...franja(modo, k), '--b': `${retraso(patron, k).toFixed(3)}s` }}>{letra}</span>
      ))}
    </span>
  )
}

export default function Titulo() {
  const [ciclo, setCiclo] = useState(0)
  const modo = MODOS[ciclo % MODOS.length]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setCiclo((c) => c + 1), CICLO_MS)
    return () => clearInterval(id)
  }, [])

  let n = 0
  return (
    <h1 className="titulo" aria-label="Eddy Castaño">
      <span key={ciclo} className={`titulo-anim modo-${modo}`} aria-hidden="true">
        {NOMBRE.map((palabra) => (
          <span className="palabra" key={palabra}>
            {[...palabra].map((letra) => {
              const i = n++
              return <Letra key={i} letra={letra} indice={i} modo={modo} />
            })}
          </span>
        ))}
      </span>
    </h1>
  )
}
