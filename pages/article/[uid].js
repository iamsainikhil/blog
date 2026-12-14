import {Fragment, useState} from 'react'
import {client} from '../../prismic-configuration'
import {RichText} from 'prismic-reactjs'
import Prismic from 'prismic-javascript'
import {default as NextLink} from 'next/link'
import {
  Layout,
  SliceMachine,
  Chip,
  Author,
  Share,
  DisqusComments,
} from '../../components'
import ReadingProgress from '../../components/ReadingProgress'
import PrevNextNotes from '../../components/PrevNextNotes'
import {FiArrowLeft, FiClock, FiShare2} from 'react-icons/fi'
import {Banner} from '../../slices'
import formatDate from '../../utils/formatDate'
import {useRouter} from 'next/router'

export default function Article({
  uid,
  tags,
  article,
  author,
  articles,
  prevArticle,
  nextArticle,
}) {
  const {asPath: URL} = useRouter()
  const [showComments, setShowComments] = useState(false)
  const [showShareIcons, setShowShareIcons] = useState(false)
  const toggleShareIcons = () => {
    setShowShareIcons(!showShareIcons)
  }
  const toggleComments = () => {
    setShowComments(!showComments)
  }
  const title = RichText.asText(article.title)

  return (
    <Fragment>
      <Layout
        page='Article'
        title={title}
        description={RichText.asText(article.excerpt)}
        image={article.article_image ? article.article_image.url : undefined}
        pathUrl={URL}>
        <ReadingProgress>
          <div className='article-page'>
            <NextLink href='/' className='back-link'>
              <FiArrowLeft aria-hidden='true' style={{width: '1rem', height: '1rem'}} />
              All notes
            </NextLink>

            {/* categories */}
            <div className='article-categories'>
              {article.categories.map(({slug}, index) => {
                return slug && <Chip name={slug} key={index} />
              })}
            </div>

            <div className='article-header'>
              <h1 className='article-title'>{title}</h1>

              <div className='article-meta'>
                {author ? (
                  <span className='article-author-mini'>
                    {author.avatar && author.avatar.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={author.avatar.url}
                        alt=''
                        aria-hidden='true'
                        style={{
                          width: '2.25rem',
                          height: '2.25rem',
                          borderRadius: '999px',
                          objectFit: 'cover',
                        }}
                      />
                    ) : null}
                    {author.name}
                  </span>
                ) : null}
                <span
                  title={formatDate(article.created)}
                  aria-label={formatDate(article.created)}>
                  {formatDate(article.created)}
                </span>
                <span
                  title='Time to read the article'
                  aria-label='Time to read the article'
                  style={{display: 'inline-flex', alignItems: 'center', gap: '0.375rem'}}>
                  <FiClock
                    aria-hidden='true'
                    style={{color: 'var(--color-terracotta)'}}
                  />
                  {article.read_time} min read
                </span>
                <span style={{position: 'relative', display: 'inline-flex'}}>
                  <FiShare2
                    style={{
                      fontSize: '1.125rem',
                      color: 'var(--color-moss)',
                      cursor: 'pointer',
                    }}
                    title={`Share ${title} article on different platforms.`}
                    aria-label={`Share ${title} article on different platforms.`}
                    onMouseEnter={toggleShareIcons}
                    onClick={toggleShareIcons}
                  />
                  {/* Share */}
                  {showShareIcons && (
                    <div
                      sx={{
                        position: 'absolute',
                        top: '1.75rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 20,
                        backgroundColor: 'paper',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                        borderColor: 'highlight',
                        borderRadius: '1rem',
                        p: 2,
                      }}
                      onMouseLeave={toggleShareIcons}>
                      <Share
                        articleURL={URL}
                        articleName={title}
                        hideShareText={true}
                      />
                    </div>
                  )}
                </span>
              </div>
            </div>

            <p className='article-lead'>{RichText.asText(article.excerpt)}</p>

            <div className='article-hero-image'>
              <Banner image={article.article_image} />
            </div>

            {/* slices */}
            <div className='article-body-wrap'>
              <div className='article-body'>
                <SliceMachine slices={article.body} />
              </div>

              <p className='article-updated'>
                This article was last updated on {formatDate(article.modified)}
              </p>

              {/* tags */}
              <div
                sx={{
                  display: 'flex',
                  flexFlow: 'row wrap',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  my: 2,
                  gap: 2,
                }}>
                {tags.map((tag, index) => {
                  return <Chip name={tag} key={index} />
                })}
              </div>

              {/* Share */}
              <Share articleURL={URL} articleName={title} />

              {author && <Author author={author} />}

              <PrevNextNotes prevArticle={prevArticle} nextArticle={nextArticle} />

              <p style={{textAlign: 'center', marginTop: '3rem'}}>
                <button
                  onClick={toggleComments}
                  sx={{
                    py: 2,
                    px: 4,
                    color: 'onPrimary',
                    backgroundColor: 'terracotta',
                    fontFamily: 'body',
                    fontWeight: 'heading',
                    fontSize: [1, 2],
                    border: 'none',
                    borderRadius: '999px',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'clay',
                    },
                  }}>
                  {showComments ? 'Hide' : 'Show'} Comments
                </button>
              </p>

              {/* Disqus comments */}
              {showComments ? (
                <div sx={{mt: 4}}>
                  <DisqusComments slug={uid} title={title} pathname={URL} />
                </div>
              ) : null}
            </div>
          </div>
        </ReadingProgress>
      </Layout>
    </Fragment>
  )
}

export async function getStaticProps({
  params,
  preview = null,
  previewData = {},
}) {
  const {uid} = params
  const {ref} = previewData
  const {tags, data: article} = await client.getByUID(
    'article',
    uid,
    ref ? {ref} : null
  )
  // get authorID
  const authorId = await article?.author?.id
  // fetch author data based on authorId
  const {data: author} = await client.getByID(authorId, ref ? {ref} : null)
  const {results: articles} = await client.query(
    Prismic.Predicates.at('document.type', 'article')
  )
  // Previous/Next follow the archive ordering (newest first), matching
  // the home listing and the portfolio article page.
  const ordered = [...articles].sort((a, b) => {
    const dateOf = (item) =>
      new Date(item.data.created || item.first_publication_date).getTime() ||
      0
    return dateOf(b) - dateOf(a)
  })
  const currentIndex = ordered.findIndex((item) => item.uid === uid)
  const prevArticle =
    currentIndex > 0 ? ordered[currentIndex - 1] : null
  const nextArticle =
    currentIndex >= 0 && currentIndex < ordered.length - 1
      ? ordered[currentIndex + 1]
      : null
  return {
    props: {uid, tags, article, author, articles, prevArticle, nextArticle, preview},
  }
}

export async function getStaticPaths() {
  const {results} = await client.query(
    Prismic.Predicates.at('document.type', 'article')
  )

  const paths = results.map((article) => {
    return {
      params: {
        uid: article.uid,
      },
    }
  })
  return {
    paths,
    fallback: false,
  }
}
