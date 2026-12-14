import {useRouter} from 'next/router'
import {default as NextLink} from 'next/link'
import {FiArrowUp, FiGithub, FiLinkedin, FiTwitter} from 'react-icons/fi'
import LogoMark from './Logo'
import {trackGAEvent} from '../utils/googleAnalytics'

const SOCIALS = [
  {
    label: 'Twitter',
    href: 'https://twitter.com/iamsainikhil',
    Icon: FiTwitter,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/iamsainikhil',
    Icon: FiLinkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/iamsainikhil',
    Icon: FiGithub,
  },
]

// Watermark word per route (portfolio site-footer.tsx): notes on the
// archive, read on an individual note.
function wordForPath(pathname) {
  if (pathname && pathname.startsWith('/article')) return 'read'
  return 'notes'
}

const Footer = () => {
  const router = useRouter()
  const word = wordForPath(router.pathname)

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'})
  }

  // Pointer glow follows the mouse inside the footer via CSS vars.
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty(
      '--fx',
      `${event.clientX - rect.left}px`
    )
    event.currentTarget.style.setProperty(
      '--fy',
      `${event.clientY - rect.top}px`
    )
  }

  return (
    <footer
      onPointerMove={handlePointerMove}
      className='site-footer'>
      <div
        aria-hidden='true'
        className='footer-glow float'
        style={{left: '-4rem', top: '-5rem', height: '11rem', width: '11rem', opacity: 0.25}}
      />
      <div
        aria-hidden='true'
        className='footer-glow float-delay'
        style={{inset: 0, margin: 'auto', height: '12rem', width: '12rem', opacity: 0.2}}
      />
      <div aria-hidden='true' className='footer-pointer-glow' />

      <span
        key={word}
        aria-hidden='true'
        className='footer-watermark'>
        {word}
      </span>

      <div className='footer-inner'>
        <NextLink href='/' className='footer-brand'>
          <span className='footer-logo'>
            <LogoMark style={{height: '2rem', width: '2rem'}} />
          </span>
          <span>
            © {new Date().getFullYear()}{' '}
            <span className='footer-name'>Sai Nikhil</span>
          </span>
        </NextLink>

        <div className='footer-links'>
          {SOCIALS.map(({label, href, Icon}) => (
            <a
              key={label}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={label}
              title={label}
              className='footer-social'
              onClick={() =>
                trackGAEvent(
                  'footer links',
                  `clicked on ${label} link in Footer`,
                  'link click'
                )
              }>
              <Icon
                style={{fontSize: '1rem'}}
                aria-hidden='true'
              />
            </a>
          ))}
          <span className='footer-divider' aria-hidden='true' />
          <NextLink href='/' className='footer-text-link'>
            Home
          </NextLink>
          <button
            type='button'
            onClick={scrollToTop}
            aria-label='Back to top'
            title='Back to top'
            className='footer-social'
            style={{cursor: 'pointer', fontFamily: 'inherit'}}>
            <FiArrowUp style={{fontSize: '1rem'}} aria-hidden='true' />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
