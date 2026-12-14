import {useMemo, useState} from 'react'
import PropTypes from 'prop-types'
import {default as NextLink} from 'next/link'
import Image from 'next/image'
import {RichText} from 'prismic-reactjs'
import {FiSearch} from 'react-icons/fi'
import {linkResolver} from './../prismic-configuration'
import formatDate from '../utils/formatDate'
import {trackGAEvent} from '../utils/googleAnalytics'

const asText = (field) => {
  try {
    return field ? RichText.asText(field) : ''
  } catch {
    return ''
  }
}

const dateShortOf = (value) => {
  if (!value) return ''
  const created = new Date(value)
  if (Number.isNaN(created.getTime())) return ''
  return `${String(created.getMonth() + 1).padStart(2, '0')}.${String(
    created.getDate()
  ).padStart(2, '0')}.${String(created.getFullYear()).slice(-2)}`
}

const toItem = (article) => {
  const data = article.data || {}
  const image = data.article_image || {}
  const categories = Array.isArray(data.categories) ? data.categories : []
  const firstCategory = categories[0]
  const categorySlug =
    (firstCategory && (firstCategory.slug || firstCategory.uid)) || ''
  const tags = Array.isArray(article.tags) ? article.tags : []
  return {
    id: article.id || article.uid,
    uid: article.uid || '',
    href: linkResolver(article),
    title: asText(data.title) || article.uid || 'Untitled',
    excerpt: asText(data.excerpt),
    categoryLabel: tags[0] || categorySlug || 'Notes',
    readLabel: data.read_time ? `${data.read_time} min read` : '',
    dateLabel: data.created ? formatDate(data.created) : '',
    dateShort: dateShortOf(data.created),
    tags,
    imageUrl: image.url || '',
    imageAlt: image.alt || '',
  }
}

const trackTitle = (item) =>
  trackGAEvent('home', `clicked on ${item.uid} article title`, 'text click')
const trackRead = (item) =>
  trackGAEvent('home', `clicked on ${item.uid} article read more`, 'link click')

const CardArt = ({item, sizes}) => {
  if (item.imageUrl) {
    return (
      <Image
        src={item.imageUrl}
        alt={item.imageAlt || item.title}
        fill
        sizes={sizes}
        className='card-art'
      />
    )
  }
  return (
    <span className='card-art-fallback' aria-hidden='true'>
      <span className='fallback-ring-outer' />
      <span className='fallback-ring-inner' />
      <span className='fallback-dot' />
    </span>
  )
}

/** Archive card (portfolio blog-search ArchiveCard): paper card, image,
 * mono meta, title, excerpt, "Read note". */
const ArchiveCard = ({item}) => {
  return (
    <article className='archive-card'>
      <NextLink
        href={item.href}
        aria-hidden='true'
        tabIndex={-1}
        className='stretched-link'
      />
      <div className='card-pill-row'>
        <span className='card-category'>{item.categoryLabel}</span>
        {item.dateShort ? (
          <span className='card-date-short'>{item.dateShort}</span>
        ) : null}
      </div>

      <NextLink
        href={item.href}
        className='card-image-link'
        aria-label={`${item.title}, read note`}
        onClick={() => trackTitle(item)}>
        <CardArt item={item} sizes='(max-width: 768px) 100vw, 50vw' />
      </NextLink>

      <div className='card-meta'>
        {item.readLabel || 'Note'}
        {item.dateLabel ? ` · ${item.dateLabel}` : ''}
      </div>
      <h3 className='card-title clamp-2'>
        <NextLink href={item.href} onClick={() => trackTitle(item)}>
          {item.title}
        </NextLink>
      </h3>
      {item.excerpt ? (
        <p className='card-excerpt clamp-2'>
          <NextLink href={item.href} className='block' onClick={() => trackRead(item)}>
            {item.excerpt}
          </NextLink>
        </p>
      ) : null}
      <NextLink
        href={item.href}
        className='read-link'
        onClick={() => trackRead(item)}>
        Read note
      </NextLink>
    </article>
  )
}

