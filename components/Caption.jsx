import {FiArrowDownRight, FiBookOpen} from 'react-icons/fi'
import {HeroEyebrow, Squiggle} from './Decorations'
import HeroVisual from './HeroVisual'

// Notes archive hero (portfolio BLOG_HERO in lib/content.ts): the blog's
// landing is the Notes page itself — no separate portfolio landing.
const BLOG_HERO = {
  eyebrow: 'Notes',
  titleTop: 'Ideas in',
  titleAccent: 'motion.',
  subcopy:
    'Notes on frontend architecture, product experimentation, and developer tooling, plus walkthroughs on building, automating, and debugging software.',
}

const Caption = () => {
  return (
    <section className='notes-hero'>
      <div className='hero-grid'>
        <div>
          <HeroEyebrow icon={FiBookOpen}>{BLOG_HERO.eyebrow}</HeroEyebrow>
          <h1 className='hero-title'>
            {BLOG_HERO.titleTop}{' '}
            <span className='accent-word'>
              {BLOG_HERO.titleAccent}
              <Squiggle />
            </span>
          </h1>
          <p className='hero-subcopy'>{BLOG_HERO.subcopy}</p>
          <div className='hero-actions'>
            <a href='#all-notes' className='btn-pill btn-terracotta'>
              Browse all notes
              <FiArrowDownRight aria-hidden='true' />
            </a>
          </div>
        </div>

        <HeroVisual
          badgeText={
            <>
              notes worth
              <br />
              keeping
            </>
          }
        />
      </div>
    </section>
  )
}

export default Caption
