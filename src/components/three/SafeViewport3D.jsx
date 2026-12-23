import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceProfile } from '../../utils/useDeviceProfile'

class CanvasErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

/**
 * Lazy-mounted, IntersectionObserver-gated 3D Canvas viewport.
 * Wraps the R3F Canvas inside an `absolute inset-0` layer so WebGL resizing
 * can never mutate or expand parent CSS Grid/Flex dimensions.
 */
export default function SafeViewport3D({
  children,
  camera = { position: [0, 0.5, 5.5], fov: 42 },
  className = '',
  ariaLabel = 'Interactive 3D visualization',
  fallbackTitle = '3D Spatial Module',
  fallbackDetail = 'Interactive WebGL preview unavailable on this device.',
  eager = false,
  interactive = true,
}) {
  const containerRef = useRef(null)
  const { isMobile, dpr, webgl, lowBandwidth } = useDeviceProfile()
  const [nearViewport, setNearViewport] = useState(eager)
  const [inView, setInView] = useState(eager)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const mountObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearViewport(true)
        else if (!eager) setNearViewport(false)
      },
      { rootMargin: lowBandwidth ? '80px 0px' : '220px 0px' }
    )

    const playObs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.02 }
    )

    mountObs.observe(el)
    playObs.observe(el)
    return () => {
      mountObs.disconnect()
      playObs.disconnect()
    }
  }, [eager, lowBandwidth])

  const fallbackUI = (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-cyan-400/20 bg-[#07111F]/70 p-6 text-center backdrop-blur">
      <div className="mb-3 h-10 w-10 rounded-xl border border-cyan-400/40 bg-[#008CFF]/15 shadow-[0_0_24px_rgba(0,229,255,0.25)]" />
      <p className="display text-sm uppercase tracking-wider text-cyan-300">{fallbackTitle}</p>
      <p className="mt-1 max-w-xs text-xs text-[#9BAFC4]">{fallbackDetail}</p>
    </div>
  )

  const loadingUI = (
    <div className="hud-grid-bg flex h-full w-full flex-col items-center justify-center gap-2 bg-[#040a14]/75 p-4 text-center">
      <div className="h-8 w-8 animate-pulse rounded-lg border border-cyan-400/45 bg-[#008CFF]/15" />
      <span className="mono text-[11px] uppercase tracking-widest text-cyan-300/80">
        {lowBandwidth ? 'Optimizing 3D Stream…' : 'Loading 3D Scene…'}
      </span>
    </div>
  )

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <div className="absolute inset-0 h-full w-full">
        {!webgl ? (
          fallbackUI
        ) : !nearViewport ? (
          loadingUI
        ) : (
          <CanvasErrorBoundary fallback={fallbackUI}>
            <Suspense fallback={loadingUI}>
              <Canvas
                shadows={!isMobile && !lowBandwidth}
                dpr={dpr}
                camera={camera}
                frameloop={inView ? 'always' : 'never'}
                gl={{
                  antialias: !lowBandwidth,
                  alpha: true,
                  powerPreference: lowBandwidth ? 'low-power' : 'high-performance',
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.08,
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'block',
                  touchAction: 'pan-y',
                  pointerEvents: interactive ? 'auto' : 'none',
                }}
              >
                {children}
              </Canvas>
            </Suspense>
          </CanvasErrorBoundary>
        )}
      </div>
    </div>
  )
}
