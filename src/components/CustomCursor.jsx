import { useEffect, useRef, useState } from 'react'

/**
 * Minimal, responsive custom cursor styled to match the midnight-blue & cyan portfolio theme.
 * Activates only on fine-pointer desktop devices without reduced-motion preference.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mqPointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const evaluate = () => {
      const active = mqPointer.matches && !mqMotion.matches
      setEnabled(active)
    }

    evaluate()
    mqPointer.addEventListener('change', evaluate)
    mqMotion.addEventListener('change', evaluate)

    return () => {
      mqPointer.removeEventListener('change', evaluate)
      mqMotion.removeEventListener('change', evaluate)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return
    }

    document.documentElement.classList.add('has-custom-cursor')

    const pos = { x: -100, y: -100 }
    const ring = { x: -100, y: -100, scale: 1, targetScale: 1 }
    let visible = false
    let pressed = false
    let interactive = false
    let rafId = 0

    const setVisibility = (show) => {
      visible = show
      const opacity = show ? '1' : '0'
      if (dotRef.current) dotRef.current.style.opacity = opacity
      if (ringRef.current) ringRef.current.style.opacity = opacity
    }

    const updateInteractive = (target) => {
      if (!(target instanceof Element)) {
        interactive = false
        return
      }
      const isTextField = Boolean(target.closest('input, textarea, select'))
      if (isTextField) {
        interactive = false
        if (dotRef.current) dotRef.current.style.opacity = '0'
        if (ringRef.current) ringRef.current.style.opacity = '0.35'
        return
      }
      if (visible) {
        if (dotRef.current) dotRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
      interactive = Boolean(
        target.closest('a, button, summary, [role="button"], [data-cursor-interactive]')
      ) || document.documentElement.dataset.cursorActive === 'true'
    }

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (!visible) {
        ring.x = pos.x
        ring.y = pos.y
        setVisibility(true)
      }
      updateInteractive(e.target)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      }
    }

    const onDown = () => {
      pressed = true
    }

    const onUp = () => {
      pressed = false
    }

    const onLeave = () => {
      setVisibility(false)
    }

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.22
      ring.y += (pos.y - ring.y) * 0.22

      const hovering3D = document.documentElement.dataset.cursorActive === 'true'
      const isHot = interactive || hovering3D
      ring.targetScale = pressed ? 0.82 : isHot ? 1.45 : 1
      ring.scale += (ring.targetScale - ring.scale) * 0.22

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale.toFixed(3)})`
        ringRef.current.style.borderColor = isHot
          ? '#00E5FF'
          : 'rgba(0, 229, 255, 0.48)'
        ringRef.current.style.backgroundColor = isHot
          ? 'rgba(0, 140, 255, 0.1)'
          : 'transparent'
      }

      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border-[1.5px] border-[#00E5FF]/50 opacity-0 transition-[background-color,border-color,opacity] duration-150 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#00E5FF] opacity-0 shadow-[0_0_10px_#00E5FF] transition-opacity duration-150 will-change-transform"
      />
    </div>
  )
}
