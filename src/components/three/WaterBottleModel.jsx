import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from '../../utils/gsapConfig'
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

/**
 * Procedural 3D PET drinking water bottle assembly with dynamic water meniscus,
 * condensation droplets, separate GSAP-animated screw cap, and moving studio reflections.
 */
export function WaterBottleModel({
  brandName = 'AquaFlow',
  isOpen = false,
  quality = 'high',
  spinOffsetRef,
  onPhaseChange,
}) {
  const bottleGroupRef = useRef(null)
  const capGroupRef = useRef(null)
  const waterMeshRef = useRef(null)
  const waterSurfaceRef = useRef(null)
  const dropletsMeshRef = useRef(null)
  const capRibsMeshRef = useRef(null)
  const shadowMeshRef = useRef(null)
  const keySpecularLightRef = useRef(null)
  const aquaRimLightRef = useRef(null)

  const timelineRef = useRef(null)
  const animStateRef = useRef({
    idleWeight: 1,
    cameraLift: 0,
    meniscusPulse: 0,
  })
  const motionClockRef = useRef(0)
  const sloshRef = useRef({ x: 0, z: 0, vx: 0, vz: 0 })

  const isMobileQuality = quality === 'mobile'
  const radialSegments = isMobileQuality ? 36 : 56
  const dropletCount = isMobileQuality ? 85 : 185
  const ribCount = isMobileQuality ? 28 : 36

  // Build procedural geometries & label texture once per quality/brand setting
  const assets = useMemo(() => {
    const outerGeo = createOuterBottleGeometry(radialSegments)
    const innerGeo = createInnerWallGeometry(Math.max(28, radialSegments - 8))
    const threadsGeo = createNeckThreadsGeometry()
    const waterVolumeGeo = createWaterVolumeGeometry(radialSegments)
    const waterSurfaceGeo = createWaterSurfaceGeometry(radialSegments, isMobileQuality ? 8 : 12)
    const capShellGeo = createCapShellGeometry(Math.max(32, radialSegments - 8))
    const tamperRingGeo = createTamperRingGeometry(Math.max(28, radialSegments - 12))
    const labelGeo = new THREE.CylinderGeometry(
      BOTTLE_CONSTANTS.labelRadius,
      BOTTLE_CONSTANTS.labelRadius,
      BOTTLE_CONSTANTS.labelHeight,
      radialSegments,
      1,
      true,
    )
    const dropletGeo = new THREE.SphereGeometry(1, isMobileQuality ? 8 : 10, isMobileQuality ? 6 : 8)
    const capRibGeo = new THREE.BoxGeometry(0.011, 0.215, 0.011)
    const labelTexture = createBottleLabelTexture(brandName)
    const shadowTexture = createSoftShadowTexture()
    const dropletMatrices = createDropletMatrices(dropletCount)
    const capRibMatrices = createCapRibMatrices(ribCount)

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
      labelTexture,
      shadowTexture,
      dropletMatrices,
      capRibMatrices,
    }
  }, [brandName, dropletCount, isMobileQuality, radialSegments, ribCount])

  // Cleanly dispose GPU geometries & textures on change or unmount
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
      if (assets.labelTexture) {
        assets.labelTexture.userData.disposed = true
        assets.labelTexture.dispose()
      }
      if (assets.shadowTexture) assets.shadowTexture.dispose()
    }
  }, [assets])

  // Populate condensation droplet & cap grip rib InstancedMeshes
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

  // Build reversible GSAP timeline controlling bottle settling + cap unscrewing & separation
  useEffect(() => {
    const cap = capGroupRef.current
    if (!cap) return undefined

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onStart: () => onPhaseChange?.('opening'),
        onComplete: () => onPhaseChange?.('open'),
        onReverseComplete: () => onPhaseChange?.('closed'),
      })

      // 1. Settle bottle cleanly to upright stationary state and slightly elevate camera framing
      tl.to(
        animStateRef.current,
        {
          idleWeight: 0,
          cameraLift: 0.28,
          duration: 0.45,
          ease: 'power2.out',
        },
        0,
      )

      // 2. Rotate cap around neck while gradually climbing the helical threads
      tl.to(
        cap.rotation,
        {
          y: Math.PI * 4.5,
          duration: 1.15,
          ease: 'power2.inOut',
        },
        0.22,
      )
      tl.to(
        cap.position,
        {
          y: BOTTLE_CONSTANTS.capBaseY + 0.21,
          duration: 1.15,
          ease: 'power1.inOut',
        },
        0.22,
      )

      // 3. Separate cap cleanly upwards and slightly offset to expose open bottle rim
      tl.to(
        cap.position,
        {
          y: BOTTLE_CONSTANTS.capBaseY + 0.84,
          x: 0.22,
          duration: 0.68,
          ease: 'power3.out',
        },
        1.34,
      )
      tl.to(
        animStateRef.current,
        {
          meniscusPulse: 1,
          duration: 0.35,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
        1.32,
      )
      tl.to(
        cap.rotation,
        {
          z: -0.18,
          y: Math.PI * 4.85,
          duration: 0.68,
          ease: 'power2.out',
        },
        1.34,
      )

      timelineRef.current = tl
    })

    return () => {
      timelineRef.current = null
      ctx.revert()
    }
  }, [onPhaseChange])

  // Play forward to open or reverse cleanly to close on state toggle
  useEffect(() => {
    const tl = timelineRef.current
    if (!tl) return

    if (isOpen) {
      if (tl.progress() > 0 && tl.progress() < 1) {
        onPhaseChange?.('opening')
      }
      tl.play()
    } else {
      if (tl.progress() > 0) {
        onPhaseChange?.('closing')
      }
      tl.reverse()
    }
  }, [isOpen, onPhaseChange])

  // Frame loop: bottle float/tilt/rotation, camera drift, dynamic lights, and water slosh
  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const { idleWeight, cameraLift, meniscusPulse } = animStateRef.current

    motionClockRef.current += safeDelta * idleWeight
    const mt = motionClockRef.current

    const bottle = bottleGroupRef.current
    let currentTiltX = 0
    let currentTiltZ = 0
    let currentFloatY = 0

    if (bottle) {
      currentFloatY = Math.sin(mt * 1.15) * 0.085 * idleWeight
      currentTiltZ = Math.sin(mt * 0.72) * 0.06 * idleWeight
      currentTiltX = Math.cos(mt * 0.58) * 0.038 * idleWeight

      bottle.position.y = currentFloatY
      bottle.rotation.z = currentTiltZ
      bottle.rotation.x = currentTiltX

      // Combine gentle ambient rotation with smooth front alignment when opening
      const userSpin = spinOffsetRef?.current ?? 0
      bottle.rotation.y += safeDelta * 0.28 * idleWeight

      if (idleWeight < 0.99) {
        const nearestFront = Math.round(bottle.rotation.y / (Math.PI * 2)) * (Math.PI * 2)
        bottle.rotation.y = THREE.MathUtils.lerp(
          bottle.rotation.y,
          nearestFront,
          (1 - idleWeight) * 0.14,
        )
      }

      if (bottle.parent) {
        bottle.parent.rotation.y = THREE.MathUtils.lerp(
          bottle.parent.rotation.y,
          idleWeight < 0.05 ? 0 : userSpin,
          0.12,
        )
      }
    }

    // Subtle ground contact shadow scaling with bottle elevation
    if (shadowMeshRef.current) {
      const elevationScale = 1 - currentFloatY * 0.75
      shadowMeshRef.current.scale.set(elevationScale, elevationScale, 1)
      shadowMeshRef.current.material.opacity = 0.85 - currentFloatY * 1.4
    }

    // Camera gently moves around the bottle and lifts smoothly during open-cap view
    const { camera, pointer } = state
    const driftWeight = 0.35 + 0.65 * idleWeight
    const camX = Math.sin(t * 0.34) * 0.38 * driftWeight + pointer.x * 0.16
    const camY = 0.14 + Math.sin(t * 0.46) * 0.1 * driftWeight + cameraLift + pointer.y * 0.08
    const camZ = 5.05 + Math.cos(t * 0.34) * 0.16 * driftWeight

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.06)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.06)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.06)
    camera.lookAt(0, 0.06 + cameraLift * 0.7, 0)

    // Natural shifting reflections from orbiting accent lights
    if (keySpecularLightRef.current) {
      keySpecularLightRef.current.position.set(
        Math.cos(t * 0.55) * 3.4,
        1.8 + Math.sin(t * 0.4) * 0.7,
        2.8 + Math.sin(t * 0.55) * 1.1,
      )
    }
    if (aquaRimLightRef.current) {
      aquaRimLightRef.current.position.set(
        -Math.cos(t * 0.42) * 3.2,
        -0.4 + Math.cos(t * 0.5) * 0.6,
        -2.4,
      )
    }

    // Damped spring slosh model keeping water inside horizontal with gravity
    const targetSloshX = -currentTiltX * 1.25
    const targetSloshZ = -currentTiltZ * 1.25
    const slosh = sloshRef.current
    const stiffness = 18
    const damping = 4.6

    slosh.vx += (targetSloshX - slosh.x) * stiffness * safeDelta - slosh.vx * damping * safeDelta
    slosh.vz += (targetSloshZ - slosh.z) * stiffness * safeDelta - slosh.vz * damping * safeDelta
    slosh.x += slosh.vx * safeDelta
    slosh.z += slosh.vz * safeDelta

    const rippleAmp = 0.28 + 0.72 * idleWeight + meniscusPulse * 1.45

    // Deform upper water volume vertices cleanly inside the PET wall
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
          (Math.sin(bx * 5.2 + t * 2.5) * 0.004 + Math.cos(bz * 5.2 - t * 2.1) * 0.004) *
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

    // Update circular water surface meniscus + concentric wave ripples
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
          (Math.sin(radialDist * 14 - t * 3.1) * 0.0032 +
            Math.cos(bx * 6.5 + t * 2.2) * 0.0025) *
          rippleAmp
        const ny = by + (bx * slosh.z - bz * slosh.x) + ripple

        const maxRadius = Math.max(0.1, sampleBodyRadiusAtY(BOTTLE_CONSTANTS.waterFillY + ny) - 0.024)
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
      {/* Dynamic Studio & Aqua Lights */}
      <ambientLight intensity={0.48} color="#E9FAF7" />
      <directionalLight position={[4.5, 6.5, 5.5]} intensity={1.35} color="#FFFFFF" />
      <directionalLight position={[-4.2, 2.0, -3.5]} intensity={0.95} color="#D8F0FF" />
      <pointLight
        ref={keySpecularLightRef}
        position={[3.2, 1.8, 2.8]}
        intensity={4.5}
        distance={11}
        color="#FFFFFF"
      />
      <pointLight
        ref={aquaRimLightRef}
        position={[-3.0, -0.4, -2.4]}
        intensity={3.6}
        distance={10}
        color="#80E5D6"
      />

      {/* Soft grounded studio shadow underneath bottle */}
      {assets.shadowTexture && (
        <mesh
          ref={shadowMeshRef}
          position={[0, BOTTLE_CONSTANTS.baseY - 0.14, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[2.1, 2.1]} />
          <meshBasicMaterial
            map={assets.shadowTexture}
            transparent
            opacity={0.85}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Outer user inspection rotation wrapper */}
      <group>
        {/* Main bottle floating/tilting/rotating group */}
        <group ref={bottleGroupRef}>
          {/* 1. Inner PET Wall Thickness Silhouette (BackSide) */}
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

          {/* 2. Realistic Translucent Water Body Inside */}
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

          {/* 3. Dynamic Tilting & Rippling Water Surface Meniscus */}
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

          {/* 4. Outer Transparent PET Plastic Shell */}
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

          {/* 5. Raised Helical PET Neck Threads */}
          <mesh geometry={assets.threadsGeo} renderOrder={4}>
            <meshPhysicalMaterial
              color="#D8F0FF"
              transparent
              opacity={0.48}
              roughness={0.09}
              metalness={0.02}
              clearcoat={1}
              envMapIntensity={2.1}
              depthWrite={false}
            />
          </mesh>

          {/* 6. Tamper-Evident Security Ring Resting on Neck Collar */}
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

          {/* 7. Minimalist Wraparound Bottle Label */}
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

          {/* 8. Exterior Condensation Water Droplets (InstancedMesh) */}
          <instancedMesh
            ref={dropletsMeshRef}
            args={[assets.dropletGeo, null, assets.dropletMatrices.length]}
            renderOrder={6}
          >
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.76}
              roughness={0.02}
              metalness={0.04}
              ior={1.333}
              clearcoat={1}
              clearcoatRoughness={0.02}
              envMapIntensity={2.9}
              depthWrite={false}
            />
          </instancedMesh>

          {/* 9. Separate 3D Aqua-Blue Screw Cap Object (GSAP Animated) */}
          <group
            ref={capGroupRef}
            name="BottleScrewCap"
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

            {/* Subtle top bevel seal accent ring */}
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

            {/* Instanced vertical grip ribs around cap circumference */}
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
    </group>
  )
}
