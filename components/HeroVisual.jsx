// Shared hero visual (portfolio decorations.tsx HeroVisual): morphing sage
// blob, breathing terracotta centre, floating gold badge + paper note.
// Static CSS recreation — the portfolio's WebGL layer is not ported.
const LeafSprig = () => {
  return (
    <svg
      aria-hidden='true'
      className='leaf-sprig'
      viewBox='0 0 180 140'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'>
      <path
        d='M8 130C30 95 34 65 24 12M25 94C53 90 66 73 76 51M25 76C3 70 0 54 2 42M25 53C43 50 51 38 55 25'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <path
        d='M29 90C46 83 58 88 63 99C47 102 36 99 29 90ZM26 74C12 73 5 67 3 57C16 56 24 61 26 74ZM26 51C38 48 47 40 50 31C38 30 29 37 26 51Z'
        fill='currentColor'
        opacity='.45'
      />
    </svg>
  )
}

const HeroVisual = ({
  centerTop = 'always',
  centerScript = 'wondering',
  badgeText,
  noteScript = 'read',
  noteText = 'slowly, think deeply.',
}) => {
  return (
    <div
      className='hero-visual'
      aria-hidden='true'>
      <div className='visual-glow-gold' />
      <div className='visual-glow-sage' />

      <div className='visual-blob-wrap'>
        <LeafSprig />
        <div className='organic-blob visual-blob'>
          <div className='organic-blob-reverse visual-blob-inner' />
        </div>

        <div className='float visual-badge'>
          <div className='visual-badge-blob'>{badgeText}</div>
        </div>

        <div className='float-delay visual-note'>
          <span className='visual-note-script'>{noteScript}</span>
          <br />
          {noteText}
        </div>
      </div>

      <div className='breathe visual-center'>
        <div>
          <div className='visual-center-top'>{centerTop}</div>
          <div className='visual-center-script'>{centerScript}</div>
        </div>
      </div>
    </div>
  )
}

export default HeroVisual
