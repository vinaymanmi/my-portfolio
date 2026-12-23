import { useMemo, useRef } from 'react'
import { Float, Line, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { drawHoloPanel, useCanvasTexture } from '../utils/canvasTextures'
import { CinematicLighting, CyberStudioEnvironment } from '../components/three/StudioLighting'
import { HoloFresnelShell } from '../components/three/CyberShaders'

/* =========================================================
   EXPERIENCE & EDUCATION: 3D Academic Helix & Credential
   ========================================================= */
function AcademicHelix({ reducedMotion }) {
  const helixRef = useRef(null)
  const credTex = useCanvasTexture(
    380,
    150,
    (ctx) => drawHoloPanel(ctx, 380, 150, 'BCA · IV SEMESTER', 'KLE BCA, MAHALINGPUR', '#00E5FF'),
    []
  )

  const nodes = useMemo(() => {
    const arr = []
    for (let i = 0; i < 12; i++) {
      const y = -1.6 + i * 0.3
      const angle = i * 0.65
      arr.push({
        a: [Math.cos(angle) * 0.95, y, Math.sin(angle) * 0.95],
        b: [-Math.cos(angle) * 0.95, y, -Math.sin(angle) * 0.95],
        milestone: i % 3 === 0,
      })
    }
    return arr
  }, [])

  useFrame(({ clock, pointer }, delta) => {
    if (!helixRef.current || reducedMotion) return
    helixRef.current.rotation.y = THREE.MathUtils.damp(
      helixRef.current.rotation.y,
      clock.elapsedTime * 0.35 + pointer.x * 0.16,
      3,
      delta
    )
  })

  return (
    <group>
      <group ref={helixRef} position={[-0.95, 0, 0]}>
        {nodes.map((n, i) => (
          <group key={i}>
            <mesh position={n.a}>
              <sphereGeometry args={[n.milestone ? 0.11 : 0.065, 16, 16]} />
              <meshStandardMaterial
                color={n.milestone ? '#00E5FF' : '#008CFF'}
                emissive={n.milestone ? '#00E5FF' : '#006EFF'}
                emissiveIntensity={n.milestone ? 1.4 : 0.6}
              />
            </mesh>
            <mesh position={n.b}>
              <sphereGeometry args={[n.milestone ? 0.11 : 0.065, 16, 16]} />
              <meshStandardMaterial
                color="#008CFF"
                emissive="#008CFF"
                emissiveIntensity={0.8}
              />
            </mesh>
            <Line points={[n.a, n.b]} color="#00E5FF" lineWidth={1.2} transparent opacity={0.45} />
          </group>
        ))}
      </group>

      {/* Floating 3D Education Interface Slab */}
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={0.35}>
        <group position={[1.05, 0.2, 0.35]} rotation={[0.04, -0.32, 0]}>
          <RoundedBox args={[2.0, 0.85, 0.07]} radius={0.04}>
            <meshPhysicalMaterial
              color="#0a203b"
              transparent
              opacity={0.55}
              metalness={0.3}
              roughness={0.1}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[1.9, 0.76]} />
            <meshBasicMaterial map={credTex} transparent />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export function ExperienceScene() {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.08]} />
      <CyberStudioEnvironment intensity={0.9} />
      <CinematicLighting keyIntensity={2.2} accentColor="#00E5FF" />
      <AcademicHelix reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 20 : 50}
        scale={[6, 4.5, 4]}
        size={1.8}
        speed={reducedMotion ? 0 : 0.3}
        color="#00E5FF"
      />
    </>
  )
}

/* =========================================================
   ACHIEVEMENTS: 3D Milestone Nexus Conduit
   ========================================================= */
