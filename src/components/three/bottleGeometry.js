import * as THREE from 'three'
import brandLogoImg from '../../assets/images/brand-logo.png'

export const BOTTLE_CONSTANTS = {
  baseY: -1.6,
  labelCenterY: -0.44,
  labelHeight: 0.78,
  labelRadius: 0.51,
  waterBottomY: -1.51,
  waterFillY: 0.72,
  neckBaseY: 1.22,
  collarY: 1.265,
  tamperRingY: 1.298,
  neckTopY: 1.54,
  capBaseY: 1.32,
  capHeight: 0.27,
  capRadius: 0.228,
}

/**
 * Monotonic outer contour control points (radius, y) from heel (-1.48) to neck base (1.22).
 * Used both for the LatheGeometry and exact inner-wall radius lookups.
 */
const BODY_SPLINE_CONTROL = [
  new THREE.Vector2(0.506, -1.48),
  new THREE.Vector2(0.526, -1.26),
  new THREE.Vector2(0.516, -0.96),
  new THREE.Vector2(0.506, -0.84),
  new THREE.Vector2(0.506, -0.04),
  new THREE.Vector2(0.522, 0.14),
  new THREE.Vector2(0.514, 0.28),
  new THREE.Vector2(0.524, 0.44),
  new THREE.Vector2(0.512, 0.58),
  new THREE.Vector2(0.494, 0.72),
  new THREE.Vector2(0.448, 0.88),
  new THREE.Vector2(0.356, 1.04),
  new THREE.Vector2(0.248, 1.16),
  new THREE.Vector2(0.204, 1.22),
]

const BODY_CURVE = new THREE.SplineCurve(BODY_SPLINE_CONTROL)
const BODY_SAMPLES = BODY_CURVE.getPoints(96)

/**
 * Evaluates the outer PET bottle radius at any vertical height y in [-1.48, 1.22].
 * @param {number} y
 * @returns {number}
 */
export function sampleBodyRadiusAtY(y) {
  if (y <= BODY_SAMPLES[0].y) return BODY_SAMPLES[0].x
  const last = BODY_SAMPLES[BODY_SAMPLES.length - 1]
  if (y >= last.y) return last.x

  for (let i = 0; i < BODY_SAMPLES.length - 1; i += 1) {
    const a = BODY_SAMPLES[i]
    const b = BODY_SAMPLES[i + 1]
    if (y >= a.y && y <= b.y) {
      const span = b.y - a.y || 1e-6
      const t = (y - a.y) / span
      return a.x + (b.x - a.x) * t
    }
  }
  return 0.5
}

/**
 * Approximates the outward radial slope dr/dy along the curved bottle profile.
 * @param {number} y
 * @returns {number}
 */
export function sampleBodySlopeAtY(y) {
  const eps = 0.015
  const r1 = sampleBodyRadiusAtY(y - eps)
  const r2 = sampleBodyRadiusAtY(y + eps)
  return (r2 - r1) / (2 * eps)
}

/**
 * Creates the outer transparent PET bottle geometry including indented punt base,
 * sculpted grip contours, curved shoulder, collar flange, and hollow bottle lip.
 */
