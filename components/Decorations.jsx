// Shared decorative bits from the portfolio Notes pages
// (decorations.tsx): gold squiggle underline + sage-circle eyebrow.

// Gold hand-drawn underline used under hero accent words.
export const Squiggle = ({className = '', path = 'M4 14C56 4 139 4 244 11'}) => {
  return (
    <svg
      aria-hidden='true'
      className={`squiggle ${className}`}
      viewBox='0 0 250 22'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'>
      <path
        className='line-draw'
        d={path}
        stroke='#C39A4A'
        strokeWidth='5'
        strokeLinecap='round'
      />
    </svg>
  )
}

// Hero eyebrow (icon in sage circle + label) for page headings.
export const HeroEyebrow = ({icon: Icon, children}) => {
  return (
    <div className='hero-eyebrow'>
      <span className='eyebrow-icon'>
        <Icon aria-hidden='true' style={{fontSize: '0.875rem'}} />
      </span>
      {children}
    </div>
  )
}
