import { useEffect, useMemo, useRef } from 'react'
import { Float, Line, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { CinematicLighting, CyberStudioEnvironment } from '../components/three/StudioLighting'

/* =========================================================
   PROJECT 01: WARIRAKSHAK AI — Smart Pilgrimage Surveillance
   ========================================================= */
function WariTerrainAndRadar({ reducedMotion }) {
  const scannerRef = useRef(null)
  const droneRef = useRef(null)
  const pulseRefs = useRef([])

  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(5.8, 3.8, 34, 24)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const y =
        Math.sin(x * 1.1) * Math.cos(z * 1.2) * 0.28 +
        Math.sin(x * 2.3 + z) * 0.1
      pos.setY(i, y)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useEffect(() => {
    return () => terrainGeo.dispose()
  }, [terrainGeo])

  const routePoints = useMemo(
    () => [
      [-2.1, 0.22, 1.1],
      [-1.0, 0.28, 0.35],
      [0.05, 0.32, -0.1],
      [1.15, 0.26, -0.55],
      [2.15, 0.24, -1.05],
    ],
    []
  )

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    if (scannerRef.current && !reducedMotion) {
      scannerRef.current.rotation.y = t * 0.9
      scannerRef.current.position.x = THREE.MathUtils.damp(
        scannerRef.current.position.x,
        pointer.x * 0.35,
        2.5,
        delta
      )
    }
    if (droneRef.current && !reducedMotion) {
      droneRef.current.position.x = Math.sin(t * 0.7) * 1.55 + pointer.x * 0.14
      droneRef.current.position.z = Math.cos(t * 0.55) * 0.75
      droneRef.current.position.y = 1.2 + Math.sin(t * 2.1) * 0.1
      droneRef.current.rotation.y = t * 1.1
    }
    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh || reducedMotion) return
      const s = 1 + ((t * 1.2 + idx * 0.4) % 1.4)
      mesh.scale.set(s, s, 1)
      mesh.material.opacity = Math.max(0, 0.75 - (s - 1) * 0.52)
    })
  })

  return (
    <group position={[0, -0.35, 0]} rotation={[0.18, -0.25, 0]}>
      {/* Displaced Digital Map Terrain */}
      <mesh geometry={terrainGeo}>
        <meshStandardMaterial color="#07172b" metalness={0.65} roughness={0.45} />
      </mesh>
      <mesh geometry={terrainGeo} position={[0, 0.012, 0]}>
        <meshBasicMaterial color="#008CFF" wireframe transparent opacity={0.38} />
      </mesh>

      {/* Pilgrimage Route Line */}
      <Line points={routePoints} color="#00E5FF" lineWidth={2.5} />

      {/* Glowing Location Markers & Pulse Rings */}
      {routePoints.map((pt, i) => (
        <group key={i} position={pt}>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.36, 10]} />
            <meshBasicMaterial color="#00E5FF" />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color="#F5F8FF" />
          </mesh>
          <mesh
            ref={(el) => (pulseRefs.current[i] = el)}
            position={[0, 0.02, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.14, 0.2, 24]} />
            <meshBasicMaterial color="#00E5FF" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Hovering AI Sentinel & Volumetric Scanning Beam */}
      <group ref={droneRef} position={[0, 1.2, 0]}>
        <mesh>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color="#0d2948"
            metalness={0.9}
            roughness={0.18}
            emissive="#00E5FF"
            emissiveIntensity={0.9}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.02, 10, 32]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        <mesh ref={scannerRef} position={[0, -0.68, 0]}>
          <coneGeometry args={[0.72, 1.25, 24, 1, true]} />
          <meshBasicMaterial
            color="#00E5FF"
            transparent
            opacity={0.16}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  )
}

/* =========================================================
   PROJECT 02: AI BUDGET PLANNER — FinTech Data Stage
   ========================================================= */
