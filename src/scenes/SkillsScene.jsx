import { useEffect, useRef } from 'react'
import { Float, Line, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { skillEcosystem } from '../data/content'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { useCanvasTexture } from '../utils/canvasTextures'
import { CinematicLighting, CyberStudioEnvironment } from '../components/three/StudioLighting'
import { HoloFresnelShell } from '../components/three/CyberShaders'

function SkillGlyphGeometry({ id, active, accent }) {
  const emissiveInt = active ? 1.4 : 0.55

  if (id === 'react') {
    return (
      <group>
        <mesh>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={emissiveInt} />
        </mesh>
        {[0, Math.PI / 3, -Math.PI / 3].map((rot, idx) => (
          <mesh key={idx} rotation={[0.45, rot, rot * 0.5]}>
            <torusGeometry args={[0.44, 0.028, 12, 48]} />
            <meshStandardMaterial
              color="#7eeeff"
              metalness={0.85}
              roughness={0.2}
              emissive={accent}
              emissiveIntensity={emissiveInt * 0.8}
            />
          </mesh>
        ))}
      </group>
    )
  }

  if (id === 'nodejs') {
    return (
      <group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.18, 6]} />
          <meshStandardMaterial color="#0d233d" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.22, 6]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={emissiveInt} />
        </mesh>
      </group>
    )
  }

  if (id === 'mongodb') {
    return (
      <group>
        <mesh scale={[0.62, 1.25, 0.42]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshPhysicalMaterial
            color="#0b3048"
            metalness={0.35}
            roughness={0.12}
            clearcoat={1}
            emissive={accent}
            emissiveIntensity={emissiveInt * 0.75}
          />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.04, 0.06, 0.22, 12]} />
          <meshStandardMaterial color="#9BAFC4" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    )
  }

  if (id === 'javascript') {
    return (
      <group>
        <RoundedBox args={[0.64, 0.64, 0.64]} radius={0.08}>
          <meshStandardMaterial
            color="#102542"
            metalness={0.88}
            roughness={0.18}
            emissive="#008CFF"
            emissiveIntensity={active ? 0.5 : 0.2}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.33]}>
          <torusGeometry args={[0.16, 0.032, 10, 32]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      </group>
    )
  }

  if (id === 'python') {
    return (
      <group>
        <mesh position={[-0.1, 0.1, 0]} rotation={[0.4, 0.5, 0]}>
          <torusKnotGeometry args={[0.24, 0.07, 64, 12, 2, 3]} />
          <meshStandardMaterial
            color="#0f2c4d"
            metalness={0.85}
            roughness={0.2}
            emissive={accent}
            emissiveIntensity={emissiveInt * 0.85}
          />
        </mesh>
      </group>
    )
  }

  if (id === 'github') {
    return (
      <group>
        <mesh>
          <icosahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial
            color="#152b47"
            metalness={0.92}
            roughness={0.16}
            emissive="#006EFF"
            emissiveIntensity={emissiveInt * 0.7}
          />
        </mesh>
        {[
          [0.42, 0.24, 0],
          [-0.42, 0.24, 0],
          [0, -0.44, 0.15],
        ].map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={emissiveInt} />
          </mesh>
        ))}
      </group>
    )
  }

  // Three.js geodesic emblem
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshBasicMaterial color={accent} wireframe />
      </mesh>
      <mesh>
        <tetrahedronGeometry args={[0.26, 0]} />
        <meshPhysicalMaterial
          color="#008CFF"
          metalness={0.4}
          roughness={0.1}
          clearcoat={1}
          emissive={accent}
          emissiveIntensity={emissiveInt * 0.8}
        />
      </mesh>
    </group>
  )
}

