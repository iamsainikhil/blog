import Prismic from 'prismic-javascript'
import {client} from '../prismic-configuration'
import {Layout, Caption, Listing} from './../components'
import RssSubscribe from '../components/RssSubscribe'

export default function Home({articles}) {
  return (
    <Layout>
      <Caption />
      <Listing articles={articles.results} />
      <section className='rss-section'>
        <div className='rss-section-inner'>
          <div>
            <div className='section-eyebrow' style={{marginBottom: '0.25rem'}}>
              Stay Updated
            </div>
            <p className='rss-section-text'>
              Prefer reading in an RSS reader? Subscribe directly to the
              feed.
            </p>
          </div>
          <RssSubscribe feedUrl='https://iamsainikhil.com/feed.xml' />
        </div>
      </section>
    </Layout>
  )
}

export async function getStaticProps() {
  const articles = await client.query(
    Prismic.Predicates.at('document.type', 'article'),
    {orderings: '[my.article.created desc]', pageSize: 100, page: 1}
  )
  return {
    props: {
      articles,
    },
  }
}
