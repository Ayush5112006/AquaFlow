import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import {
  BOTTLE_CONSTANTS,
  createBottleLabelTexture,
  createCapRibMatrices,
  createCapShellGeometry,
  createDropletMatrices,
  createInnerWallGeometry,
  createNeckThreadsGeometry,
  createOuterBottleGeometry,
  createSoftShadowTexture,
  createTamperRingGeometry,
  createWaterSurfaceGeometry,
  createWaterVolumeGeometry,
  sampleBodyRadiusAtY,
} from './bottleGeometry'

function buildSplashParticles(count = 24) {
  const items = []
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.25
    const tier = i % 3
    const baseRadius = 0.72 + tier * 0.22 + (i % 2) * 0.08
    const baseY = -0.35 + ((i * 7) % count) / count * 1.95
    const size = 0.016 + (i % 4) * 0.007
    items.push({ angle, baseRadius, baseY, size, phase: i * 0.55 })
  }
  return items
}

/**
 * Persistent 3D PET bottle scene driven directly by a GSAP-mutated `storyStateRef`
 * for 60fps scroll choreography without React render thrashing.
 */
export function ScrollBottleModel({
  brandName = 'AquaFlow',
  quality = 'high',
  storyStateRef,
}) {
  const bottleGroupRef = useRef(null)
  const capGroupRef = useRef(null)
  const waterMeshRef = useRef(null)
  const waterSurfaceRef = useRef(null)
  const dropletsMeshRef = useRef(null)
  const dropletsMatRef = useRef(null)
  const capRibsMeshRef = useRef(null)
  const splashMeshRef = useRef(null)
  const splashMatRef = useRef(null)
  const rippleRingRef = useRef(null)
  const rippleMatRef = useRef(null)
  const shadowMeshRef = useRef(null)
  const specularLightRef = useRef(null)
  const rimLightRef = useRef(null)

  const sloshRef = useRef({ x: 0, z: 0, vx: 0, vz: 0 })
  const dummyRef = useRef(new THREE.Object3D())

  const isMobileQuality = quality === 'mobile'
  const radialSegments = isMobileQuality ? 32 : 52
  const dropletCount = isMobileQuality ? 64 : 170
  const ribCount = isMobileQuality ? 26 : 36
  const splashCount = isMobileQuality ? 14 : 26

  const assets = useMemo(() => {
    const outerGeo = createOuterBottleGeometry(radialSegments)
    const innerGeo = createInnerWallGeometry(Math.max(26, radialSegments - 8))
    const threadsGeo = createNeckThreadsGeometry()
    const waterVolumeGeo = createWaterVolumeGeometry(radialSegments)
    const waterSurfaceGeo = createWaterSurfaceGeometry(
      radialSegments,
      isMobileQuality ? 8 : 12,
    )
    const capShellGeo = createCapShellGeometry(Math.max(28, radialSegments - 8))
    const tamperRingGeo = createTamperRingGeometry(Math.max(26, radialSegments - 12))
    const labelGeo = new THREE.CylinderGeometry(
      BOTTLE_CONSTANTS.labelRadius,
      BOTTLE_CONSTANTS.labelRadius,
      BOTTLE_CONSTANTS.labelHeight,
      radialSegments,
      1,
      true,
    )
    const dropletGeo = new THREE.SphereGeometry(
      1,
      isMobileQuality ? 7 : 10,
      isMobileQuality ? 6 : 8,
    )
    const capRibGeo = new THREE.BoxGeometry(0.011, 0.215, 0.011)
    const rippleRingGeo = new THREE.RingGeometry(0.46, 0.5, 48)
    const labelTexture = createBottleLabelTexture(brandName)
    const shadowTexture = createSoftShadowTexture()
    const dropletMatrices = createDropletMatrices(dropletCount)
    const capRibMatrices = createCapRibMatrices(ribCount)
    const splashParticles = buildSplashParticles(splashCount)

    return {
      outerGeo,
      innerGeo,
      threadsGeo,
      waterVolumeGeo,
      waterSurfaceGeo,
      capShellGeo,
      tamperRingGeo,
      labelGeo,
      dropletGeo,
      capRibGeo,
      rippleRingGeo,
      labelTexture,
      shadowTexture,
      dropletMatrices,
      capRibMatrices,
      splashParticles,
    }
  }, [brandName, dropletCount, isMobileQuality, radialSegments, ribCount, splashCount])

  useEffect(() => {
    return () => {
      assets.outerGeo.dispose()
      assets.innerGeo.dispose()
      assets.threadsGeo.dispose()
      assets.waterVolumeGeo.dispose()
      assets.waterSurfaceGeo.dispose()
      assets.capShellGeo.dispose()
      assets.tamperRingGeo.dispose()
      assets.labelGeo.dispose()
      assets.dropletGeo.dispose()
      assets.capRibGeo.dispose()
      assets.rippleRingGeo.dispose()
      if (assets.labelTexture) {
        assets.labelTexture.userData.disposed = true
        assets.labelTexture.dispose()
      }
      if (assets.shadowTexture) assets.shadowTexture.dispose()
    }
  }, [assets])

  useEffect(() => {
    if (dropletsMeshRef.current) {
      assets.dropletMatrices.forEach((matrix, idx) => {
        dropletsMeshRef.current.setMatrixAt(idx, matrix)
      })
      dropletsMeshRef.current.instanceMatrix.needsUpdate = true
    }

    if (capRibsMeshRef.current) {
      assets.capRibMatrices.forEach((matrix, idx) => {
        capRibsMeshRef.current.setMatrixAt(idx, matrix)
      })
      capRibsMeshRef.current.instanceMatrix.needsUpdate = true
    }
  }, [assets])

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const s = storyStateRef.current

    // 1. Position, rotate, tilt & scale main bottle assembly
    const bottle = bottleGroupRef.current
    if (bottle) {
      bottle.position.set(s.bottleX, s.bottleY, 0)
      bottle.rotation.set(s.bottleTiltX, s.bottleRotY, s.bottleTiltZ)
      bottle.scale.setScalar(s.bottleScale)
    }

    // 2. Drive separate 3D screw cap unscrewing & separation
    const cap = capGroupRef.current
    if (cap) {
      cap.position.set(s.capOffsetX, BOTTLE_CONSTANTS.capBaseY + s.capLiftY, 0)
      cap.rotation.set(0, s.capRotY, s.capTiltZ)
    }

    // 3. Fade condensation droplets cleanly in Scene 1 and out in Scene 5
    if (dropletsMatRef.current) {
      dropletsMatRef.current.opacity = Math.max(0, Math.min(1, s.dropletsOpacity)) * 0.78
    }

    // 4. Camera choreography
    const { camera } = state
    camera.position.set(s.camX, s.camY, s.camZ)
    camera.lookAt(s.bottleX * 0.35, s.lookAtY, 0)

    // 5. Studio lighting sweeps highlighting transparent PET contours
    if (specularLightRef.current) {
      specularLightRef.current.position.set(s.specularSweep, 1.8, 3.2)
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = s.rimLightIntensity
    }

    // 6. Ground shadow tracks vertical bottle travel
    if (shadowMeshRef.current) {
      const groundVisibility = Math.max(0, 1 - Math.abs(s.bottleY) * 0.32)
      const shadowScale = 0.9 + (1 - Math.min(1, Math.abs(s.bottleY))) * 0.15
      shadowMeshRef.current.position.x = s.bottleX
      shadowMeshRef.current.scale.set(shadowScale, shadowScale, 1)
      shadowMeshRef.current.material.opacity = groundVisibility * 0.85
    }

    // 7. Ambient & Scene-4 water splash droplet particles
    const splashMesh = splashMeshRef.current
    const splashMat = splashMatRef.current
    if (splashMesh && splashMat) {
      const visible = s.splashBurstOpacity > 0.01
      splashMesh.visible = visible
      splashMat.opacity = Math.max(0, Math.min(1, s.splashBurstOpacity)) * 0.8

      if (visible) {
        const dummy = dummyRef.current
        assets.splashParticles.forEach((p, idx) => {
          const orbitAngle = p.angle + t * 0.22
          const radial = p.baseRadius * s.splashBurstScale
          const floatY = p.baseY + Math.sin(t * 1.8 + p.phase) * 0.08
          dummy.position.set(
            Math.cos(orbitAngle) * radial,
            floatY,
            Math.sin(orbitAngle) * radial,
          )
          dummy.rotation.set(0, -orbitAngle, 0)
          dummy.scale.set(p.size, p.size * 1.28, p.size)
          dummy.updateMatrix()
          splashMesh.setMatrixAt(idx, dummy.matrix)
        })
        splashMesh.instanceMatrix.needsUpdate = true
      }
    }

    // 8. Expanding subtle meniscus halo ring in Scene 4
    if (rippleRingRef.current && rippleMatRef.current) {
      const ringAlpha = Math.max(0, (s.waterRippleStrength - 0.5) * 0.7)
      rippleRingRef.current.visible = ringAlpha > 0.02
      if (ringAlpha > 0.02) {
        const pulse = (t * 0.55) % 1
        const ringScale = 0.85 + pulse * 0.9
        rippleRingRef.current.scale.set(ringScale, ringScale, 1)
        rippleMatRef.current.opacity = (1 - pulse) * 0.45 * Math.min(1, ringAlpha)
      }
    }

    // 9. Damped spring water slosh & ripple inside bottle
    const targetSloshX = -s.bottleTiltX * 1.35
    const targetSloshZ = -s.bottleTiltZ * 1.35
    const slosh = sloshRef.current
    slosh.vx += (targetSloshX - slosh.x) * 18 * safeDelta - slosh.vx * 4.5 * safeDelta
    slosh.vz += (targetSloshZ - slosh.z) * 18 * safeDelta - slosh.vz * 4.5 * safeDelta
    slosh.x += slosh.vx * safeDelta
    slosh.z += slosh.vz * safeDelta

    const rippleAmp = s.waterRippleStrength

    if (waterMeshRef.current) {
      const geo = waterMeshRef.current.geometry
      const posAttr = geo.attributes.position
      const base = geo.userData.basePositions
      const blendStart = 0.32
      const blendSpan = BOTTLE_CONSTANTS.waterFillY - blendStart

      for (let i = 0; i < posAttr.count; i += 1) {
        const idx = i * 3
        const bx = base[idx]
        const by = base[idx + 1]
        const bz = base[idx + 2]

        if (by <= blendStart) {
          posAttr.array[idx] = bx
          posAttr.array[idx + 1] = by
          posAttr.array[idx + 2] = bz
          continue
        }

        const w = Math.min(1, (by - blendStart) / blendSpan)
        const ripple =
          (Math.sin(bx * 5.2 + t * 2.6) * 0.004 + Math.cos(bz * 5.2 - t * 2.2) * 0.004) *
          rippleAmp
        const ny = by + (bx * slosh.z - bz * slosh.x + ripple) * w

        const maxRadius = Math.max(0.1, sampleBodyRadiusAtY(ny) - 0.024)
        const currRadius = Math.hypot(bx, bz)
        const radialScale = currRadius > maxRadius ? maxRadius / currRadius : 1

        posAttr.array[idx] = bx * radialScale
        posAttr.array[idx + 1] = ny
        posAttr.array[idx + 2] = bz * radialScale
      }
      posAttr.needsUpdate = true
    }

    if (waterSurfaceRef.current) {
      const surfGeo = waterSurfaceRef.current.geometry
      const surfPos = surfGeo.attributes.position
      const base = surfGeo.userData.basePositions

      for (let i = 0; i < surfPos.count; i += 1) {
        const idx = i * 3
        const bx = base[idx]
        const by = base[idx + 1]
        const bz = base[idx + 2]

        const radialDist = Math.hypot(bx, bz)
        const ripple =
          (Math.sin(radialDist * 14 - t * 3.2) * 0.0036 +
            Math.cos(bx * 6.5 + t * 2.3) * 0.0026) *
          rippleAmp
        const ny = by + (bx * slosh.z - bz * slosh.x) + ripple

        const maxRadius = Math.max(
          0.1,
          sampleBodyRadiusAtY(BOTTLE_CONSTANTS.waterFillY + ny) - 0.024,
        )
        const radialScale = radialDist > maxRadius ? maxRadius / radialDist : 1

        surfPos.array[idx] = bx * radialScale
        surfPos.array[idx + 1] = ny
        surfPos.array[idx + 2] = bz * radialScale
      }

      surfPos.needsUpdate = true
      surfGeo.computeVertexNormals()
    }
  })

  return (
    <group>
      {/* Dynamic Studio & Aqua Lighting */}
      <ambientLight intensity={0.48} color="#E9FAF7" />
      <directionalLight position={[4.5, 6.5, 5.5]} intensity={1.35} color="#FFFFFF" />
      <directionalLight position={[-4.2, 2.0, -3.5]} intensity={0.9} color="#D8F0FF" />
      <pointLight
        ref={specularLightRef}
        position={[-3.0, 1.8, 3.2]}
        intensity={4.8}
        distance={11}
        color="#FFFFFF"
      />
      <pointLight
        ref={rimLightRef}
        position={[-3.0, -0.3, -2.5]}
        intensity={2.4}
        distance={10}
        color="#80E5D6"
      />

      {/* Soft ground shadow */}
      {assets.shadowTexture && (
        <mesh
          ref={shadowMeshRef}
          position={[0, BOTTLE_CONSTANTS.baseY - 0.16, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[2.2, 2.2]} />
          <meshBasicMaterial
            map={assets.shadowTexture}
            transparent
            opacity={0.85}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Main Bottle Assembly */}
      <group ref={bottleGroupRef}>
        {/* Inner PET wall silhouette */}
        <mesh geometry={assets.innerGeo} renderOrder={1}>
          <meshPhysicalMaterial
            color="#D8F0FF"
            transparent
            opacity={0.14}
            roughness={0.08}
            metalness={0}
            clearcoat={0.9}
            clearcoatRoughness={0.06}
            envMapIntensity={1.6}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Internal water volume */}
        <mesh ref={waterMeshRef} geometry={assets.waterVolumeGeo} renderOrder={2}>
          <meshPhysicalMaterial
            color="#99EAF0"
            attenuationColor="#00AFA5"
            attenuationDistance={1.4}
            transparent
            opacity={0.46}
            roughness={0.05}
            metalness={0}
            ior={1.333}
            reflectivity={0.75}
            clearcoat={0.95}
            clearcoatRoughness={0.05}
            envMapIntensity={1.85}
            depthWrite={false}
          />
        </mesh>

        {/* Water meniscus surface */}
        <mesh
          ref={waterSurfaceRef}
          geometry={assets.waterSurfaceGeo}
          position={[0, BOTTLE_CONSTANTS.waterFillY, 0]}
          renderOrder={3}
        >
          <meshPhysicalMaterial
            color="#D8F8FC"
            transparent
            opacity={0.76}
            roughness={0.03}
            metalness={0.05}
            ior={1.333}
            reflectivity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={2.85}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Subtle expanding water ripple ring around bottle in Scene 4 */}
        <mesh
          ref={rippleRingRef}
          geometry={assets.rippleRingGeo}
          position={[0, BOTTLE_CONSTANTS.waterFillY + 0.04, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          renderOrder={3}
          visible={false}
        >
          <meshBasicMaterial
            ref={rippleMatRef}
            color="#00AFA5"
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Outer transparent PET shell */}
        <mesh geometry={assets.outerGeo} renderOrder={4}>
          <meshPhysicalMaterial
            color="#F2FBFF"
            transparent
            opacity={0.26}
            roughness={0.05}
            metalness={0.02}
            ior={1.49}
            reflectivity={0.95}
            clearcoat={1}
            clearcoatRoughness={0.03}
            envMapIntensity={2.75}
            depthWrite={false}
          />
        </mesh>

        {/* Helical PET neck threads */}
        <mesh geometry={assets.threadsGeo} renderOrder={4}>
          <meshPhysicalMaterial
            color="#D8F0FF"
            transparent
            opacity={0.5}
            roughness={0.09}
            metalness={0.02}
            clearcoat={1}
            envMapIntensity={2.1}
            depthWrite={false}
          />
        </mesh>

        {/* Tamper-evident breakaway ring */}
        <mesh
          geometry={assets.tamperRingGeo}
          position={[0, BOTTLE_CONSTANTS.tamperRingY, 0]}
          renderOrder={5}
        >
          <meshPhysicalMaterial
            color="#00AFA5"
            roughness={0.26}
            metalness={0.05}
            clearcoat={0.5}
            clearcoatRoughness={0.2}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Bottle wraparound label */}
        {assets.labelTexture && (
          <mesh
            geometry={assets.labelGeo}
            position={[0, BOTTLE_CONSTANTS.labelCenterY, 0]}
            rotation={[0, Math.PI, 0]}
            renderOrder={5}
          >
            <meshPhysicalMaterial
              map={assets.labelTexture}
              transparent
              roughness={0.24}
              metalness={0.04}
              clearcoat={0.65}
              clearcoatRoughness={0.14}
              envMapIntensity={1.1}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Exterior condensation droplets (faded in during Scene 1) */}
        <instancedMesh
          ref={dropletsMeshRef}
          args={[assets.dropletGeo, null, assets.dropletMatrices.length]}
          renderOrder={6}
        >
          <meshPhysicalMaterial
            ref={dropletsMatRef}
            color="#FFFFFF"
            transparent
            opacity={0}
            roughness={0.02}
            metalness={0.04}
            ior={1.333}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={2.9}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Orbiting water splash & floating droplets around bottle (Scenes 3–4) */}
        <instancedMesh
          ref={splashMeshRef}
          args={[assets.dropletGeo, null, assets.splashParticles.length]}
          renderOrder={6}
          visible={false}
        >
          <meshPhysicalMaterial
            ref={splashMatRef}
            color="#E9FAF7"
            transparent
            opacity={0}
            roughness={0.03}
            metalness={0.05}
            ior={1.333}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={2.8}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Separate 3D Aqua-Blue Screw Cap Object */}
        <group
          ref={capGroupRef}
          name="ScrollBottleScrewCap"
          position={[0, BOTTLE_CONSTANTS.capBaseY, 0]}
        >
          <mesh geometry={assets.capShellGeo} renderOrder={7}>
            <meshPhysicalMaterial
              color="#00A7AE"
              roughness={0.22}
              metalness={0.04}
              clearcoat={0.65}
              clearcoatRoughness={0.16}
              envMapIntensity={1.35}
            />
          </mesh>

          <mesh position={[0, 0.258, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={7}>
            <ringGeometry args={[0.138, 0.18, 36]} />
            <meshPhysicalMaterial
              color="#80E5D6"
              roughness={0.28}
              metalness={0.04}
              clearcoat={0.4}
              transparent
              opacity={0.45}
            />
          </mesh>

          <instancedMesh
            ref={capRibsMeshRef}
            args={[assets.capRibGeo, null, assets.capRibMatrices.length]}
            renderOrder={7}
          >
            <meshPhysicalMaterial
              color="#00959C"
              roughness={0.24}
              metalness={0.04}
              clearcoat={0.55}
              envMapIntensity={1.2}
            />
          </instancedMesh>
        </group>
      </group>
    </group>
  )
}
