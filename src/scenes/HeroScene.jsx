import { useEffect, useMemo, useRef } from 'react'
import { Float, MeshReflectorMaterial, RoundedBox, Sparkles } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { heroPanels } from '../data/content'
import { useDeviceProfile } from '../utils/useDeviceProfile'
import { drawCyberWingScreen, drawHoloPanel, drawWorkstationScreen, useCanvasTexture } from '../utils/canvasTextures'
import {
  BloomPipeline,
  CinematicLighting,
  CyberStudioEnvironment,
} from '../components/three/StudioLighting'
import { HoloFresnelShell } from '../components/three/CyberShaders'

function DeveloperLaptop({ reducedMotion }) {
  const groupRef = useRef(null)
  const keysRef = useRef(null)
  const lastDraw = useRef(0)

  const screenTexture = useCanvasTexture(1024, 640, (ctx, t) => drawWorkstationScreen(ctx, t, 1024, 640), [])
  const leftWingTex = useCanvasTexture(256, 200, (ctx) => drawCyberWingScreen(ctx, 256, 200, 'packets'), [])
  const rightWingTex = useCanvasTexture(256, 200, (ctx) => drawCyberWingScreen(ctx, 256, 200, 'hex'), [])

  // Build 5x13 keycap matrix with realistic staggered spacing
  useEffect(() => {
    const keys = keysRef.current
    if (!keys) return
    const dummy = new THREE.Object3D()
    let idx = 0
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        // Leave center of bottom row for wide spacebar
        if (r === 4 && c >= 4 && c <= 8) {
          dummy.scale.set(0.001, 0.001, 0.001)
          dummy.position.set(0, -10, 0)
        } else {
          const x = (c - 6) * 0.215 + (r % 2 === 1 ? 0.03 : 0)
          const z = -0.68 + r * 0.215
          dummy.scale.set(1, 1, 1)
          dummy.position.set(x, 0.11, z)
        }
        dummy.updateMatrix()
        keys.setMatrixAt(idx++, dummy.matrix)
      }
    }
    keys.instanceMatrix.needsUpdate = true
  }, [])

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime
    const grp = groupRef.current
    if (grp && !reducedMotion) {
      const targetY = -0.34 + pointer.x * 0.14 + Math.sin(t * 0.45) * 0.05
      const targetX = 0.14 - pointer.y * 0.06 + Math.cos(t * 0.35) * 0.02
      grp.rotation.y = THREE.MathUtils.damp(grp.rotation.y, targetY, 3, delta)
      grp.rotation.x = THREE.MathUtils.damp(grp.rotation.x, targetX, 3, delta)
    }

    if (!reducedMotion && t - lastDraw.current > 0.08) {
      lastDraw.current = t
      const ctx = screenTexture.image.getContext('2d')
      drawWorkstationScreen(ctx, t, 1024, 640)
      screenTexture.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.58, 0.25]} rotation={[0.14, -0.34, 0]}>
      {/* Main CNC brushed titanium unibody chassis */}
      <RoundedBox args={[3.55, 0.16, 2.38]} radius={0.055} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#1b2a3e" metalness={0.92} roughness={0.22} />
      </RoundedBox>

      {/* Lower beveled dark trim plate */}
      <RoundedBox args={[3.42, 0.05, 2.26]} radius={0.03} position={[0, -0.068, 0]}>
        <meshStandardMaterial color="#091321" metalness={0.85} roughness={0.35} />
      </RoundedBox>

      {/* Side electric blue illuminated edge strips */}
      <mesh position={[-1.78, 0.01, 0]}>
        <boxGeometry args={[0.02, 0.024, 2.05]} />
        <meshBasicMaterial color="#00E5FF" toneMapped={false} />
      </mesh>
      <mesh position={[1.78, 0.01, 0]}>
        <boxGeometry args={[0.02, 0.024, 2.05]} />
        <meshBasicMaterial color="#008CFF" toneMapped={false} />
      </mesh>
      {/* Front under-chassis lightbar */}
      <mesh position={[0, -0.04, 1.19]}>
        <boxGeometry args={[2.3, 0.022, 0.02]} />
        <meshBasicMaterial color="#00E5FF" toneMapped={false} />
      </mesh>

      {/* Recessed keyboard well */}
      <RoundedBox args={[3.02, 0.03, 1.24]} radius={0.02} position={[0, 0.075, -0.26]}>
        <meshStandardMaterial color="#050b14" metalness={0.6} roughness={0.45} />
      </RoundedBox>

      {/* Backlit mechanical keys (instanced) */}
      <instancedMesh ref={keysRef} args={[null, null, 65]} castShadow>
        <boxGeometry args={[0.17, 0.042, 0.165]} />
        <meshStandardMaterial
          color="#0b1728"
          metalness={0.45}
          roughness={0.35}
          emissive="#008CFF"
          emissiveIntensity={0.65}
        />
      </instancedMesh>

      {/* Dedicated glowing Spacebar */}
      <mesh position={[0, 0.11, 0.18]}>
        <boxGeometry args={[1.02, 0.042, 0.165]} />
        <meshStandardMaterial
          color="#0c1b30"
          metalness={0.45}
          roughness={0.32}
          emissive="#00E5FF"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Precision glass trackpad + cyan rim */}
      <mesh position={[0, 0.083, 0.72]}>
        <boxGeometry args={[1.18, 0.014, 0.62]} />
        <meshPhysicalMaterial
          color="#0a1829"
          metalness={0.35}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, 0.086, 0.72]}>
        <boxGeometry args={[1.2, 0.006, 0.64]} />
        <meshBasicMaterial color="#008CFF" transparent opacity={0.45} />
      </mesh>

      {/* Ruggedized Cyber-Deck Armored Corner Bumpers */}
      {[
        [-1.72, 0, -1.12],
        [1.72, 0, -1.12],
        [-1.72, 0, 1.12],
        [1.72, 0, 1.12],
      ].map((pos, i) => (
        <RoundedBox key={`bumper-${i}`} args={[0.24, 0.2, 0.24]} radius={0.03} position={pos}>
          <meshStandardMaterial color="#0a1626" metalness={0.85} roughness={0.35} />
        </RoundedBox>
      ))}

      {/* Tactical Rotary Hardware Kill-Switch Dial + Status LEDs beside trackpad */}
      <group position={[1.18, 0.095, 0.72]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.16, 0.045, 24]} />
          <meshStandardMaterial color="#2a3e58" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.024, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.13, 0.012, 8, 28]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>
      </group>
      {[-1.35, -1.2, -1.05].map((lx, i) => (
        <mesh key={`led-${i}`} position={[lx, 0.086, 0.72]}>
          <boxGeometry args={[0.07, 0.01, 0.035]} />
          <meshBasicMaterial color={i === 1 ? '#008CFF' : '#00E5FF'} toneMapped={false} />
        </mesh>
      ))}

      {/* Side-Mounted Encrypted Hardware Security Dongle */}
      <group position={[1.88, 0.01, -0.35]}>
        <RoundedBox args={[0.26, 0.065, 0.14]} radius={0.015}>
          <meshStandardMaterial color="#12263f" metalness={0.9} roughness={0.22} />
        </RoundedBox>
        <mesh position={[0.135, 0, 0]}>
          <boxGeometry args={[0.02, 0.032, 0.09]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>
      </group>

      {/* Dual Articulated Tactical RF / Wi-Fi Antennas with Signal Tips */}
      {[-1.56, 1.56].map((ax, i) => (
        <group key={`ant-${i}`} position={[ax, 0.12, -1.16]} rotation={[-0.12, 0, i === 0 ? 0.06 : -0.06]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.045, 0.055, 0.28, 16]} />
            <meshStandardMaterial color="#1c2d45" metalness={0.92} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.022, 0.036, 0.82, 14]} />
            <meshStandardMaterial color="#0c1726" metalness={0.75} roughness={0.32} />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <octahedronGeometry args={[0.048, 0]} />
            <meshBasicMaterial color="#00E5FF" toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Rear cooling exhaust vents + glowing cyan fins */}
      <RoundedBox args={[2.9, 0.08, 0.14]} radius={0.02} position={[0, 0.01, -1.16]}>
        <meshStandardMaterial color="#050b14" metalness={0.8} roughness={0.3} />
      </RoundedBox>
      {[-0.95, -0.48, 0, 0.48, 0.95].map((vx, i) => (
        <mesh key={i} position={[vx, 0.01, -1.23]}>
          <boxGeometry args={[0.32, 0.025, 0.02]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>
      ))}

      {/* Dual machined metallic barrel hinges */}
      <mesh position={[-1.05, 0.11, -1.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.052, 0.052, 0.42, 18]} />
        <meshStandardMaterial color="#384c68" metalness={0.95} roughness={0.18} />
      </mesh>
      <mesh position={[1.05, 0.11, -1.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.052, 0.052, 0.42, 18]} />
        <meshStandardMaterial color="#384c68" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* Articulated Display Lid */}
      <group position={[0, 0.11, -1.12]} rotation={[-0.2, 0, 0]}>
        {/* Outer brushed aluminum shell */}
        <RoundedBox
          args={[3.55, 2.28, 0.095]}
          radius={0.045}
          smoothness={4}
          position={[0, 1.14, 0]}
          castShadow
        >
          <meshStandardMaterial color="#1a293d" metalness={0.94} roughness={0.2} />
        </RoundedBox>

        {/* Lid illuminated cyan edge trim */}
        <mesh position={[-1.78, 1.14, 0]}>
          <boxGeometry args={[0.018, 2.02, 0.03]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>
        <mesh position={[1.78, 1.14, 0]}>
          <boxGeometry args={[0.018, 2.02, 0.03]} />
          <meshBasicMaterial color="#008CFF" toneMapped={false} />
        </mesh>
        <mesh position={[0, 2.28, 0]}>
          <boxGeometry args={[3.28, 0.018, 0.03]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>

        {/* Rear glowing logo crest */}
        <mesh position={[0, 1.18, -0.052]} rotation={[0, Math.PI, 0]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshBasicMaterial color="#00E5FF" wireframe toneMapped={false} />
        </mesh>

        {/* Dark glass display bezel */}
        <mesh position={[0, 1.14, 0.048]}>
          <planeGeometry args={[3.4, 2.12]} />
          <meshStandardMaterial color="#02050a" metalness={0.5} roughness={0.15} />
        </mesh>

        {/* Active animated high-resolution IDE display */}
        <mesh position={[0, 1.15, 0.052]}>
          <planeGeometry args={[3.22, 1.98]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>

        {/* Glossy protective glass reflection pane */}
        <mesh position={[0, 1.15, 0.058]}>
          <planeGeometry args={[3.24, 2.0]} />
          <meshPhysicalMaterial
            color="#a6dcff"
            transparent
            opacity={0.11}
            roughness={0.05}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.04}
            reflectivity={1}
          />
        </mesh>

        {/* Subtle webcam indicator */}
        <mesh position={[0, 2.22, 0.052]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </mesh>

        {/* Left & Right Deployable Holographic Cyber-Wing HUD Visors */}
        <group position={[-2.42, 1.24, 0.22]} rotation={[0, 0.34, 0]}>
          <mesh>
            <boxGeometry args={[1.05, 0.84, 0.02]} />
            <meshPhysicalMaterial
              color="#071d36"
              transparent
              opacity={0.42}
              metalness={0.2}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[1.0, 0.78]} />
            <meshBasicMaterial map={leftWingTex} transparent toneMapped={false} />
          </mesh>
        </group>

        <group position={[2.42, 1.24, 0.22]} rotation={[0, -0.34, 0]}>
          <mesh>
            <boxGeometry args={[1.05, 0.84, 0.02]} />
            <meshPhysicalMaterial
              color="#071d36"
              transparent
              opacity={0.42}
              metalness={0.2}
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[1.0, 0.78]} />
            <meshBasicMaterial map={rightWingTex} transparent toneMapped={false} />
          </mesh>
        </group>
      </group>

      {/* Screen spill illumination onto keyboard */}
      <pointLight position={[0, 1.25, -0.25]} color="#00E5FF" intensity={4.5} distance={4.5} />
    </group>
  )
}

