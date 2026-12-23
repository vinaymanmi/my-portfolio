import { useRef } from 'react'
import { Float, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { CinematicLighting, CyberStudioEnvironment } from '../components/three/StudioLighting'
import { HoloFresnelShell } from '../components/three/CyberShaders'

function LeetCodeEmblem3D({ reducedMotion }) {
  const groupRef = useRef(null)
  const ringRef = useRef(null)

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        pointer.x * 0.16 + Math.sin(t * 0.45) * 0.18,
        3,
        delta
      )
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        -pointer.y * 0.08,
        3,
        delta
      )
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = t * 0.35
    }
  })

  return (
    <group ref={groupRef}>
      {/* Subtle Fresnel Hologram Aura */}
      <HoloFresnelShell radius={1.65} color="#008CFF" opacity={0.16} geometryType="icosahedron" />

      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.25}>
        {/* Sculpted Left Angular Bracket '<' */}
        <group position={[-0.36, 0, 0.12]}>
          <RoundedBox
            args={[0.22, 1.02, 0.2]}
            radius={0.05}
            position={[-0.22, 0.3, 0]}
            rotation={[0, 0, -0.72]}
          >
            <meshStandardMaterial color="#122b4a" metalness={0.92} roughness={0.18} />
          </RoundedBox>
          <RoundedBox
            args={[0.22, 1.02, 0.2]}
            radius={0.05}
            position={[-0.22, -0.3, 0]}
            rotation={[0, 0, 0.72]}
          >
            <meshStandardMaterial color="#122b4a" metalness={0.92} roughness={0.18} />
          </RoundedBox>
        </group>

        {/* Glowing Cyan Code Bar / Accent */}
        <RoundedBox
          args={[0.88, 0.18, 0.22]}
          radius={0.05}
          position={[0.22, -0.22, 0.2]}
        >
          <meshStandardMaterial
            color="#00E5FF"
            emissive="#00E5FF"
            emissiveIntensity={1.1}
            metalness={0.5}
            roughness={0.15}
          />
        </RoundedBox>

        {/* Diagonal Top-Right Bracket Accent */}
        <RoundedBox
          args={[0.22, 0.92, 0.2]}
          radius={0.05}
          position={[0.22, 0.34, 0.12]}
          rotation={[0, 0, 0.72]}
        >
          <meshStandardMaterial
            color="#008CFF"
            emissive="#006EFF"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.2}
          />
        </RoundedBox>
      </Float>

      {/* Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.35, 0.2, 0]}>
        <torusGeometry args={[1.42, 0.022, 12, 72]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.72} />
      </mesh>
    </group>
  )
}

export default function CodingProfileScene() {
  const { isMobile, reducedMotion } = useDeviceProfile()
  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.08]} />
      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.3} accentColor="#00E5FF" />
      <LeetCodeEmblem3D reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 18 : 48}
        scale={[5.5, 4, 4]}
        size={1.8}
        speed={reducedMotion ? 0 : 0.35}
        color="#00E5FF"
      />
    </>
  )
}
