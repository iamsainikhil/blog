import {useState} from 'react'
import PropTypes from 'prop-types'
import {FiCheck, FiCopy, FiRss} from 'react-icons/fi'
import {trackGAEvent} from '../utils/googleAnalytics'

// RSS bar (portfolio rss-subscribe.tsx): subscribe button + copyable
// feed URL. The feed itself lives on the portfolio (/feed.xml).
const RssSubscribe = ({feedUrl}) => {
  const [copied, setCopied] = useState(false)

  async function copyFeedUrl() {
    try {
      await navigator.clipboard.writeText(feedUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (permissions/insecure context), the URL
      // is visible in the bar for manual copying.
      setCopied(false)
    }
  }

  return (
    <div className='rss-subscribe'>
      <div className='rss-bar'>
        <a
          href={feedUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='rss-button'
          onClick={() =>
            trackGAEvent('rss', 'clicked subscribe via RSS', 'link click')
          }>
          <FiRss aria-hidden='true' />
          Subscribe via RSS
        </a>
        <span className='rss-url' title={feedUrl}>
          {feedUrl.replace(/^https?:\/\//, '')}
        </span>
        <button
          type='button'
          onClick={copyFeedUrl}
          aria-label={copied ? 'Feed URL copied' : 'Copy RSS feed URL'}
          title={copied ? 'Copied' : 'Copy RSS feed URL'}
          className='rss-copy-button'>
          {copied ? (
            <FiCheck aria-hidden='true' />
          ) : (
            <FiCopy aria-hidden='true' />
          )}
        </button>
      </div>
      <span aria-live='polite' className='sr-only'>
        {copied ? 'Feed URL copied to clipboard' : ''}
      </span>
      {/* Absolutely positioned so the confirmation line never adds
          height to the bar (which threw off row alignment). */}
      <p className={`rss-copied-note${copied ? ' is-visible' : ''}`}>
        Feed URL copied, paste it into your reader.
      </p>
    </div>
  )
}

RssSubscribe.propTypes = {
  feedUrl: PropTypes.string,
}

export default RssSubscribe