function FloatingHoloPanel({ label, sub, pos, rot, index, reducedMotion }) {
  const groupRef = useRef(null)
  const accent = index % 2 === 0 ? '#00E5FF' : '#008CFF'
  const tex = useCanvasTexture(
    360,
    132,
    (ctx) => drawHoloPanel(ctx, 360, 132, label, sub, accent),
    [label, sub, accent]
  )

  useFrame(({ clock, pointer }, delta) => {
    const grp = groupRef.current
    if (!grp || reducedMotion) return
    const t = clock.elapsedTime
    const px = pos[0] + pointer.x * 0.06
    const py = pos[1] + pointer.y * 0.04 + Math.sin(t * 1.15 + index * 1.3) * 0.1
    grp.position.x = THREE.MathUtils.damp(grp.position.x, px, 3, delta)
    grp.position.y = THREE.MathUtils.damp(grp.position.y, py, 3, delta)
    grp.rotation.y = THREE.MathUtils.damp(
      grp.rotation.y,
      rot[1] + pointer.x * 0.07 + Math.sin(t * 0.6 + index) * 0.04,
      3,
      delta
    )
  })

  const w = label.length > 14 ? 1.52 : 1.18
  const h = 0.44

  return (
    <group ref={groupRef} position={pos} rotation={rot}>
      {/* Physical glass slab */}
      <mesh>
        <boxGeometry args={[w, h, 0.025]} />
        <meshPhysicalMaterial
          color="#0a2442"
          transparent
          opacity={0.42}
          roughness={0.08}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      {/* Front HUD graphic */}
      <mesh position={[0, 0, 0.015]}>
        <planeGeometry args={[w * 0.96, h * 0.92]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      {/* Illuminated top & bottom cyan rails */}
      <mesh position={[0, h / 2 + 0.008, 0]}>
        <boxGeometry args={[w, 0.012, 0.032]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <mesh position={[0, -h / 2 - 0.008, 0]}>
        <boxGeometry args={[w * 0.65, 0.01, 0.032]} />
        <meshBasicMaterial color="#006EFF" toneMapped={false} />
      </mesh>
    </group>
  )
}

function EnergyRings({ reducedMotion }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const hexRef = useRef(null)

  useFrame(({ clock }) => {
    if (reducedMotion) return
    const t = clock.elapsedTime
    if (outerRef.current) {
      outerRef.current.rotation.z = t * 0.22
      outerRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 0.3) * 0.06
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.36
      innerRef.current.rotation.y = Math.cos(t * 0.25) * 0.14
    }
    if (hexRef.current) {
      hexRef.current.rotation.z = t * 0.18
    }
  })

  return (
    <group position={[0, -0.35, -0.3]}>
      <mesh ref={outerRef} rotation={[Math.PI / 2.25, 0, 0]}>
        <torusGeometry args={[3.35, 0.022, 16, 120]} />
        <meshBasicMaterial color="#008CFF" toneMapped={false} />
      </mesh>
      <mesh ref={innerRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.65, 0.016, 12, 96, Math.PI * 1.45]} />
        <meshBasicMaterial color="#00E5FF" toneMapped={false} />
      </mesh>
      {/* Tactical Hexagonal Cyber-Shield Perimeter Ring */}
      <mesh ref={hexRef} position={[0, -1.55, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.8, 0.024, 6, 6]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.45} toneMapped={false} />
      </mesh>
    </group>
  )
}

