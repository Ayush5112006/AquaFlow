import { useId } from 'react'
import { Link } from 'react-router-dom'
import brandLogoImg from '../../assets/images/brand-logo.png'
import { BRAND } from '../../data/brand'
import { cn } from '../../utils/cn'

/**
 * Brand logo & configurable wordmark.
 * Renders the primary AquaFlow logo artwork by default while gracefully switching
 * to a dynamic emblem + wordmark whenever `name` is customized in config.
 */
export function BrandMark({
  name = BRAND.name,
  subtitle = BRAND.shortTagline,
  tone = 'dark',
  showSubtitle = false,
  compact = false,
  to = '/',
  onClick,
  className,
}) {
  const isLight = tone === 'light'
  const rawId = useId().replace(/:/g, '')
  const dropGradId = `brand-drop-${rawId}`
  const useOfficialLogo = String(name || '').trim() === 'AquaFlow'

  const content = useOfficialLogo ? (
    <span className={cn('inline-flex flex-col items-start select-none group', className)}>
      {isLight ? (
        <span className="inline-flex items-center rounded-2xl bg-pure-white/95 px-3.5 py-2 shadow-water-sm ring-1 ring-fresh-mint/35 transition-transform duration-300 group-hover:scale-[1.02]">
          <img
            src={brandLogoImg}
            alt={name}
            width={560}
            height={355}
            decoding="async"
            className={cn(
              'w-auto object-contain transition-all duration-300',
              compact ? 'h-9 sm:h-10' : 'h-11 sm:h-12',
            )}
          />
        </span>
      ) : (
        <img
          src={brandLogoImg}
          alt={name}
          width={560}
          height={355}
          decoding="async"
          className={cn(
            'w-auto object-contain transition-all duration-300 group-hover:scale-[1.02]',
            compact ? 'h-10 sm:h-11' : 'h-12 sm:h-14',
          )}
        />
      )}

      {showSubtitle && subtitle && (
        <span
          className={cn(
            'mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-300',
            isLight ? 'text-fresh-mint/90' : 'text-[#007A74]',
          )}
        >
          {subtitle}
        </span>
      )}
    </span>
  ) : (
    <span className={cn('inline-flex items-center gap-2.5 select-none group', className)}>
      <span
        className={cn(
          'relative flex items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105',
          compact ? 'h-9 w-9 rounded-xl' : 'h-10 w-10',
          isLight
            ? 'bg-pure-white/10 ring-1 ring-fresh-mint/30'
            : 'bg-gradient-to-br from-ocean-deep to-[#084D5B] shadow-water-sm ring-1 ring-aqua-teal/25',
        )}
      >
        <svg
          viewBox="0 0 36 36"
          className={cn('transition-all duration-300', compact ? 'h-4.5 w-4.5' : 'h-5 w-5')}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 4.2C18 4.2 28 15.2 28 22.3C28 27.7224 23.5228 32 18 32C12.4772 32 8 27.7224 8 22.3C8 15.2 18 4.2 18 4.2Z"
            fill={`url(#${dropGradId})`}
          />
          <path
            d="M11.6 22.5C13.6 20.9 15.8 20.9 18 22.4C20.2 23.9 22.4 23.9 24.4 22.4"
            stroke="#E9FAF7"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.3 18.2C13.6 19.8 13.5 21.6 14 23.3"
            stroke="#FFFFFF"
            strokeOpacity="0.88"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id={dropGradId}
              x1="18"
              y1="4.2"
              x2="18"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#80E5D6" />
              <stop offset="1" stopColor="#00AFA5" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-[-0.025em] transition-all duration-300',
            compact ? 'text-lg sm:text-[1.2rem]' : 'text-xl sm:text-[1.35rem]',
            isLight ? 'text-pure-white' : 'text-ocean-deep',
          )}
        >
          {name}
        </span>
        {showSubtitle && subtitle && (
          <span
            className={cn(
              'mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-300',
              isLight ? 'text-fresh-mint/85' : 'text-[#007A74]',
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  )

  if (!to) return content

  return (
    <Link
      to={to}
      onClick={onClick}
      className="inline-flex items-center rounded-xl focus-visible:outline-aqua-teal"
    >
      {content}
    </Link>
  )
}
