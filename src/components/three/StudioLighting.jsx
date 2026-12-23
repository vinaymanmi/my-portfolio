import { useEffect, useMemo } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

/**
 * Procedural Studio + Cyber Environment IBL using Lightformers (zero external HDRI fetches).
 */
export function CyberStudioEnvironment({ intensity = 0.85 }) {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={intensity}>
      {/* Overhead cool studio softbox */}
      <Lightformer
        form="rect"
        intensity={2.4}
        color="#F5F8FF"
        scale={[10, 4, 1]}
        position={[0, 6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {/* Left electric blue rim strip */}
      <Lightformer
        form="rect"
        intensity={3.5}
        color="#008CFF"
        scale={[8, 2.2, 1]}
        position={[-6, 2, -1]}
        rotation={[0, Math.PI / 2, 0]}
      />
      {/* Right neon cyan accent strip */}
      <Lightformer
        form="rect"
        intensity={3.2}
        color="#00E5FF"
        scale={[8, 2, 1]}
        position={[6, 1.8, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      />
      {/* Rear ring halo */}
      <Lightformer
        form="ring"
        intensity={2.2}
        color="#006EFF"
        scale={6}
        position={[0, 2, -6]}
      />
      {/* Subtle floor bounce */}
      <Lightformer
        form="rect"
        intensity={0.7}
        color="#07111F"
        scale={[14, 14, 1]}
        position={[0, -4, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </Environment>
  )
}

/**
 * Balanced cinematic 3-point + rim + atmospheric lighting rig.
 */
export function CinematicLighting({ keyIntensity = 2.4, accentColor = '#00E5FF' }) {
  return (
    <>
      <ambientLight intensity={0.35} color="#0b1f3a" />
      <hemisphereLight args={['#1d4f8c', '#030609', 0.55]} />
      <directionalLight
        position={[5, 7, 5]}
        intensity={keyIntensity}
        color="#F5F8FF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-6, 3, -4]} intensity={1.8} color="#008CFF" />
      <pointLight position={[0, 2.8, -3.5]} intensity={18} distance={14} decay={2} color={accentColor} />
      <pointLight position={[3.5, -1.5, 3]} intensity={10} distance={10} decay={2} color="#006EFF" />
    </>
  )
}

/**
 * Unreal Engine-inspired post-processing pipeline (Bloom + ACESFilmic Tone Mapping).
 */
export function BloomPipeline({ strength = 0.42, radius = 0.6, threshold = 0.85, enabled = true }) {
  const { gl, scene, camera, size } = useThree()

  const pipeline = useMemo(() => {
    if (!enabled) return null
    const composer = new EffectComposer(gl)
    const renderPass = new RenderPass(scene, camera)
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(Math.max(1, size.width), Math.max(1, size.height)),
      strength,
      radius,
      threshold
    )
    const outputPass = new OutputPass()
    composer.addPass(renderPass)
    composer.addPass(bloomPass)
    composer.addPass(outputPass)
    return { composer, bloomPass, outputPass }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene, camera, enabled])

  useEffect(() => {
    if (!pipeline) return
    pipeline.composer.setPixelRatio(gl.getPixelRatio())
    pipeline.composer.setSize(size.width, size.height)
    pipeline.bloomPass.resolution.set(Math.max(1, size.width), Math.max(1, size.height))
    pipeline.bloomPass.strength = strength
    pipeline.bloomPass.radius = radius
    pipeline.bloomPass.threshold = threshold
  }, [pipeline, gl, size.width, size.height, strength, radius, threshold])

  useEffect(() => {
    return () => {
      if (!pipeline) return
      pipeline.composer.dispose()
      pipeline.bloomPass.dispose()
      pipeline.outputPass.dispose()
    }
  }, [pipeline])

  useFrame(() => {
    if (pipeline) {
      pipeline.composer.render()
    }
  }, 1)

  return null
}