function SkillNode({ item, active, onSelect, onHover, reducedMotion, index }) {
  const groupRef = useRef(null)
  const spinRef = useRef(null)

  const labelTex = useCanvasTexture(
    220,
    64,
    (ctx) => {
      ctx.clearRect(0, 0, 220, 64)
      ctx.fillStyle = active ? 'rgba(0, 140, 255, 0.35)' : 'rgba(7, 17, 31, 0.86)'
      ctx.fillRect(0, 0, 220, 64)
      ctx.strokeStyle = active ? '#00E5FF' : 'rgba(0, 229, 255, 0.45)'
      ctx.lineWidth = 2.5
      ctx.strokeRect(2, 2, 216, 60)
      ctx.fillStyle = '#F5F8FF'
      ctx.font = '700 24px "Chakra Petch", sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(item.name, 110, 33)
    },
    [item.name, active]
  )

  useFrame(({ clock }, delta) => {
    const grp = groupRef.current
    const spin = spinRef.current
    if (!grp || !spin) return
    const t = clock.elapsedTime

    const targetZ = item.position[2] + (active ? 0.95 : 0)
    const targetScale = active ? 1.24 : 1
    grp.position.z = THREE.MathUtils.damp(grp.position.z, targetZ, 6, delta)
    grp.scale.x = THREE.MathUtils.damp(grp.scale.x, targetScale, 6, delta)
    grp.scale.y = THREE.MathUtils.damp(grp.scale.y, targetScale, 6, delta)
    grp.scale.z = THREE.MathUtils.damp(grp.scale.z, targetScale, 6, delta)

    if (!reducedMotion) {
      spin.rotation.y += delta * (active ? 1.55 : 0.45)
      spin.rotation.x = Math.sin(t * 0.9 + index) * 0.22
    }
  })

  return (
    <group
      ref={groupRef}
      position={item.position}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.documentElement.dataset.cursorActive = 'true'
        onHover(item.id)
      }}
      onPointerOut={() => {
        delete document.documentElement.dataset.cursorActive
        onHover(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(item.id)
      }}
    >
      <Float speed={reducedMotion ? 0 : 1.6 + index * 0.15} floatIntensity={reducedMotion ? 0 : 0.28}>
        <group ref={spinRef}>
          <SkillGlyphGeometry id={item.id} active={active} accent={item.accent} />
        </group>

        {/* Glowing orbital halo under active emblem */}
        <mesh position={[0, -0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, active ? 0.56 : 0.44, 32]} />
          <meshBasicMaterial
            color={item.accent}
            transparent
            opacity={active ? 0.85 : 0.22}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Floating name badge */}
        <mesh position={[0, -0.92, 0]}>
          <planeGeometry args={[1.05, 0.3]} />
          <meshBasicMaterial map={labelTex} transparent />
        </mesh>
      </Float>
    </group>
  )
}

function ConstellationRig({ children, reducedMotion }) {
  const rigRef = useRef(null)
  useFrame(({ pointer }, delta) => {
    if (!rigRef.current || reducedMotion) return
    rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, pointer.x * 0.09, 3, delta)
    rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, -pointer.y * 0.05, 3, delta)
  })
  return <group ref={rigRef}>{children}</group>
}

export default function SkillsScene({ activeId, onSelect, onHover }) {
  const { isMobile, reducedMotion } = useDeviceProfile()

  useEffect(() => {
    return () => {
      delete document.documentElement.dataset.cursorActive
    }
  }, [])

  return (
    <>
      <color attach="background" args={['#040913']} />
      <fogExp2 attach="fog" args={['#040913', 0.065]} />
      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.3} accentColor="#00E5FF" />

      <ConstellationRig reducedMotion={reducedMotion}>
        {/* Central Cyber-Reactor Core & Neural Energy Conduits */}
        <group position={[0, 0.1, -0.25]}>
          <HoloFresnelShell radius={0.58} color="#00E5FF" opacity={0.28} geometryType="icosahedron" />
        </group>
        {skillEcosystem.map((item) => (
          <Line
            key={`beam-${item.id}`}
            points={[[0, 0.1, -0.25], item.position]}
            color={activeId === item.id ? '#00E5FF' : '#006EFF'}
            lineWidth={activeId === item.id ? 2.4 : 1}
            transparent
            opacity={activeId === item.id ? 0.85 : 0.28}
          />
        ))}
        {skillEcosystem.map((item, idx) => (
          <SkillNode
            key={item.id}
            item={item}
            index={idx}
            active={activeId === item.id}
            onSelect={onSelect}
            onHover={onHover}
            reducedMotion={reducedMotion}
          />
        ))}
        {/* Tactical Matrix Turntable Rings tying the ecosystem together */}
        <mesh rotation={[Math.PI / 2.2, 0, 0]} position={[0, 0.05, 0]}>
          <torusGeometry args={[2.85, 0.015, 12, 96]} />
          <meshBasicMaterial color="#008CFF" transparent opacity={0.38} />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0, 0]} position={[0, -0.02, 0]}>
          <torusGeometry args={[3.22, 0.018, 6, 8]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.28} />
        </mesh>
      </ConstellationRig>

      <Sparkles
        count={isMobile ? 30 : 75}
        scale={[7.5, 4.5, 4]}
        size={2}
        speed={reducedMotion ? 0 : 0.3}
        color="#00E5FF"
      />
    </>
  )
}
