import { useRef } from 'react'
import { Float, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { drawHoloPanel, useCanvasTexture } from '../utils/canvasTextures'
import { CinematicLighting, CyberStudioEnvironment } from '../components/three/StudioLighting'
import { HoloFresnelShell } from '../components/three/CyberShaders'

function IdentityCore({ reducedMotion }) {
  const coreRef = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)
  const scanBarRef = useRef(null)

  const profileTex = useCanvasTexture(
    420,
    220,
    (ctx) => {
      drawHoloPanel(ctx, 420, 220, 'VINAY MANMI', 'FULL STACK // MERN + 3D', '#00E5FF')
      ctx.fillStyle = '#008CFF'
      ctx.fillRect(20, 178, 120, 4)
      ctx.fillStyle = '#9BAFC4'
      ctx.font = '500 14px "JetBrains Mono", monospace'
      ctx.fillText('KARNATAKA, INDIA', 155, 181)
    },
    []
  )

  const eduTex = useCanvasTexture(
    340,
    130,
    (ctx) => drawHoloPanel(ctx, 340, 130, 'BCA · IV SEM', 'KLE BCA MAHALINGPUR', '#008CFF'),
    []
  )

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = THREE.MathUtils.damp(
        coreRef.current.rotation.y,
        pointer.x * 0.15 + Math.sin(t * 0.4) * 0.12,
        3,
        delta
      )
      coreRef.current.rotation.x = THREE.MathUtils.damp(
        coreRef.current.rotation.x,
        -pointer.y * 0.08,
        3,
        delta
      )
    }
    if (ring1Ref.current && !reducedMotion) {
      ring1Ref.current.rotation.z = t * 0.35
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.12
    }
    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.z = -t * 0.28
      ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.25
    }
    if (scanBarRef.current && !reducedMotion) {
      scanBarRef.current.position.y = 0.25 + Math.sin(t * 2.1) * 0.54
    }
  })

  return (
    <group ref={coreRef}>
      {/* Central Floating Glass Profile Interface */}
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.35}>
        <RoundedBox args={[2.35, 1.25, 0.08]} radius={0.04} position={[0, 0.25, 0]}>
          <meshPhysicalMaterial
            color="#091f38"
            transparent
            opacity={0.55}
            metalness={0.25}
            roughness={0.1}
            clearcoat={1}
          />
        </RoundedBox>
        <mesh position={[0, 0.25, 0.045]}>
          <planeGeometry args={[2.22, 1.14]} />
          <meshBasicMaterial map={profileTex} transparent />
        </mesh>
        {/* Glowing side brackets */}
        <mesh position={[-1.2, 0.25, 0]}>
          <boxGeometry args={[0.03, 0.95, 0.11]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
        <mesh position={[1.2, 0.25, 0]}>
          <boxGeometry args={[0.03, 0.95, 0.11]} />
          <meshBasicMaterial color="#008CFF" />
        </mesh>
        {/* Tactical Biometric Laser Scanner Beam */}
        <mesh ref={scanBarRef} position={[0, 0.25, 0.06]}>
          <boxGeometry args={[2.24, 0.022, 0.02]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.85} />
        </mesh>
      </Float>

      {/* 3D Education Monolith */}
      <Float speed={reducedMotion ? 0 : 2} floatIntensity={reducedMotion ? 0 : 0.45}>
        <group position={[1.25, -0.95, 0.65]} rotation={[0.05, -0.35, 0]}>
          <RoundedBox args={[1.65, 0.66, 0.06]} radius={0.03}>
            <meshPhysicalMaterial
              color="#0b2442"
              transparent
              opacity={0.58}
              metalness={0.3}
              roughness={0.12}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.034]}>
            <planeGeometry args={[1.56, 0.58]} />
            <meshBasicMaterial map={eduTex} transparent />
          </mesh>
        </group>
      </Float>

      {/* Gyroscopic Geometric Rings + Fresnel Shield Aura */}
      <group position={[0, 0.15, -0.3]}>
        <HoloFresnelShell radius={1.65} color="#008CFF" opacity={0.14} geometryType="icosahedron" />
      </group>
      <mesh ref={ring1Ref} position={[0, 0.15, -0.3]} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.025, 16, 96]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0.15, -0.3]} rotation={[-Math.PI / 4, 0.4, 0]}>
        <torusGeometry args={[2.45, 0.018, 14, 96]} />
        <meshStandardMaterial
          color="#008CFF"
          emissive="#008CFF"
          emissiveIntensity={1.1}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Orbiting Geometric Tech Symbols */}
      {[
        [-1.85, -0.8, 0.45],
        [-1.65, 1.35, -0.4],
        [1.9, 1.1, -0.3],
      ].map((pos, idx) => (
        <Float key={idx} speed={reducedMotion ? 0 : 2.5 + idx * 0.4} rotationIntensity={1.5}>
          <mesh position={pos}>
            {idx === 0 ? (
              <octahedronGeometry args={[0.26, 0]} />
            ) : idx === 1 ? (
              <icosahedronGeometry args={[0.24, 0]} />
            ) : (
              <dodecahedronGeometry args={[0.22, 0]} />
            )}
            <meshStandardMaterial
              color="#0b2442"
              metalness={0.9}
              roughness={0.18}
              emissive="#00E5FF"
              emissiveIntensity={0.65}
            />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function AboutScene() {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040912']} />
      <fogExp2 attach="fog" args={['#040912', 0.08]} />
      <CyberStudioEnvironment intensity={0.9} />
      <CinematicLighting keyIntensity={2.2} accentColor="#00E5FF" />
      <IdentityCore reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 25 : 65}
        scale={[6, 4.5, 4]}
        size={2}
        speed={reducedMotion ? 0 : 0.35}
        color="#00E5FF"
      />
    </>
  )
}
