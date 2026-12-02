import { Component } from 'react'
import condensationBottleImg from '../../assets/images/condensation-bottle.jpg'
import { BRAND } from '../../data/brand'
import { cn } from '../../utils/cn'

/**
 * Static studio photography fallback displayed when WebGL is unavailable or fails at runtime.
 */
export function BottleFallback({
  brandName = BRAND.name,
  reason = 'Interactive 3D view unavailable on this device — showing studio bottle preview.',
  className,
}) {
  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-pure-white via-ice-white/75 to-water-blue/55 p-5 text-center',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[1.5rem] border border-ocean-deep/10 shadow-water-md">
        <img
          src={condensationBottleImg}
          alt={`${brandName} crystal-clear PET drinking water bottle preview`}
          className="h-64 w-56 object-cover object-center sm:h-76 sm:w-64"
        />
      </div>
      <p className="mt-4 max-w-xs rounded-full border border-ocean-deep/10 bg-pure-white/90 px-3.5 py-1.5 text-[11px] font-medium text-ocean-deep/75 shadow-water-sm">
        {reason}
      </p>
    </div>
  )
}

/**
 * React Error Boundary catching runtime Canvas/WebGL errors cleanly without crashing the page.
 */
export class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    if (this.props.onError) {
      this.props.onError()
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}
