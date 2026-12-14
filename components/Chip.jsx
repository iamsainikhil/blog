import PropTypes from 'prop-types'

/**
 * Taxonomy pill label (portfolio article badges): transparent, hairline
 * border, mono uppercase moss text. The blog has no category/tag listing
 * pages, so pills are labels, not links.
 */
const Chip = ({name}) => {
  return (
    <span
      sx={{
        display: 'inline-block',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: 'moss',
        backgroundColor: 'transparent',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'highlight',
        fontFamily: 'code',
        fontSize: '0.625rem',
        py: 1,
        px: 3,
        borderRadius: '999px',
      }}>
      {name}
    </span>
  )
}

Chip.propTypes = {
  name: PropTypes.string,
}

export default Chip