function FloatingCodeFragments({ reducedMotion }) {
  const snippets = useMemo(
    () => [
      { code: '<Canvas />', pos: [-3.6, 2.25, -1.6] },
      { code: 'async / await', pos: [3.5, 2.15, -1.8] },
      { code: '{ MERN }', pos: [-3.9, -1.5, -1.1] },
      { code: 'Three.js', pos: [3.75, -1.45, -1.3] },
    ],
    []
  )

  return (
    <>
      {snippets.map((item, idx) => (
        <Float
          key={item.code}
          speed={reducedMotion ? 0 : 1.6 + idx * 0.2}
          floatIntensity={reducedMotion ? 0 : 0.7}
          rotationIntensity={reducedMotion ? 0 : 0.35}
        >
          <CodeBadge code={item.code} position={item.pos} index={idx} />
        </Float>
      ))}
    </>
  )
}

function CodeBadge({ code, position, index }) {
  const tex = useCanvasTexture(
    240,
    72,
    (ctx) => {
      ctx.clearRect(0, 0, 240, 72)
      ctx.fillStyle = 'rgba(3, 8, 16, 0.76)'
      ctx.fillRect(0, 0, 240, 72)
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)'
      ctx.lineWidth = 2
      ctx.strokeRect(2, 2, 236, 68)
      ctx.fillStyle = index % 2 === 0 ? '#00E5FF' : '#9BAFC4'
      ctx.font = '600 22px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(code, 120, 36)
    },
    [code, index]
  )

  return (
    <mesh position={position}>
      <planeGeometry args={[1.05, 0.32]} />
      <meshBasicMaterial map={tex} transparent opacity={0.85} />
    </mesh>
  )
}

