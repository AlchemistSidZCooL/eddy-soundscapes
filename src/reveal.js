// Entrada suave de los bloques al hacer scroll. Sin JavaScript, sin IntersectionObserver
// o con "reducir movimiento", todo se ve desde el principio.
const BLOQUES = [
  '.section-title', '.bio-text > p', '.bio-image', '.bio-more', '.stats li', '.bio-actions',
  '.ep-card', '.gallery-title', '.gallery-player', '.gallery-grid > button', '.streaming-links > a',
  '.spotify-embed-container', '.repertoire-list > li', '.cta-hook', '.cta-section .cta-buttons',
  '.cta-subtitle', '.cta-note', '.social-row > a', '.credito', '.lanz-kicker', '.lanz-titulo', '.lanz-texto', '.lanz-reel', '.lanz-acciones', '.momento',
].join(',')

export default function revealOnScroll() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

  const observer = new IntersectionObserver((entradas) => {
    let orden = 0
    entradas.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      // Los bloques que entran a la vez aparecen en cascada.
      target.style.setProperty('--rv-delay', `${Math.min(orden++, 5) * 160}ms`)
      target.setAttribute('data-in', '')
      observer.unobserve(target)
    })
  }, { rootMargin: '0px 0px -8% 0px' })

  const elementos = document.querySelectorAll(BLOQUES)
  elementos.forEach((el) => {
    el.setAttribute('data-rv', '')
    observer.observe(el)
  })

  return () => {
    observer.disconnect()
    elementos.forEach((el) => el.removeAttribute('data-rv'))
  }
}
