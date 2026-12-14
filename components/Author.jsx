import PropTypes from 'prop-types'
import Image from 'next/image'
import {RichText} from 'prismic-reactjs'
import htmlSerializer from '../utils/htmlSerializer'

// Author card (portfolio article page): paper panel, mono terracotta
// eyebrow, avatar + name + social text links, bio below.
const Author = ({author}) => {
  if (!author) return null
  const hasAvatar = author.avatar && author.avatar.url
  const socials = (author.social_links || []).filter(
    (platform) => platform.platform_url
  )

  return (
    <div
      sx={{
        my: 4,
        p: 4,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'highlight',
        backgroundColor: 'paper',
        borderRadius: '2rem',
      }}>
      <div
        sx={{
          fontFamily: 'code',
          fontSize: '0.625rem',
          textTransform: 'uppercase',
          letterSpacing: '0.22em',
          color: 'terracotta',
        }}>
        Written by
      </div>
      <div
        sx={{
          mt: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}>
        {hasAvatar ? (
          <Image
            src={author.avatar.url}
            alt={author.avatar.alt || author.name || ''}
            title={author.avatar.alt || author.name || ''}
            width={56}
            height={56}
            style={{width: '3.5rem', height: '3.5rem', flexShrink: 0}}
            className='author-avatar'
          />
        ) : null}
        <div>
          <h3
            sx={{
              m: 0,
              fontFamily: 'heading',
              fontSize: 3,
              fontWeight: 'heading',
              color: 'text',
            }}>
            {author.name}
          </h3>
          {socials.length ? (
            <div
              sx={{
                mt: 1,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 3,
                fontSize: 1,
                a: {
                  color: 'moss',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  '&:hover': {color: 'terracotta'},
                },
              }}>
              {socials.map((platform, index) => (
                <a
                  key={index}
                  href={platform.platform_url}
                  target='_blank'
                  rel='noreferrer noopener'
                  aria-label={platform.platform_name || 'Social link'}>
                  {platform.platform_name}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      {author.bio ? (
        <div
          sx={{
            mt: 3,
            fontSize: 1,
            lineHeight: 'body',
            color: 'secondary',
            '& p': {m: 0},
          }}>
          <RichText render={author.bio} htmlSerializer={htmlSerializer} />
        </div>
      ) : null}
    </div>
  )
}

Author.propTypes = {
  author: PropTypes.object,
}

export default Author
