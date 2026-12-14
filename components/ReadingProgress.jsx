import {useEffect, useRef, useState} from 'react'
import PropTypes from 'prop-types'
import {FiCheck} from 'react-icons/fi'
import {fireCelebration} from '../utils/confetti'

// Sine-curve path (1200x36), sampled every 10 units for smooth joins.
const WAVE_PATH = (() => {
  let d = 'M0 18'
  for (let x = 10; x <= 1200; x += 10) {
    const y = 18 + Math.sin((x / 1200) * Math.PI * 6) * 8
    d += ` L${x} ${y.toFixed(2)}`
  }
  return d
})()

function statusFor(percent) {
  if (percent >= 100) return 'Finished. Nice read.'
  if (percent === 0) return 'Ready when you are'
  if (percent < 15) return 'Warming up'
  if (percent < 40) return 'Getting into it'
  if (percent < 65) return 'In the flow'
  if (percent < 85) return 'Nearly there'
  return 'Just a bit more'
}

const clamp01 = (v) => Math.min(1, Math.max(0, v))

// Reading progress ribbon under the header (portfolio reading-progress.tsx):
// winding path draws in a terracotta→gold→moss gradient, ending with a
// check + confetti at 100%. Vanilla scroll tracking with spring-like
// smoothing (skipped under reduced motion, like the portfolio).
const ReadingProgress = ({children}) => {
  const targetRef = useRef(null)
  const targetProgressRef = useRef(0)
  const displayProgressRef = useRef(0)
  const rafRef = useRef(null)
  const celebratedRef = useRef(false)
  const [percent, setPercent] = useState(0)
  const [displayProgress, setDisplayProgress] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const measure = () => {
      const el = targetRef.current
      if (!el) return 0
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) return rect.bottom <= window.innerHeight ? 1 : 0
      return clamp01(-rect.top / total)
    }

    const stopLoop = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }

    const tick = () => {
      const target = targetProgressRef.current
      const current = displayProgressRef.current
      const next = current + (target - current) * 0.12
      if (Math.abs(target - next) < 0.0005) {
        displayProgressRef.current = target
        setDisplayProgress(target)
        rafRef.current = null
        return
      }
      displayProgressRef.current = next
      setDisplayProgress(next)
      rafRef.current = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      const raw = measure()
      targetProgressRef.current = raw
      const nextPercent = Math.round(raw * 100)
      setPercent((prev) => (prev === nextPercent ? prev : nextPercent))
      if (reducedMotion) {
        displayProgressRef.current = raw
        setDisplayProgress(raw)
      } else if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    window.addEventListener('load', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('load', onScroll)
      stopLoop()
    }
  }, [])

  const finished = percent >= 100
  const status = statusFor(percent)

  useEffect(() => {
    if (finished && !celebratedRef.current) {
      celebratedRef.current = true
      void fireCelebration({x: 0.5, y: 0.85})
    }
  }, [finished])

  return (
    <>
      <div
        role='progressbar'
        aria-label={`Reading progress: ${status} ${percent}%`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${status} ${percent}%`}
        className='reading-progress'>
        <div className='reading-progress-inner'>
          <span
            className={`reading-status${finished ? ' is-finished' : ''}`}>
            {status}
          </span>

          <svg
            aria-hidden='true'
            viewBox='0 0 1200 36'
            preserveAspectRatio='none'
            className='reading-wave'
            fill='none'>
            <defs>
              <linearGradient
                id='reading-gradient'
                x1='0'
                x2='1'
                y1='0'
                y2='0'>
                <stop
                  offset='0%'
                  style={{stopColor: 'var(--color-terracotta)'}}
                />
                <stop offset='55%' style={{stopColor: 'var(--color-gold)'}} />
                <stop offset='100%' style={{stopColor: 'var(--color-sage)'}} />
              </linearGradient>
            </defs>
            <path
              d={WAVE_PATH}
              strokeOpacity='0.35'
              strokeWidth='2.5'
              strokeLinecap='round'
              style={{stroke: 'var(--color-sage)'}}
            />
            <path
              d={WAVE_PATH}
              stroke='url(#reading-gradient)'
              strokeWidth='2.5'
              strokeLinecap='round'
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - displayProgress}
            />
          </svg>

          <span
            className={`reading-percent${finished ? ' is-finished' : ''}`}>
            {finished ? (
              <>
                <FiCheck aria-hidden='true' style={{fontSize: '0.875rem'}} />
                Done
              </>
            ) : (
              `${percent}%`
            )}
          </span>
        </div>
      </div>
      <div ref={targetRef}>{children}</div>
    </>
  )
}

ReadingProgress.propTypes = {
  children: PropTypes.node,
}

export default ReadingProgress
