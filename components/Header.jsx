import {useEffect, useState} from 'react'
import {default as NextLink} from 'next/link'
import {useThemeUI} from 'theme-ui'
import {FiMoon, FiSun} from 'react-icons/fi'
import {useRouter} from 'next/router'
import LogoMark from './Logo'
import {trackGAEvent} from '../utils/googleAnalytics'

// Slim notes header (portfolio site-header styling): brand left, theme
// toggle + "Let's connect" backlink to the portfolio right. The blog is
// only the Notes archive + note pages, so there is no About/Projects/
// Resume nav.
const Header = () => {
  const {theme, colorMode, setColorMode} = useThemeUI()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Brand clicks while already home (scrolled down) scroll back to top.
  const handleTopClick = (event) => {
    if (router.pathname === '/') {
      event.preventDefault()
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
      window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'})
    }
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className='header-inner'>
        <NextLink
          href='/'
          onClick={(event) => {
            handleTopClick(event)
            trackGAEvent('logo', `clicked on site logo`, 'link click')
          }}
          className='brand'
          aria-label='Sai Nikhil — Notes home'>
          <LogoMark style={{height: '2.75rem', width: '2.75rem'}} />
          <span className='brand-name'>Sai Nikhil</span>
        </NextLink>

        <div className='header-actions'>
          {mounted ? (
            <button
              type='button'
              className='theme-toggle'
              onClick={() => {
                const next = colorMode === 'dark' ? 'light' : 'dark'
                setColorMode(next)
                trackGAEvent(
                  'toggle theme',
                  `enabled ${next} theme`,
                  'icon click'
                )
              }}
              aria-pressed={colorMode === 'dark'}
              aria-label={`Switch to ${
                colorMode === 'dark' ? 'light' : 'dark'
              } mode`}
              title={`Switch to ${
                colorMode === 'dark' ? 'light' : 'dark'
              } mode`}>
              {colorMode === 'dark' ? (
                <FiMoon
                  style={{
                    fontSize: '1.25rem',
                    color: theme.colors.terracotta,
                  }}
                  aria-hidden='true'
                />
              ) : (
                <FiSun
                  style={{fontSize: '1.25rem', color: theme.colors.gold}}
                  aria-hidden='true'
                />
              )}
            </button>
          ) : (
            <span className='theme-toggle' aria-hidden='true' />
          )}

          <a
            href='https://iamsainikhil.com/#contact'
            className='connect-button'
            onClick={() =>
              trackGAEvent('header', 'clicked on connect', 'link click')
            }>
            Let’s connect
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
