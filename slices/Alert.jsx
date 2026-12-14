import {RichText} from 'prismic-reactjs'
import htmlSerializer from '../utils/htmlSerializer'

// Alert callout (portfolio article-body): soft gold wash, rounded panel.
// The left accent keeps the alert type's retinted border colour.
const Alert = ({data: {primary}}) => {
  return (
    <div
      sx={{
        my: '1.5rem',
        p: '1.25rem',
        backgroundColor: 'goldSoft',
        color: 'text',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'highlight',
        borderLeftWidth: '4px',
        borderLeftStyle: 'solid',
        borderLeftColor: `${primary.type}Border`,
        borderRadius: '1.5rem',
        fontSize: [1, 2],
      }}>
      <RichText render={primary.content} htmlSerializer={htmlSerializer} />
    </div>
  )
}

export default Alert
