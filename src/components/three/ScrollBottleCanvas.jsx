import { Environment, Lightformer } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { ScrollBottleModel } from './ScrollBottleModel'

/**
 * Lazy-loaded persistent WebGL Canvas hosting the scroll-controlled 3D bottle.
 */
export default function ScrollBottleCanvas({
  brandName,
  inViewport = true,
  resolvedQuality,
  storyStateRef,
  onCanvasCreated,
}) {
  return (
    <Canvas
      frameloop={inViewport ? 'always' : 'never'}
      dpr={resolvedQuality === 'mobile' ? [1, 1.35] : [1, 2]}
      camera={{ position: [0, 0.25, 5.4], fov: 36, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference:
          resolvedQuality === 'mobile' ? 'default' : 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={onCanvasCreated}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {/* Local procedural Lightformer softbox studio (offline-ready, zero network requests) */}
      <Environment
        resolution={resolvedQuality === 'mobile' ? 128 : 256}
        frames={1}
      >
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#FFFFFF"
          position={[-4.5, 0.8, 2.2]}
          rotation={[0, Math.PI / 2.6, 0]}
          scale={[0.9, 7.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.9}
          color="#D8F0FF"
          position={[4.4, 0.4, 2.4]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[1.1, 7, 1]}
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#E9FAF7"
          position={[0, 5.5, 0.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#80E5D6"
          position={[0, 0, -5]}
          scale={[6, 7.5, 1]}
        />
      </Environment>

      <ScrollBottleModel
        brandName={brandName}
        quality={resolvedQuality}
        storyStateRef={storyStateRef}
      />
    </Canvas>
  )
}