function DigitalCitySkyline() {
  const towersRef = useRef(null)
  const stripsRef = useRef(null)
  const count = 64

  useEffect(() => {
    const towers = towersRef.current
    const strips = stripsRef.current
    if (!towers || !strips) return
    const dummy = new THREE.Object3D()

    for (let i = 0; i < count; i++) {
      const lane = i % 3
      const angle = ((i / count) - 0.5) * Math.PI * 1.15
      const radius = 8.8 + lane * 2.8 + ((i * 7) % 3) * 0.6
      const x = Math.sin(angle) * radius * 1.35
      const z = -Math.cos(angle) * radius - 1.5
      const h = 2.6 + ((i * 19) % 11) * 0.65
      const w = 0.48 + ((i * 11) % 4) * 0.16

      dummy.position.set(x, -2.1 + h / 2, z)
      dummy.scale.set(w, h, w)
      dummy.rotation.set(0, -angle * 0.4, 0)
      dummy.updateMatrix()
      towers.setMatrixAt(i, dummy.matrix)

      // Glowing rooftop / vertical cyber trim strip
      dummy.position.set(x, -2.1 + h + 0.04, z)
      dummy.scale.set(w * 0.92, 0.06, w * 0.92)
      dummy.updateMatrix()
      strips.setMatrixAt(i, dummy.matrix)
    }

    towers.instanceMatrix.needsUpdate = true
    strips.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <group>
      <instancedMesh ref={towersRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#061224"
          metalness={0.82}
          roughness={0.32}
          emissive="#003b7a"
          emissiveIntensity={0.28}
        />
      </instancedMesh>
      <instancedMesh ref={stripsRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#00E5FF" toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

function VolumetricBeams() {
  return (
    <group>
      <mesh position={[0, 2.8, -0.5]} rotation={[0, 0, 0]}>
        <coneGeometry args={[3.4, 7.2, 32, 1, true]} />
        <meshBasicMaterial
          color="#008CFF"
          transparent
          opacity={0.045}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[-2.2, 2.4, -2.2]} rotation={[0, 0, -0.18]}>
        <coneGeometry args={[2.1, 6.8, 24, 1, true]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.032}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

function HeroCameraRig({ reducedMotion, isMobile }) {
  const { camera, size } = useThree()

  useFrame(({ pointer }, delta) => {
    const targetZ = size.width < 560 ? 8.6 : isMobile ? 7.6 : 6.75
    const targetY = size.width < 560 ? 1.15 : 0.92
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3, delta)
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY + (reducedMotion ? 0 : pointer.y * 0.08),
      3,
      delta
    )
    if (!reducedMotion) {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.18, 2.6, delta)
    }
    camera.lookAt(0, 0.25, 0)
  })

  return null
}

function HoloThreatGlobe({ reducedMotion }) {
  const globeRef = useRef(null)
  useFrame(({ clock }) => {
    if (!globeRef.current || reducedMotion) return
    globeRef.current.rotation.y = clock.elapsedTime * 0.42
  })
  return (
    <group ref={globeRef} position={[-2.15, 2.15, -1.35]}>
      <HoloFresnelShell radius={0.56} color="#00E5FF" opacity={0.28} geometryType="sphere" />
      <mesh rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[0.78, 0.015, 10, 48]} />
        <meshBasicMaterial color="#008CFF" toneMapped={false} />
      </mesh>
    </group>
  )
}

export default function HeroScene() {
  const { isMobile, reducedMotion, lowBandwidth } = useDeviceProfile()

  return (
    <>
      <color attach="background" args={['#030609']} />
      <fogExp2 attach="fog" args={['#030609', 0.055]} />

      <CyberStudioEnvironment intensity={0.95} />
      <CinematicLighting keyIntensity={2.6} accentColor="#00E5FF" />
      <VolumetricBeams />

      {/* Main Hero 3D Workstation */}
      <Float
        speed={reducedMotion ? 0 : 1.45}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <DeveloperLaptop reducedMotion={reducedMotion} />
      </Float>

      {/* 7 Floating 3D Glass Holographic Panels */}
      {heroPanels.map((panel, index) => (
        <FloatingHoloPanel
          key={panel.id}
          {...panel}
          index={index}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Geometric satellites */}
      {[
        [-3.4, -0.1, -1.7],
        [3.35, 0.65, -2.0],
        [0, 3.1, -2.4],
      ].map((pos, idx) => (
        <Float
          key={idx}
          speed={reducedMotion ? 0 : 2.2 + idx * 0.3}
          rotationIntensity={reducedMotion ? 0 : 1.4}
        >
          <mesh position={pos}>
            <icosahedronGeometry args={[0.3, 0]} />
            <meshPhysicalMaterial
              color="#00E5FF"
              wireframe={idx !== 1}
              metalness={0.8}
              roughness={0.15}
              emissive="#008CFF"
              emissiveIntensity={0.75}
            />
          </mesh>
        </Float>
      ))}

      <EnergyRings reducedMotion={reducedMotion} />
      <HoloThreatGlobe reducedMotion={reducedMotion} />
      <FloatingCodeFragments reducedMotion={reducedMotion} />
      <DigitalCitySkyline />

      {/* Reflective Cyber Deck Floor (lightweight metallic fallback on mobile/low-bandwidth) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.1, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        {isMobile || lowBandwidth ? (
          <meshStandardMaterial color="#040b16" metalness={0.85} roughness={0.28} />
        ) : (
          <MeshReflectorMaterial
            blur={[340, 110]}
            resolution={512}
            mixBlur={1}
            mixStrength={32}
            roughness={0.55}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#040b16"
            metalness={0.75}
            mirror={0.62}
          />
        )}
      </mesh>
      <gridHelper args={[44, 52, '#008CFF', '#08203d']} position={[0, -2.08, 0]} />

      <Sparkles
        count={lowBandwidth ? 25 : isMobile ? 45 : 150}
        scale={[11, 6, 7]}
        size={2.4}
        speed={reducedMotion ? 0 : 0.45}
        color="#00E5FF"
      />

      <HeroCameraRig reducedMotion={reducedMotion} isMobile={isMobile} />

      <BloomPipeline
        strength={isMobile ? 0.32 : 0.46}
        radius={0.62}
        threshold={0.86}
        enabled={!reducedMotion && !lowBandwidth}
      />
    </>
  )
}
