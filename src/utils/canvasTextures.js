import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Creates and disposes a crisp HTML5 CanvasTexture with sRGB color space.
 */
export function useCanvasTexture(width, height, drawFn, deps = []) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    drawFn(ctx, 0, width, height)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    tex.needsUpdate = true
    return tex
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    return () => {
      texture.dispose()
    }
  }, [texture])

  return texture
}

/**
 * Draws a holographic glass UI card onto a 2D canvas for 3D floating panels.
 */
export function drawHoloPanel(ctx, width, height, title, subtitle, accent = '#00E5FF') {
  ctx.clearRect(0, 0, width, height)

  // Deep translucent midnight backing
  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, 'rgba(7, 17, 31, 0.92)')
  grad.addColorStop(1, 'rgba(3, 6, 9, 0.85)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  // Subtle top highlight sheen
  const sheen = ctx.createLinearGradient(0, 0, width, 0)
  sheen.addColorStop(0, 'rgba(0, 229, 255, 0.04)')
  sheen.addColorStop(0.5, 'rgba(0, 229, 255, 0.16)')
  sheen.addColorStop(1, 'rgba(0, 140, 255, 0.04)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, width, 34)

  // Border + corner tech brackets
  ctx.strokeStyle = accent
  ctx.lineWidth = 3
  ctx.strokeRect(4, 4, width - 8, height - 8)

  ctx.fillStyle = accent
  ctx.fillRect(14, 14, 8, 8)
  ctx.fillStyle = 'rgba(0, 229, 255, 0.5)'
  ctx.fillRect(28, 17, 26, 2)

  // Title
  ctx.fillStyle = '#F5F8FF'
  ctx.font = '700 32px "Chakra Petch", sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillText(title, 20, height * 0.48)

  // Subtitle
  if (subtitle) {
    ctx.fillStyle = '#9BAFC4'
    ctx.font = '500 18px "JetBrains Mono", monospace'
    ctx.fillText(subtitle, 20, height * 0.76)
  }
}

/**
 * Draws a live animated Cyber-Deck OS terminal, radar sweep, & hex telemetry interface for the 3D display.
 */
export function drawWorkstationScreen(ctx, t, w = 1024, h = 640) {
  // Base deep obsidian backing
  ctx.fillStyle = '#020710'
  ctx.fillRect(0, 0, w, h)

  // Tactical micro-grid
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.07)'
  ctx.lineWidth = 1
  for (let x = 0; x < w; x += 28) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let y = 0; y < h; y += 28) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }

  // Top Cyber-Deck Header Bar
  ctx.fillStyle = '#061426'
  ctx.fillRect(0, 0, w, 54)
  ctx.fillStyle = '#00E5FF'
  ctx.fillRect(0, 52, w, 2)

  ;['#00E5FF', '#008CFF', '#006EFF'].forEach((c, idx) => {
    ctx.fillStyle = c
    ctx.fillRect(24 + idx * 18, 21, 10, 10)
  })

  ctx.fillStyle = '#F5F8FF'
  ctx.font = '700 17px "JetBrains Mono", monospace'
  ctx.fillText('vinaymanmi.dev — Full Stack & 3D Workspace', 94, 32)

  ctx.fillStyle = '#00E5FF'
  ctx.font = '600 15px "JetBrains Mono", monospace'
  ctx.fillText('STATUS: ONLINE', w - 180, 32)

  // Left Pane: Live Code Editor
  ctx.fillStyle = 'rgba(5, 14, 27, 0.92)'
  ctx.fillRect(24, 74, 550, 412)
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.42)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(24, 74, 550, 412)

  ctx.fillStyle = 'rgba(0, 229, 255, 0.12)'
  ctx.fillRect(24, 74, 550, 30)
  ctx.fillStyle = '#00E5FF'
  ctx.font = '600 13px "JetBrains Mono", monospace'
  ctx.fillText('src/portfolio/Experience3D.jsx — Vite + React', 38, 94)

  const terminalLines = [
    ['01 ', 'import { Engine3D, MERN } from "@vinay/core";', '#00E5FF'],
    ['02 ', '', '#9BAFC4'],
    ['03 ', 'const developer = {', '#F5F8FF'],
    ['04 ', '  name: "Vinay Manmi",', '#00E5FF'],
    ['05 ', '  role: "Full Stack Developer",', '#F5F8FF'],
    ['06 ', '  stack: ["React", "Node.js", "MongoDB"],', '#008CFF'],
    ['07 ', '  focus: ["AI", "Three.js", "Scalable UI"],', '#F5F8FF'],
    ['08 ', '  education: "BCA IV Sem, KLE"', '#9BAFC4'],
    ['09 ', '};', '#F5F8FF'],
    ['10 ', '', '#9BAFC4'],
    ['11 ', 'async function buildExperience(vision) {', '#00E5FF'],
    ['12 ', '  return await Engine3D.render(vision);', '#F5F8FF'],
    ['13 ', '}', '#00E5FF'],
  ]

  terminalLines.forEach(([prefix, txt, col], i) => {
    const y = 132 + i * 26
    ctx.fillStyle = 'rgba(0, 229, 255, 0.65)'
    ctx.font = '600 15px "JetBrains Mono", monospace'
    ctx.fillText(prefix, 38, y)
    ctx.fillStyle = col
    ctx.font = '500 15px "JetBrains Mono", monospace'
    ctx.fillText(txt, 82, y)
  })

  if (Math.sin(t * 6) > 0) {
    ctx.fillStyle = '#00E5FF'
    ctx.fillRect(452, 132 + 12 * 26 - 13, 11, 17)
  }

  // Right Top Pane: Tactical Cyber Radar Sweep
  ctx.fillStyle = 'rgba(5, 14, 27, 0.92)'
  ctx.fillRect(592, 74, 408, 224)
  ctx.strokeStyle = 'rgba(0, 140, 255, 0.48)'
  ctx.strokeRect(592, 74, 408, 224)

  ctx.fillStyle = '#00E5FF'
  ctx.font = '600 14px "JetBrains Mono", monospace'
  ctx.fillText('REAL-TIME TELEMETRY // WEBGL2', 610, 100)

  const cx = 710
  const cy = 196
  const rad = 78

  ;[0.35, 0.68, 1].forEach((s) => {
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.arc(cx, cy, rad * s, 0, Math.PI * 2)
    ctx.stroke()
  })

  // Crosshair
  ctx.strokeStyle = 'rgba(0, 140, 255, 0.35)'
  ctx.beginPath()
  ctx.moveTo(cx - rad, cy)
  ctx.lineTo(cx + rad, cy)
  ctx.moveTo(cx, cy - rad)
  ctx.lineTo(cx, cy + rad)
  ctx.stroke()

  // Rotating sweep beam
  const angle = (t * 1.8) % (Math.PI * 2)
  ctx.fillStyle = 'rgba(0, 229, 255, 0.22)'
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.arc(cx, cy, rad, angle - 0.55, angle)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = '#00E5FF'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.cos(angle) * rad, cy + Math.sin(angle) * rad)
  ctx.stroke()

  // Radar target blips
  ;[
    [0.5, 0.8],
    [2.2, 0.55],
    [4.4, 0.72],
  ].forEach(([a, r]) => {
    ctx.fillStyle = '#00E5FF'
    ctx.beginPath()
    ctx.arc(cx + Math.cos(a) * rad * r, cy + Math.sin(a) * rad * r, 4, 0, Math.PI * 2)
    ctx.fill()
  })

  // Live Render Metrics next to radar
  const metrics = [
    'REACT: ACTIVE',
    'NODE:  READY',
    'MONGO: LINKED',
    'THREE: 60 FPS',
    'GSAP:  SMOOTH',
    'BUILD: CLEAN',
  ]
  ctx.font = '600 13px "JetBrains Mono", monospace'
  metrics.forEach((label, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#00E5FF' : '#9BAFC4'
    ctx.fillText(label, 815, 140 + i * 24)
  })

  // Right Bottom: Signal Frequency Spectrum
  ctx.fillStyle = 'rgba(5, 14, 27, 0.92)'
  ctx.fillRect(592, 314, 408, 172)
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.4)'
  ctx.strokeRect(592, 314, 408, 172)

  ctx.fillStyle = '#F5F8FF'
  ctx.font = '600 14px "JetBrains Mono", monospace'
  ctx.fillText('ARCHITECTURE MODULES', 610, 340)

  for (let i = 0; i < 16; i++) {
    const barH = 22 + Math.abs(Math.sin(t * 2.8 + i * 0.6)) * 96
    ctx.fillStyle = i % 3 === 0 ? '#00E5FF' : '#008CFF'
    ctx.fillRect(612 + i * 23.5, 470 - barH, 14, barH)
  }

  // Bottom Tactical Status Strip
  ctx.fillStyle = 'rgba(5, 14, 27, 0.95)'
  ctx.fillRect(24, 504, 976, 112)
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.38)'
  ctx.strokeRect(24, 504, 976, 112)

  const badges = [
    ['MERN STACK', 'FULL STACK'],
    ['RENDER PIPELINE', 'THREE.JS + R3F'],
    ['WARIRAKSHAK AI', 'VARITHON 2026'],
    ['EDUCATION', 'BCA IV SEM'],
  ]
  badges.forEach(([k, v], i) => {
    const bx = 42 + i * 240
    ctx.fillStyle = 'rgba(0, 140, 255, 0.14)'
    ctx.fillRect(bx, 524, 220, 72)
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.48)'
    ctx.strokeRect(bx, 524, 220, 72)
    ctx.fillStyle = '#9BAFC4'
    ctx.font = '500 13px "JetBrains Mono", monospace'
    ctx.fillText(k, bx + 14, 550)
    ctx.fillStyle = '#00E5FF'
    ctx.font = '700 17px "Chakra Petch", sans-serif'
    ctx.fillText(v, bx + 14, 578)
  })
}

