import { useId } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { WATER_SURFACE_HEX } from './waterTheme'

const WAVE_HEIGHTS = {
  sm: 'h-12 sm:h-16',
  md: 'h-16 sm:h-20 lg:h-24',
  lg: 'h-20 sm:h-28 lg:h-32',
}

/**
 * Reusable animated SVG liquid wave component bridging any two page surfaces.
 * Uses GPU-composited horizontal drift and drops secondary layers on mobile.
 */
export function WaterWave({
  from = 'white',
  to = 'ice',
  variant = 'layered',
  size = 'md',
  flip = false,
  animated = true,
  className,
}) {
  const rawId = useId().replace(/:/g, '')
  const isMobile = useMediaQuery('(max-width: 767px)')

  const fromColor = WATER_SURFACE_HEX[from] || WATER_SURFACE_HEX.white
  const toColor = WATER_SURFACE_HEX[to] || WATER_SURFACE_HEX.ice
  const isToOcean = to === 'ocean'
  const isFromOcean = from === 'ocean'
  const isSameOcean = isFromOcean && isToOcean
  const waveGradId = `water-wave-grad-${rawId}`

  const showBackLayer = variant !== 'gentle' && !isMobile

  return (
    <div
      aria-hidden="true"
      data-testid="water-wave"
      style={{ backgroundColor: fromColor }}
      className={cn(
        'pointer-events-none relative w-full overflow-hidden select-none leading-none -my-px',
        WAVE_HEIGHTS[size] || WAVE_HEIGHTS.md,
        flip && 'rotate-180',
        className,
      )}
    >
      {/* Back translucent mist wave (desktop/tablet only for mobile optimization) */}
      {showBackLayer && (
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={cn(
            'absolute inset-0 h-full w-[200%] max-w-none',
            animated && 'animate-wave-reverse',
          )}
        >
          <path
            d="M0,56 C240,18 480,94 720,56 C960,18 1200,94 1440,56 C1680,18 1920,94 2160,56 C2400,18 2640,94 2880,56 L2880,120 L0,120 Z"
            fill={isToOcean || isFromOcean ? '#00AFA5' : '#D8F0FF'}
            fillOpacity={isToOcean || isFromOcean ? '0.24' : '0.62'}
          />
        </svg>
      )}

      {/* Mid translucent aqua-mint flowing ribbon */}
      <svg
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
        className={cn(
          'absolute inset-0 h-full w-[200%] max-w-none',
          animated && 'animate-wave-slow',
        )}
      >
        <defs>
          <linearGradient id={waveGradId} x1="0" y1="0" x2="2880" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#80E5D6" stopOpacity={isToOcean || isFromOcean ? '0.28' : '0.38'} />
            <stop offset="50%" stopColor="#00AFA5" stopOpacity={isToOcean || isFromOcean ? '0.22' : '0.25'} />
            <stop offset="100%" stopColor="#80E5D6" stopOpacity={isToOcean || isFromOcean ? '0.28' : '0.38'} />
          </linearGradient>
        </defs>
        <path
          d="M0,66 C360,24 720,104 1080,66 C1440,28 1800,104 2160,66 C2520,28 2700,94 2880,66 L2880,120 L0,120 Z"
          fill={`url(#${waveGradId})`}
        />
      </svg>

      {/* Foreground surface curve + crisp specular rim highlight */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative z-10 block h-full w-full"
      >
        <path
          d={
            variant === 'crest' || isSameOcean
              ? 'M0,70 C280,26 560,106 880,64 C1120,34 1300,72 1440,68 L1440,120 L0,120 Z'
              : 'M0,76 C320,34 620,112 960,72 C1180,46 1320,64 1440,80 L1440,120 L0,120 Z'
          }
          fill={toColor}
        />
        <path
          d={
            variant === 'crest' || isSameOcean
              ? 'M0,70 C280,26 560,106 880,64 C1120,34 1300,72 1440,68'
              : 'M0,76 C320,34 620,112 960,72 C1180,46 1320,64 1440,80'
          }
          fill="none"
          stroke={isToOcean || isFromOcean ? '#80E5D6' : '#00AFA5'}
          strokeOpacity={isToOcean || isFromOcean ? '0.45' : '0.24'}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  )
}