export function createOuterBottleGeometry(radialSegments = 52) {
  const basePoints = [
    new THREE.Vector2(0.0, -1.51),
    new THREE.Vector2(0.11, -1.525),
    new THREE.Vector2(0.22, -1.575),
    new THREE.Vector2(0.32, -1.6),
    new THREE.Vector2(0.41, -1.588),
    new THREE.Vector2(0.48, -1.545),
  ]

  const neckAndLipPoints = [
    new THREE.Vector2(0.204, 1.245),
    new THREE.Vector2(0.268, 1.26),
    new THREE.Vector2(0.268, 1.28),
    new THREE.Vector2(0.202, 1.295),
    new THREE.Vector2(0.202, 1.528),
    new THREE.Vector2(0.194, 1.545),
    new THREE.Vector2(0.176, 1.545),
    new THREE.Vector2(0.172, 1.43),
  ]

  const fullProfile = [...basePoints, ...BODY_SAMPLES, ...neckAndLipPoints]
  const geometry = new THREE.LatheGeometry(fullProfile, radialSegments)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Creates a slightly inset inner PET shell rendered on BackSide to emulate wall thickness
 * and refractive edge depth at the base punt and curved shoulders.
 */
export function createInnerWallGeometry(radialSegments = 44) {
  const innerProfile = [
    new THREE.Vector2(0.0, -1.48),
    new THREE.Vector2(0.16, -1.51),
    new THREE.Vector2(0.32, -1.56),
    new THREE.Vector2(0.46, -1.5),
    ...BODY_SAMPLES.map((p) => new THREE.Vector2(Math.max(0.05, p.x - 0.018), p.y)),
    new THREE.Vector2(0.184, 1.32),
    new THREE.Vector2(0.182, 1.51),
  ]

  const geometry = new THREE.LatheGeometry(innerProfile, radialSegments)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Helical screw thread curve wrapped around the bottle neck.
 */
class NeckThreadHelix extends THREE.Curve {
  constructor(radius = 0.205, startY = 1.355, endY = 1.495, turns = 2.2) {
    super()
    this.radius = radius
    this.startY = startY
    this.endY = endY
    this.turns = turns
  }

  getPoint(t) {
    const angle = t * Math.PI * 2 * this.turns
    const y = this.startY + t * (this.endY - this.startY)
    return new THREE.Vector3(
      Math.cos(angle) * this.radius,
      y,
      Math.sin(angle) * this.radius,
    )
  }
}

/**
 * Creates 3D raised spiral threads around the neck so unscrewing reveals realistic detail.
 */
export function createNeckThreadsGeometry() {
  const curve = new NeckThreadHelix(0.205, 1.355, 1.49, 2.2)
  const geometry = new THREE.TubeGeometry(curve, 96, 0.011, 8, false)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Creates the internal water volume conforming strictly inside the bottle wall
 * and stores rest positions for dynamic tilt/slosh deformation.
 */
export function createWaterVolumeGeometry(radialSegments = 48) {
  const wallMargin = 0.022
  const waterPoints = [
    new THREE.Vector2(0.0, -1.47),
    new THREE.Vector2(0.18, -1.505),
    new THREE.Vector2(0.33, -1.55),
    new THREE.Vector2(0.455, -1.495),
  ]

  const steps = 42
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    const y = -1.47 + t * (BOTTLE_CONSTANTS.waterFillY - -1.47)
    const r = Math.max(0.08, sampleBodyRadiusAtY(y) - wallMargin)
    waterPoints.push(new THREE.Vector2(r, y))
  }

  const geometry = new THREE.LatheGeometry(waterPoints, radialSegments)
  geometry.computeVertexNormals()
  geometry.userData.basePositions = new Float32Array(geometry.attributes.position.array)
  return geometry
}

/**
 * Creates a multi-ring circular meniscus disc matching the water fill radius
 * so concentric surface ripples and tilt stay flush inside the PET wall.
 */
export function createWaterSurfaceGeometry(radialSegments = 48, ringSegments = 12) {
  const fillRadius = sampleBodyRadiusAtY(BOTTLE_CONSTANTS.waterFillY) - 0.022
  const geometry = new THREE.CircleGeometry(fillRadius, radialSegments)
  // Rotate from XY plane into XZ horizontal plane
  geometry.rotateX(-Math.PI / 2)

  // Rebuild as concentric subdivided rings for crisp meniscus & ripple animation
  const positions = []
  const indices = []
  const uvs = []

  for (let ring = 0; ring <= ringSegments; ring += 1) {
    const radialFraction = ring / ringSegments
    const r = radialFraction * fillRadius

    for (let slice = 0; slice <= radialSegments; slice += 1) {
      const theta = (slice / radialSegments) * Math.PI * 2
      const x = Math.cos(theta) * r
      const z = Math.sin(theta) * r
      // Subtle upward capillary meniscus curve right near the PET edge
      const meniscusY = Math.pow(radialFraction, 5) * 0.014
      positions.push(x, meniscusY, z)
      uvs.push(0.5 + (x / (fillRadius * 2)), 0.5 + (z / (fillRadius * 2)))
    }
  }

  const rowStride = radialSegments + 1
  for (let ring = 0; ring < ringSegments; ring += 1) {
    for (let slice = 0; slice < radialSegments; slice += 1) {
      const a = ring * rowStride + slice
      const b = a + rowStride
      const c = b + 1
      const d = a + 1
      indices.push(a, d, b)
      indices.push(d, c, b)
    }
  }

  geometry.dispose()
  const surface = new THREE.BufferGeometry()
  surface.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  surface.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  surface.setIndex(indices)
  surface.computeVertexNormals()
  surface.userData.basePositions = new Float32Array(surface.attributes.position.array)
  surface.userData.fillRadius = fillRadius
  return surface
}

/**
 * Creates the separate Aqua-Blue screw cap lathe shell centered around local y = [0, 0.27].
 */
export function createCapShellGeometry(radialSegments = 44) {
  const capProfile = [
    new THREE.Vector2(0.214, 0.0),
    new THREE.Vector2(0.228, 0.01),
    new THREE.Vector2(0.228, 0.232),
    new THREE.Vector2(0.212, 0.258),
    new THREE.Vector2(0.185, 0.268),
    new THREE.Vector2(0.145, 0.268),
    new THREE.Vector2(0.135, 0.258),
    new THREE.Vector2(0.0, 0.258),
  ]

  const geometry = new THREE.LatheGeometry(capProfile, radialSegments)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Creates a separate tamper-evident security ring seated below the cap at the neck collar.
 */
export function createTamperRingGeometry(radialSegments = 40) {
  const ringProfile = [
    new THREE.Vector2(0.208, 0.0),
    new THREE.Vector2(0.23, 0.004),
    new THREE.Vector2(0.23, 0.022),
    new THREE.Vector2(0.21, 0.026),
  ]

  const geometry = new THREE.LatheGeometry(ringProfile, radialSegments)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Computes transformation matrices for fine vertical grip ribs around the screw cap skirt.
 */
export function createCapRibMatrices(ribCount = 36) {
  const matrices = []
  const dummy = new THREE.Object3D()
  const radius = BOTTLE_CONSTANTS.capRadius - 0.001

  for (let i = 0; i < ribCount; i += 1) {
    const angle = (i / ribCount) * Math.PI * 2
    dummy.position.set(Math.cos(angle) * radius, 0.122, Math.sin(angle) * radius)
    dummy.rotation.set(0, -angle, 0)
    dummy.scale.set(1, 1, 1)
    dummy.updateMatrix()
    matrices.push(dummy.matrix.clone())
  }

  return matrices
}

function mulberry32(seed) {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Deterministically distributes condensation water droplets flush along the bottle's curved body & shoulder.
 * @param {number} count
 * @returns {THREE.Matrix4[]}
 */
export function createDropletMatrices(count = 160) {
  const rand = mulberry32(42074)
  const matrices = []
  const dummy = new THREE.Object3D()
  const up = new THREE.Vector3(0, 1, 0)
  const normal = new THREE.Vector3()
  const quat = new THREE.Quaternion()

  let attempts = 0
  while (matrices.length < count && attempts < count * 4) {
    attempts += 1

    // Favor bare wet PET zones above the label (0.01..1.04) and below (-1.42..-0.88)
    const upperZone = rand() > 0.28
    const y = upperZone ? 0.01 + rand() * 1.0 : -1.42 + rand() * 0.53
    const angle = rand() * Math.PI * 2

    const r = sampleBodyRadiusAtY(y)
    const slope = sampleBodySlopeAtY(y)

    const nx = Math.cos(angle)
    const nz = Math.sin(angle)
    // Outward surface normal perpendicular to surface tangent (dr, dy)
    normal.set(nx, -slope, nz).normalize()

    const sizeRoll = rand()
    const baseSize =
      sizeRoll > 0.86
        ? 0.018 + rand() * 0.011
        : sizeRoll > 0.45
          ? 0.011 + rand() * 0.007
          : 0.006 + rand() * 0.004

    // Embed droplet slightly into bottle outer wall so silhouette reads as adhered bead
    const radialOffset = r + baseSize * 0.28
    dummy.position.set(nx * radialOffset, y, nz * radialOffset)

    quat.setFromUnitVectors(up, normal)
    dummy.quaternion.copy(quat)

    // Flatten along surface normal (local Y) & slightly elongate vertically for larger beads
    const stretch = sizeRoll > 0.86 ? 1.32 : 1.08
    dummy.scale.set(baseSize, baseSize * 0.62, baseSize * stretch)
    dummy.updateMatrix()
    matrices.push(dummy.matrix.clone())
  }

  return matrices
}

  function drawLabelBackdrop(ctx, width, height, brandName, logoImage = null) {
    ctx.clearRect(0, 0, width, height)

    // Translucent icy band base with deep ocean central label panel
    ctx.fillStyle = 'rgba(233, 250, 247, 0.24)'
    ctx.fillRect(0, 0, width, height)

    const panelGrad = ctx.createLinearGradient(0, 0, width, height)
    panelGrad.addColorStop(0, 'rgba(6, 59, 70, 0.90)')
    panelGrad.addColorStop(0.5, 'rgba(6, 59, 70, 0.96)')
    panelGrad.addColorStop(1, 'rgba(8, 77, 91, 0.90)')
    ctx.fillStyle = panelGrad
    ctx.fillRect(0, 28, width, height - 56)

    // Top & bottom Aqua Teal hairline trim
    ctx.fillStyle = '#00AFA5'
    ctx.fillRect(0, 28, width, 8)
    ctx.fillStyle = '#80E5D6'
    ctx.fillRect(0, height - 36, width, 4)

    // Subtle decorative horizontal wave across the label
    ctx.beginPath()
    ctx.moveTo(0, height * 0.62)
    for (let x = 0; x <= width; x += 24) {
      const waveY = height * 0.62 + Math.sin((x / width) * Math.PI * 4) * 14
      ctx.lineTo(x, waveY)
    }
    ctx.strokeStyle = 'rgba(128, 229, 214, 0.25)'
    ctx.lineWidth = 3
    ctx.stroke()

    const centerX = width / 2

    if (logoImage && brandName === 'AquaFlow') {
      // Crisp frosted white front medallion so the navy + teal + green leaf logo pops on dark label
      const cardW = 356
      const cardH = 230
      const cardX = centerX - cardW / 2
      const cardY = 50
      const radius = 26

      ctx.save()
      ctx.beginPath()
      ctx.roundRect(cardX, cardY, cardW, cardH, radius)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.97)'
      ctx.fill()
      ctx.lineWidth = 2.5
      ctx.strokeStyle = 'rgba(128, 229, 214, 0.85)'
      ctx.stroke()
      ctx.restore()

      // Draw uploaded AquaFlow logo artwork strictly preserving natural aspect ratio
      const maxLogoW = 294
      const maxLogoH = 166
      const natW = logoImage.naturalWidth || 560
      const natH = logoImage.naturalHeight || 355
      const scale = Math.min(maxLogoW / natW, maxLogoH / natH)
      const drawW = natW * scale
      const drawH = natH * scale
      const drawX = centerX - drawW / 2
      const drawY = cardY + 18 + (maxLogoH - drawH) / 2
      ctx.drawImage(logoImage, drawX, drawY, drawW, drawH)

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#063B46'
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif'
      ctx.fillText('PACKAGED DRINKING WATER', centerX, cardY + cardH - 24)

      ctx.fillStyle = 'rgba(128, 229, 214, 0.95)'
      ctx.font = '600 15px "JetBrains Mono", monospace'
      ctx.fillText('REFRESHING  ·  SEALED  ·  BULK READY', centerX, 314)
    } else {
      // Fallback vector emblem + dynamic typography (used on frame 0 or custom brandName)
      ctx.save()
      ctx.translate(centerX, 92)
      ctx.beginPath()
      ctx.moveTo(0, -24)
      ctx.bezierCurveTo(15, -4, 18, 12, 0, 20)
      ctx.bezierCurveTo(-18, 12, -15, -4, 0, -24)
      const dropGrad = ctx.createLinearGradient(0, -24, 0, 20)
      dropGrad.addColorStop(0, '#80E5D6')
      dropGrad.addColorStop(1, '#00AFA5')
      ctx.fillStyle = dropGrad
      ctx.fill()
      ctx.restore()

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '700 62px Outfit, "Plus Jakarta Sans", sans-serif'
      ctx.fillText(brandName, centerX, 174)

      ctx.fillStyle = '#80E5D6'
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif'
      ctx.fillText('PACKAGED DRINKING WATER', centerX, 232)

      ctx.fillStyle = 'rgba(216, 240, 255, 0.86)'
      ctx.font = '500 16px "JetBrains Mono", monospace'
      ctx.fillText('REFRESHING  ·  SEALED  ·  BULK READY', centerX, 276)
    }

    // Side specification strip (wraps around back seam cleanly)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(233, 250, 247, 0.72)'
    ctx.font = '500 14px "Plus Jakarta Sans", sans-serif'
    ctx.fillText('BOTTLED FOR RETAIL, HOSPITALITY & BULK SUPPLY', 155, 194)
    ctx.fillText('SEALED FOR COMMERCIAL DISTRIBUTION', width - 155, 194)
  }

  /**
   * Generates an offscreen high-DPI frosted wraparound bottle label texture
   * incorporating the official AquaFlow logo artwork cleanly.
   * Returns null safely in non-DOM SSR environments.
   * @param {string} brandName
   * @returns {THREE.CanvasTexture | null}
   */
  export function createBottleLabelTexture(brandName = 'AquaFlow') {
    if (typeof document === 'undefined') return null

    const width = 1024
    const height = 384
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    drawLabelBackdrop(ctx, width, height, brandName, null)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    texture.wrapS = THREE.RepeatWrapping
    texture.userData.disposed = false
    texture.needsUpdate = true

    if (brandName === 'AquaFlow' && typeof window !== 'undefined' && window.Image) {
      const logoImg = new window.Image()
      logoImg.decoding = 'async'
      logoImg.onload = () => {
        if (texture.userData.disposed) return
        drawLabelBackdrop(ctx, width, height, brandName, logoImg)
        texture.needsUpdate = true
      }
      logoImg.src = brandLogoImg
    }

    return texture
  }

  /**
   * Creates a soft radial contact shadow texture for grounded studio lighting.
   * @returns {THREE.CanvasTexture | null}
   */
  export function createSoftShadowTexture() {
    if (typeof document === 'undefined') return null

    const size = 128
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size

    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.48,
    )
    grad.addColorStop(0, 'rgba(6, 59, 70, 0.32)')
    grad.addColorStop(0.55, 'rgba(6, 59, 70, 0.12)')
    grad.addColorStop(1, 'rgba(6, 59, 70, 0)')

    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)

    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }
