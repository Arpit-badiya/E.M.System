import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthProvider.jsx'

// Professional mouse-follow background and light cursor
let rafId
let lastTiltEl = null
let cursorDot = null

// Create cursor element
const createCursorElement = () => {
  const dot = document.createElement('div')
  dot.className = 'cursor-dot'
  document.body.appendChild(dot)
  cursorDot = dot
  
  // Optional: Enable custom cursor with 'C' key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'c' || e.key === 'C') {
      document.body.classList.toggle('custom-cursor')
    }
  })
}

const onPointerMove = (e) => {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => {
    const root = document.documentElement
    const vw = window.innerWidth || 1
    const vh = window.innerHeight || 1
    const mx = (e.clientX / vw) * 100
    const my = (e.clientY / vh) * 100
    
    // Update background and cursor position
    root.style.setProperty('--mx', mx + '%')
    root.style.setProperty('--my', my + '%')
    root.style.setProperty('--cursor-x', e.clientX + 'px')
    root.style.setProperty('--cursor-y', e.clientY + 'px')

    // Handle tilt effects
    const target = e.target && e.target.closest ? e.target.closest('.tilt') : null
    if (target !== lastTiltEl) {
      if (lastTiltEl) {
        lastTiltEl.style.removeProperty('--rx')
        lastTiltEl.style.removeProperty('--ry')
      }
      lastTiltEl = target
    }
    if (target) {
      const rect = target.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const px = (x / rect.width) - 0.5
      const py = (y / rect.height) - 0.5
      const maxTiltDeg = 6
      const rx = (-py * maxTiltDeg).toFixed(2) + 'deg'
      const ry = (px * maxTiltDeg).toFixed(2) + 'deg'
      target.style.setProperty('--rx', rx)
      target.style.setProperty('--ry', ry)
    }


  })
}



// Initialize cursor element when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createCursorElement)
} else {
  createCursorElement()
}

window.addEventListener('pointermove', onPointerMove, { passive: true })
window.addEventListener('pointerleave', () => {
  if (lastTiltEl) {
    lastTiltEl.style.removeProperty('--rx')
    lastTiltEl.style.removeProperty('--ry')
    lastTiltEl = null
  }
}, true)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