function MilestoneNexus({ activeIndex, reducedMotion }) {
  const groupRef = useRef(null)
  const positions = useMemo(
    () => [
      [-1.5, 1.05, 0.2],
      [-0.5, 0.35, -0.25],
      [0.5, -0.35, 0.25],
      [1.5, -1.05, -0.15],
    ],
    []
  )

  useFrame(({ clock, pointer }, delta) => {
    if (!groupRef.current || reducedMotion) return
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      pointer.x * 0.12 + Math.sin(clock.elapsedTime * 0.35) * 0.1,
      3,
      delta
    )
  })

  return (
    <group ref={groupRef}>
      <Line points={positions} color="#00E5FF" lineWidth={2.5} />
      {positions.map((pos, idx) => {
        const isActive = activeIndex === idx
        return (
          <Float key={idx} speed={reducedMotion ? 0 : 1.8 + idx * 0.2} floatIntensity={0.25}>
            <group position={pos} scale={isActive ? 1.35 : 1}>
              <mesh rotation={[0.4, 0.5, 0]}>
                <octahedronGeometry args={[0.32, 0]} />
                <meshPhysicalMaterial
                  color="#0c2a4d"
                  metalness={0.85}
                  roughness={0.14}
                  clearcoat={1}
                  emissive={isActive ? '#00E5FF' : '#008CFF'}
                  emissiveIntensity={isActive ? 1.4 : 0.55}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.5, 0.022, 12, 48]} />
                <meshBasicMaterial color={isActive ? '#00E5FF' : '#008CFF'} />
              </mesh>
            </group>
          </Float>
        )
      })}
    </group>
  )
}

export function AchievementsScene({ activeIndex = 0 }) {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.08]} />
      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.3} accentColor="#00E5FF" />
      <MilestoneNexus activeIndex={activeIndex} reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 20 : 55}
        scale={[6, 4, 4]}
        size={1.9}
        speed={reducedMotion ? 0 : 0.35}
        color="#00E5FF"
      />
    </>
  )
}

/* =========================================================
   CONTACT: Futuristic Digital Control Room & Comms Core
   ========================================================= */
function CommsControlCore({ reducedMotion }) {
  const globeRef = useRef(null)
  const beaconRef = useRef(null)
  const arcRef = useRef(null)

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.28
      globeRef.current.rotation.x = THREE.MathUtils.damp(globeRef.current.rotation.x, -pointer.y * 0.08, 3, delta)
    }
    if (beaconRef.current && !reducedMotion) {
      beaconRef.current.position.y = Math.sin(t * 1.8) * 0.14
      beaconRef.current.rotation.y = -t * 0.65 + pointer.x * 0.16
    }
    if (arcRef.current && !reducedMotion) {
      arcRef.current.rotation.z = t * 0.45
    }
  })

  return (
    <group>
      {/* Telemetry Globe Shell with GLSL Fresnel Rim */}
      <group ref={globeRef}>
        <HoloFresnelShell radius={1.55} color="#008CFF" opacity={0.22} geometryType="sphere" />
      </group>

      {/* Glowing 3D Envelope / Comms Prism */}
      <group ref={beaconRef}>
        <RoundedBox args={[1.15, 0.76, 0.12]} radius={0.04}>
          <meshPhysicalMaterial
            color="#0b2847"
            metalness={0.85}
            roughness={0.14}
            clearcoat={1}
            emissive="#008CFF"
            emissiveIntensity={0.45}
          />
        </RoundedBox>
        {/* Illuminated Envelope V-Flap Lines */}
        <Line
          points={[
            [-0.52, 0.34, 0.075],
            [0, -0.05, 0.075],
            [0.52, 0.34, 0.075],
          ]}
          color="#00E5FF"
          lineWidth={3}
        />
        <Line
          points={[
            [-0.52, -0.34, 0.075],
            [-0.52, 0.34, 0.075],
            [0.52, 0.34, 0.075],
            [0.52, -0.34, 0.075],
            [-0.52, -0.34, 0.075],
          ]}
          color="#00E5FF"
          lineWidth={2}
        />
      </group>

      {/* Orbital Connection Rings & Tactical Cyber Radar Arc */}
      <group ref={arcRef}>
        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.022, 12, 96]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        <mesh rotation={[-Math.PI / 2.8, -0.4, 0]}>
          <torusGeometry args={[2.25, 0.016, 12, 96, Math.PI * 1.4]} />
          <meshBasicMaterial color="#008CFF" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.45, 0.018, 6, 6]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.42} />
        </mesh>
      </group>
    </group>
  )
}

export function ContactScene() {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.08]} />
      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.3} accentColor="#00E5FF" />
      <CommsControlCore reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 25 : 65}
        scale={[6.5, 4.5, 4]}
        size={2}
        speed={reducedMotion ? 0 : 0.4}
        color="#00E5FF"
      />
    </>
  )
}
