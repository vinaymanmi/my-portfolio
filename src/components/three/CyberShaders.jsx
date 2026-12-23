import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Custom GLSL Fresnel + Scanline Hologram Shield Material.
 * Produces view-dependent Unreal-Engine-style rim illumination without heavy post-processing.
 */
export function HoloFresnelShell({
  radius = 1,
  color = '#00E5FF',
  opacity = 0.24,
  geometryType = 'sphere',
  wireOverlay = true,
}) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vWorldPos;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPosition = -mvPosition.xyz;
          vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vWorldPos;
        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.4);
          float scan = 0.55 + 0.45 * sin(vWorldPos.y * 18.0 - uTime * 3.5);
          float alpha = clamp(fresnel * (uOpacity * 1.8) + scan * 0.04, 0.0, 0.75);
          gl_FragColor = vec4(uColor * (1.0 + fresnel * 0.6), alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
  }, [color, opacity])

  useEffect(() => {
    return () => material.dispose()
  }, [material])

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime
  })

  return (
    <group>
      <mesh material={material}>
        {geometryType === 'icosahedron' ? (
          <icosahedronGeometry args={[radius, 1]} />
        ) : (
          <sphereGeometry args={[radius, 28, 28]} />
        )}
      </mesh>
      {wireOverlay && (
        <mesh>
          <icosahedronGeometry args={[radius * 1.01, 1]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
        </mesh>
      )}
    </group>
  )
}
