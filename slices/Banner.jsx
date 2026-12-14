import Image from 'next/image'
import PropTypes from 'prop-types'

const Banner = ({image: {alt, url, dimensions}}) => {
  return (
    <div
      sx={{
        pb: 2,
        my: 4,
        mx: 'auto',
        borderRadius: '2rem',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'highlight',
        overflow: 'hidden',
      }}>
      <Image
        src={url}
        alt={alt}
        title={alt}
        width={dimensions.width}
        height={dimensions.height}
        sizes='100vw'
        style={{width: '100%', height: 'auto'}}
      />

      <p
        sx={{
          textAlign: 'center',
          margin: '0 auto',
          pt: 2,
          fontFamily: 'heading',
          fontSize: [1, 2],
          color: 'secondary',
        }}>
        {alt}
      </p>
    </div>
  )
}

Banner.defaultProps = {
  image: {
    alt: '',
    url: '',
    dimensions: {
      width: 0,
      height: 0,
    },
  },
}

Banner.propTypes = {
  image: PropTypes.object,
}

export default Banner