/** Featured guide card (portfolio blog-search FeaturedCard). */
const FeaturedCard = ({item}) => {
  const meta = [item.readLabel, item.dateLabel].filter(Boolean).join(' · ')
  return (
    <article className='featured-card'>
      <NextLink
        href={item.href}
        aria-hidden='true'
        tabIndex={-1}
        className='stretched-link'
      />
      <div className='featured-grid'>
        <div>
          <div className='featured-meta-row'>
            <span className='card-category'>{item.categoryLabel}</span>
            {meta ? <span className='card-meta'>{meta}</span> : null}
          </div>
          <h3 className='featured-title'>
            <NextLink href={item.href} onClick={() => trackTitle(item)}>
              {item.title}
            </NextLink>
          </h3>
          {item.excerpt ? (
            <p className='featured-excerpt'>
              <NextLink href={item.href} onClick={() => trackRead(item)}>
                {item.excerpt}
              </NextLink>
            </p>
          ) : null}
          <NextLink
            href={item.href}
            className='featured-read'
            onClick={() => trackRead(item)}>
            Read the full note
          </NextLink>
        </div>

        <NextLink
          href={item.href}
          className='featured-image'
          aria-label={`${item.title}, read note`}
          onClick={() => trackTitle(item)}>
          <CardArt
            item={item}
            sizes='(max-width: 1024px) 100vw, 45vw'
          />
        </NextLink>
      </div>
    </article>
  )
}

/**
 * Notes archive listing (portfolio blog-search): search strip + tag
 * filters, featured guide, archive grid.
 */
const Listing = ({articles = []}) => {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState(null)

  const items = useMemo(
    () => (articles || []).filter((article) => article && article.uid).map(toItem),
    [articles]
  )
  const tags = useMemo(
    () =>
      Array.from(new Set(items.flatMap((item) => item.tags))).slice(0, 6),
    [items]
  )

  const searching = query.trim().length > 0 || tag !== null
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (tag && !item.tags.includes(tag)) return false
      if (!q) return true
      return [item.title, item.excerpt, item.categoryLabel, ...item.tags]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [items, query, tag])

  return (
    <>
      <section className='notes-search full-bleed'>
        <div className='full-bleed-inner notes-search-inner'>
          <div className='search-box'>
            <FiSearch className='search-icon' aria-hidden='true' />
            <label htmlFor='notes-search' className='sr-only' style={{position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)'}}>
              Search notes
            </label>
            <input
              id='notes-search'
              type='search'
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder='Search notes by topic, stack, or keyword...'
              className='search-input'
            />
          </div>

          {tags.length ? (
            <div className='tag-filters' role='group' aria-label='Filter by tag'>
              <button
                type='button'
                onClick={() => setTag(null)}
                aria-pressed={tag === null}
                className={`tag-filter${tag === null ? ' active' : ''}`}
                style={{textTransform: 'none'}}>
                All notes
              </button>
              {tags.map((itemTag) => (
                <button
                  key={itemTag}
                  type='button'
                  onClick={() => setTag(tag === itemTag ? null : itemTag)}
                  aria-pressed={tag === itemTag}
                  className={`tag-filter${tag === itemTag ? ' active' : ''}`}>
                  {itemTag}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {searching ? (
        <section className='notes-section'>
          <div className='section-eyebrow'>
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            {query.trim() ? ` for “${query.trim()}”` : ''}
            {tag ? ` in ${tag}` : ''}
          </div>
          {filtered.length ? (
            <div className='card-grid'>
              {filtered.map((item) => (
                <ArchiveCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className='empty-notes'>
              No notes match, try fewer words or a different tag.
            </p>
          )}
        </section>
      ) : items.length ? (
        <>
          <section className='notes-section'>
            <div className='section-eyebrow'>Featured Guide</div>
            <h2 className='section-title' style={{marginBottom: '2.5rem'}}>
              Start here.
            </h2>
            <FeaturedCard item={items[0]} />
          </section>

          <section id='all-notes' className='archive-band full-bleed'>
            <div className='full-bleed-inner notes-section'>
              <div className='archive-heading'>
                <div>
                  <div className='section-eyebrow'>Writing</div>
                  <h2 className='archive-title'>
                    Notes &amp;
                    <br />
                    <span className='accent-word'>build guides.</span>
                  </h2>
                </div>
                <p className='archive-caption'>
                  Practical guides, architecture patterns, and build logs
                  written to save you hours of trial and error.
                </p>
              </div>

              {/* Featured guide (items[0]) excluded so it doesn't repeat here. */}
              <div className='card-grid'>
                {items.slice(1).map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className='notes-section'>
          <p className='empty-notes'>
            No articles loaded yet. Check the Prismic env vars in
            `.env.local` / Vercel.
          </p>
        </section>
      )}
    </>
  )
}

Listing.propTypes = {
  articles: PropTypes.array,
}

export default Listing
