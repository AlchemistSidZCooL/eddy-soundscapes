// Envía a Google Analytics (evento "clic") cada pulsación en enlaces y botones.
// No registra lo que va después de "?" ni direcciones de correo.
function destino(el) {
  const href = el.getAttribute('href')
  if (!href || href === '#') return ''
  if (href.startsWith('mailto:')) return 'mailto'
  return href.split('?v=')[1] ? href : href.split('?')[0]
}

function onClick(e) {
  const el = e.target.closest?.('a, button')
  if (!el || typeof window.gtag !== 'function') return
  const etiqueta = el.dataset.track || el.getAttribute('aria-label') || el.textContent.trim()
  const zona = el.closest('nav, header, section, footer')
  window.gtag('event', 'clic', {
    etiqueta: etiqueta.slice(0, 100),
    destino: destino(el).slice(0, 100),
    zona: zona?.querySelector('.section-title')?.textContent || zona?.tagName.toLowerCase() || '',
  })
}

export default function trackClicks() {
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
