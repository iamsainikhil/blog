import PropTypes from 'prop-types'
import {default as NextLink} from 'next/link'
import {RichText} from 'prismic-reactjs'
import {FiArrowLeft, FiArrowRight} from 'react-icons/fi'
import {linkResolver} from '../prismic-configuration'

const titleOf = (article) => {
  if (!article) return ''
  try {
    return RichText.asText(article.data.title) || article.uid || ''
  } catch {
    return article.uid || ''
  }
}

// Previous/Next note cards (portfolio blog/[uid] "More notes" nav).
// prevArticle is the newer note, nextArticle the older one, matching the
// newest-first ordering of the notes archive.
const PrevNextNotes = ({prevArticle, nextArticle}) => {
  if (!prevArticle && !nextArticle) return null

  return (
    <nav aria-label='More notes' className='prev-next-nav'>
      {prevArticle ? (
        <NextLink href={linkResolver(prevArticle)} className='prev-next-card'>
          <span className='prev-next-label'>
            <FiArrowLeft
              aria-hidden='true'
              className='prev-next-arrow prev-next-arrow-left'
            />
            Previous
          </span>
          <span className='prev-next-title'>{titleOf(prevArticle)}</span>
        </NextLink>
      ) : (
        <span />
      )}
      {nextArticle ? (
        <NextLink
          href={linkResolver(nextArticle)}
          className='prev-next-card is-next'>
          <span className='prev-next-label'>
            Next
            <FiArrowRight
              aria-hidden='true'
              className='prev-next-arrow prev-next-arrow-right'
            />
          </span>
          <span className='prev-next-title'>{titleOf(nextArticle)}</span>
        </NextLink>
      ) : null}
    </nav>
  )
}

PrevNextNotes.propTypes = {
  prevArticle: PropTypes.object,
  nextArticle: PropTypes.object,
}

export default PrevNextNotes
