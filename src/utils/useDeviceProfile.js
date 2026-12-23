import { useEffect, useState } from 'react'

export function checkWebGL2() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGL2RenderingContext && canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

function getNetworkFlags() {
  if (typeof navigator === 'undefined') {
    return { lowBandwidth: false, constrainedNetwork: false }
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  if (!conn) return { lowBandwidth: false, constrainedNetwork: false }
  const type = conn.effectiveType || '4g'
  const lowBandwidth = Boolean(conn.saveData || type === 'slow-2g' || type === '2g')
  const constrainedNetwork = lowBandwidth || type === '3g'
  return { lowBandwidth, constrainedNetwork }
}

function computeProfile() {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      reducedMotion: false,
      webgl: true,
      lowBandwidth: false,
      constrainedNetwork: false,
      dpr: [1, 1.75],
    }
  }
  const isMobile = window.innerWidth < 768
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const { lowBandwidth, constrainedNetwork } = getNetworkFlags()
  const maxDpr = lowBandwidth ? 1 : isMobile || constrainedNetwork ? 1.25 : 1.75

  return {
    isMobile,
    reducedMotion,
    webgl: checkWebGL2(),
    lowBandwidth,
    constrainedNetwork,
    dpr: [1, maxDpr],
  }
}

export function useDeviceProfile() {
  const [profile, setProfile] = useState(computeProfile)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    const update = () => setProfile(computeProfile())

    window.addEventListener('resize', update, { passive: true })
    mqMotion.addEventListener('change', update)
    conn?.addEventListener?.('change', update)

    return () => {
      window.removeEventListener('resize', update)
      mqMotion.removeEventListener('change', update)
      conn?.removeEventListener?.('change', update)
    }
  }, [])

  return profile
}