/**
 * Draws a compact tactical cyber-wing HUD sub-display (packet dump or biometric lock).
 */
export function drawCyberWingScreen(ctx, width, height, mode = 'packets') {
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = 'rgba(4, 12, 24, 0.92)'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = '#00E5FF'
  ctx.lineWidth = 3
  ctx.strokeRect(3, 3, width - 6, height - 6)

  ctx.fillStyle = 'rgba(0, 229, 255, 0.16)'
  ctx.fillRect(6, 6, width - 12, 30)
  ctx.fillStyle = '#00E5FF'
  ctx.font = '700 14px "JetBrains Mono", monospace'
  ctx.fillText(mode === 'packets' ? 'BUILD // MERN STACK' : 'ENGINE // 3D WEB', 14, 26)

  const lines =
    mode === 'packets'
      ? ['React.js UI Layer', 'Node.js + Express', 'MongoDB Persistence', 'REST API Services', 'Clean Architecture']
      : ['Three.js PBR Core', 'React Three Fiber', 'GSAP ScrollTrigger', '60 FPS Adaptive DPR', 'Vinay Manmi Studio']

  lines.forEach((line, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#F5F8FF' : '#9BAFC4'
    ctx.font = '500 14px "JetBrains Mono", monospace'
    ctx.fillText(line, 14, 62 + i * 28)
  })
}
