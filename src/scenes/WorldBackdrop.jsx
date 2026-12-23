import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import { useDeviceProfile } from '../utils/useDeviceProfile'

gsap.registerPlugin(ScrollTrigger)

function CyberWaveGrid({ reducedMotion }) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#00E5FF') },
        uSecondary: { value: new THREE.Color('#006EFF') },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vDist;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave = sin(pos.x * 0.25 + uTime * 0.9) * cos(pos.y * 0.22 - uTime * 0.7) * 0.45;
          pos.z += wave;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uSecondary;
        varying vec2 vUv;
        varying float vDist;
        void main() {
          vec2 grid = abs(fract(vUv * 42.0 - 0.5) - 0.5) / fwidth(vUv * 42.0);
          float line = min(grid.x, grid.y);
          float alpha = 1.0 - min(line, 1.0);
          float fade = smoothstep(55.0, 6.0, vDist);
          vec3 col = mix(uSecondary, uColor, alpha * 0.75);
          gl_FragColor = vec4(col, alpha * fade * 0.34);
        }
      `,
      transparent: true,
      depthWrite: false,
    })
  }, [])

  useEffect(() => () => material.dispose(), [material])

  useFrame(({ clock }) => {
    if (!reducedMotion) {
      material.uniforms.uTime.value = clock.elapsedTime
    }
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5.2, -12]} material={material}>
      <planeGeometry args={[100, 100, 48, 48]} />
    </mesh>
  )
}

function InstancedDataStream({ count, reducedMotion }) {
  const meshRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const seeds = useMemo(() => {
    const arr = []
    for (let i = 0; i < count; i++) {
      arr.push({
        x: ((i * 73) % 42) - 21,
        y: ((i * 41) % 22) - 11,
        z: 14 - ((i * 19) % 52),
        speed: 0.28 + ((i * 13) % 10) * 0.05,
        scale: 0.032 + ((i * 7) % 5) * 0.015,
        phase: i * 0.7,
      })
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = reducedMotion ? 0 : clock.elapsedTime
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i]
      const y = s.y + Math.sin(t * s.speed + s.phase) * 0.7
      dummy.position.set(s.x, y, s.z)
      dummy.rotation.set(t * 0.35 + s.phase, t * 0.45, 0)
      dummy.scale.setScalar(s.scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#00E5FF" transparent opacity={0.48} />
    </instancedMesh>
  )
}

function HexEncryptionGates({ reducedMotion }) {
  const groupRef = useRef(null)
  const gates = useMemo(
    () => [
      { z: 4, radius: 7.4, color: '#008CFF', speed: 0.14 },
      { z: -4, radius: 6.4, color: '#00E5FF', speed: -0.18 },
      { z: -12, radius: 8.2, color: '#006EFF', speed: 0.12 },
      { z: -20, radius: 6.8, color: '#00E5FF', speed: -0.16 },
      { z: -28, radius: 7.4, color: '#008CFF', speed: 0.15 },
    ],
    []
  )

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return
    const t = clock.elapsedTime
    groupRef.current.children.forEach((child, idx) => {
      const g = gates[idx]
      if (!g) return
      child.rotation.z = t * g.speed
      child.rotation.x = Math.sin(t * 0.25 + idx) * 0.08
    })
  })

  return (
    <group ref={groupRef}>
      {gates.map((gate, idx) => (
        <group key={idx} position={[0, 0, gate.z]}>
          {/* Outer Hexagonal Mainframe Gate */}
          <mesh>
            <torusGeometry args={[gate.radius, 0.032, 6, 6]} />
            <meshBasicMaterial color={gate.color} transparent opacity={0.32} />
          </mesh>
          {/* Inner Telemetry Arc */}
          <mesh rotation={[0, 0, Math.PI / 3]}>
            <torusGeometry args={[gate.radius * 0.84, 0.014, 8, 64, Math.PI * 1.25]} />
            <meshBasicMaterial color="#00E5FF" transparent opacity={0.24} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function CyberConduitPillars() {
  const towersRef = useRef(null)
  const stripsRef = useRef(null)
  const count = 26

  useEffect(() => {
    const towers = towersRef.current
    const strips = stripsRef.current
    if (!towers || !strips) return
    const dummy = new THREE.Object3D()

    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const depthIdx = Math.floor(i / 2)
      const h = 10 + ((i * 5) % 9)
      const x = side * (9.8 + (i % 3) * 2.5)
      const z = 9 - depthIdx * 3.5

      dummy.position.set(x, -4.5 + h / 2, z)
      dummy.scale.set(0.85, h, 0.85)
      dummy.rotation.set(0, side * 0.18, 0)
      dummy.updateMatrix()
      towers.setMatrixAt(i, dummy.matrix)

      dummy.position.set(x - side * 0.44, -4.5 + h / 2, z)
      dummy.scale.set(0.05, h * 0.94, 0.05)
      dummy.rotation.set(0, side * 0.18, 0)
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
          color="#040b16"
          metalness={0.88}
          roughness={0.3}
          emissive="#003b7a"
          emissiveIntensity={0.14}
        />
      </instancedMesh>
      <instancedMesh ref={stripsRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.45} />
      </instancedMesh>
    </group>
  )
}

function ScrollCameraRig({ scrollRef, pointerRef, reducedMotion }) {
  const { camera } = useThree()

  useFrame((state, delta) => {
    const p = scrollRef.current.progress
    const targetZ = 14 - p * 36
    const targetY = 0.65 + Math.sin(p * Math.PI * 2) * 1.05
    const targetX = Math.sin(p * Math.PI * 1.5) * 1.5 + (reducedMotion ? 0 : pointerRef.current.x * 0.16)
    const lookZ = targetZ - 11

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, delta)
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY + (reducedMotion ? 0 : pointerRef.current.y * 0.1),
      3.2,
      delta
    )
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.2, delta)
    camera.lookAt(targetX * 0.25, targetY * 0.2, lookZ)
  })

  return null
}

export default function WorldBackdrop() {
  const { isMobile, reducedMotion, webgl, dpr, lowBandwidth } = useDeviceProfile()
  const scrollRef = useRef({ progress: 0 })
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reducedMotion || lowBandwidth) return
    ScrollTrigger.config({ ignoreMobileResize: true })
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.75,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        scrollRef.current.progress = self.progress
      },
    })

    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      trigger.kill()
      window.removeEventListener('pointermove', onMove)
    }
  }, [reducedMotion, lowBandwidth])

  if (!webgl || lowBandwidth) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_75%_15%,rgba(0,140,255,0.18),transparent_45%),radial-gradient(circle_at_20%_80%,rgba(0,229,255,0.12),transparent_45%),#02050A]"
      />
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.65, 14], fov: 50, near: 0.1, far: 80 }}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <color attach="background" args={['#02050a']} />
        <fogExp2 attach="fog" args={['#02050a', 0.048]} />
        <ambientLight intensity={0.4} color="#0a203d" />
        <directionalLight position={[6, 10, 8]} intensity={1.4} color="#008CFF" />
        <pointLight position={[0, 4, -8]} intensity={22} distance={30} color="#00E5FF" />

        <InstancedDataStream count={isMobile ? 85 : 220} reducedMotion={reducedMotion} />
        <HexEncryptionGates reducedMotion={reducedMotion} />
        <CyberConduitPillars />
        <CyberWaveGrid reducedMotion={reducedMotion} />

        <ScrollCameraRig
          scrollRef={scrollRef}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  )
}
