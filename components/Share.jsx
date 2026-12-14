import PropTypes from 'prop-types'
import {FiFacebook, FiLinkedin, FiShare2, FiTwitter} from 'react-icons/fi'
import {IoLogoWhatsapp} from 'react-icons/io'
import siteUrl from '../utils/siteUrl'
import {trackGAEvent} from '../utils/googleAnalytics'

// Share block (portfolio styling): mono eyebrow label + circular bordered
// icon buttons that fill terracotta on hover, like the footer socials.
const Share = ({articleURL, articleName, hideShareText = false}) => {
  const URL = siteUrl(articleURL)
  const sharePlatforms = [
    {
      name: 'Facebook',
      Icon: FiFacebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(URL)}`,
    },
    {
      name: 'Twitter',
      Icon: FiTwitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(articleName)}&url=${encodeURIComponent(URL)}`,
    },
    {
      name: 'LinkedIn',
      Icon: FiLinkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(URL)}`,
    },
    {
      name: 'WhatsApp',
      Icon: IoLogoWhatsapp,
      url: `https://wa.me/?text=${encodeURIComponent(`${articleName} ${URL}`)}`,
    },
  ]

  return (
    <div className={`share-block${hideShareText ? ' is-popup' : ''}`}>
      {hideShareText ? null : (
        <div className='share-heading'>
          Share
          <FiShare2
            aria-hidden='true'
            title='Share this article on different platforms.'
          />
        </div>
      )}
      <div className='share-row'>
        {sharePlatforms.map(({name, Icon, url}) => (
          <a
            key={name}
            href={url}
            target='_blank'
            rel='noreferrer noopener'
            aria-label={`Share on ${name}`}
            title={`Share on ${name}`}
            className='share-button'
            onClick={() =>
              trackGAEvent(
                'social icons',
                `clicked on ${name} share link`,
                'icon click'
              )
            }>
            <Icon aria-hidden='true' />
          </a>
        ))}
      </div>
    </div>
  )
}

Share.propTypes = {
  articleURL: PropTypes.string,
  articleName: PropTypes.string,
  hideShareText: PropTypes.bool,
}

export default Share