function BudgetFintechStage({ reducedMotion }) {
  const barsRef = useRef([])
  const prismRef = useRef(null)
  const ringRef = useRef(null)

  const heights = useMemo(() => [0.85, 1.3, 0.95, 1.65, 1.2, 1.9, 1.45], [])
  const curvePts = useMemo(
    () => [
      [-1.75, 0.2, 0.45],
      [-1.15, 0.72, 0.45],
      [-0.55, 0.58, 0.45],
      [0.05, 1.25, 0.45],
      [0.65, 1.08, 0.45],
      [1.25, 1.62, 0.45],
      [1.85, 1.42, 0.45],
    ],
    []
  )

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    barsRef.current.forEach((bar, i) => {
      if (!bar || reducedMotion) return
      const targetScale = 1 + Math.sin(t * 1.8 + i * 0.7) * 0.14
      bar.scale.y = THREE.MathUtils.damp(bar.scale.y, targetScale, 4, delta)
    })
    if (prismRef.current && !reducedMotion) {
      prismRef.current.rotation.y += delta * 0.85
      prismRef.current.position.y = 1.45 + Math.sin(t * 1.6) * 0.12
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = -t * 0.45
      ringRef.current.rotation.y = pointer.x * 0.12
    }
  })

  return (
    <group position={[0, -0.75, 0]} rotation={[0.12, -0.22, 0]}>
      {/* Base holographic platform */}
      <RoundedBox args={[4.4, 0.14, 2.3]} radius={0.04}>
        <meshPhysicalMaterial
          color="#081a30"
          metalness={0.85}
          roughness={0.22}
          clearcoat={0.8}
        />
      </RoundedBox>

      {/* 3D Animated Financial Bar Pillars */}
      {heights.map((h, i) => (
        <mesh
          key={i}
          ref={(el) => (barsRef.current[i] = el)}
          position={[(i - 3) * 0.52, h / 2 + 0.08, -0.25]}
        >
          <boxGeometry args={[0.3, h, 0.3]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#008CFF' : '#00E5FF'}
            metalness={0.45}
            roughness={0.2}
            emissive={i % 2 === 0 ? '#006EFF' : '#00E5FF'}
            emissiveIntensity={0.65}
            transparent
            opacity={0.88}
          />
        </mesh>
      ))}

      {/* Rising Trajectory Line */}
      <Line points={curvePts} color="#00E5FF" lineWidth={3} />

      {/* Rotating Savings Vault Prism & Progress Rings */}
      <group position={[1.45, 0, 0.55]}>
        <mesh ref={prismRef} position={[0, 1.45, 0]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshPhysicalMaterial
            color="#00E5FF"
            metalness={0.3}
            roughness={0.08}
            clearcoat={1}
            emissive="#008CFF"
            emissiveIntensity={0.75}
          />
        </mesh>
        <group ref={ringRef} position={[0, 1.45, 0]}>
          <mesh>
            <torusGeometry args={[0.62, 0.032, 14, 64, Math.PI * 1.55]} />
            <meshBasicMaterial color="#00E5FF" />
          </mesh>
          <mesh rotation={[0.4, 0.6, 0]}>
            <torusGeometry args={[0.78, 0.02, 12, 64]} />
            <meshBasicMaterial color="#008CFF" transparent opacity={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

/* =========================================================
   PROJECT 03: POWERLOOM SAREE E-COMMERCE — Textile Geometry
   ========================================================= */
function PowerloomTextileStage({ reducedMotion }) {
  const waveRef = useRef(null)
  const shuttleRef = useRef(null)

  const silkGeo = useMemo(() => new THREE.PlaneGeometry(4.6, 2.7, 48, 30), [])

  useEffect(() => {
    return () => silkGeo.dispose()
  }, [silkGeo])

  useFrame(({ clock, pointer }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime
    const mesh = waveRef.current
    if (mesh) {
      const pos = mesh.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const y = pos.getY(i)
        const z =
          Math.sin(x * 1.45 + t * 1.35) * 0.24 +
          Math.cos(y * 1.9 - t * 1.1) * 0.16 +
          pointer.x * x * 0.03
        pos.setZ(i, z)
      }
      pos.needsUpdate = true
      mesh.geometry.computeVertexNormals()
    }
    if (shuttleRef.current && !reducedMotion) {
      shuttleRef.current.position.x = Math.sin(t * 1.8) * 1.95
    }
  })

  return (
    <group rotation={[-0.25, 0.22, 0]}>
      {/* Flowing Powerloom Silk Wave Mesh */}
      <mesh ref={waveRef} geometry={silkGeo} position={[0, 0.1, -0.25]}>
        <meshPhysicalMaterial
          color="#0a2952"
          metalness={0.35}
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
          sheen={1}
          sheenRoughness={0.3}
          sheenColor="#00E5FF"
          iridescence={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Precision Powerloom Metallic Frame & Shuttle Beam */}
      <mesh position={[0, 1.55, -0.25]}>
        <boxGeometry args={[4.9, 0.07, 0.14]} />
        <meshStandardMaterial color="#384f6e" metalness={0.95} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.35, -0.25]}>
        <boxGeometry args={[4.9, 0.07, 0.14]} />
        <meshStandardMaterial color="#384f6e" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* Moving Glowing Powerloom Shuttle */}
      <mesh ref={shuttleRef} position={[0, 1.48, -0.15]}>
        <boxGeometry args={[0.45, 0.09, 0.16]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.2}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>

      {/* Floating Glass Product Showcase Cards */}
      {[
        [-1.45, -0.35, 0.72],
        [0, 0.35, 0.88],
        [1.45, -0.25, 0.72],
      ].map((p, idx) => (
        <Float key={idx} speed={reducedMotion ? 0 : 1.7 + idx * 0.25} floatIntensity={0.25}>
          <RoundedBox args={[0.92, 1.15, 0.05]} radius={0.04} position={p}>
            <meshPhysicalMaterial
              color="#0b2340"
              transparent
              opacity={0.55}
              metalness={0.25}
              roughness={0.08}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh position={[p[0], p[1] + 0.59, p[2]]}>
            <boxGeometry args={[0.85, 0.015, 0.06]} />
            <meshBasicMaterial color={idx === 1 ? '#00E5FF' : '#008CFF'} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function ProjectScene({ projectId }) {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.08]} />
      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.3} accentColor="#00E5FF" />

      {projectId === 'warirakshak' && <WariTerrainAndRadar reducedMotion={reducedMotion} />}
      {projectId === 'budget' && <BudgetFintechStage reducedMotion={reducedMotion} />}
      {projectId === 'powerloom' && <PowerloomTextileStage reducedMotion={reducedMotion} />}

      <Sparkles
        count={isMobile ? 20 : 55}
        scale={[6, 4, 4]}
        size={1.8}
        speed={reducedMotion ? 0 : 0.35}
        color="#00E5FF"
      />
    </>
  )
}
