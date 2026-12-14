import {useState, Fragment} from 'react'
import Highlight, {defaultProps} from 'prism-react-renderer'
import dark from 'prism-react-renderer/themes/vsDark'
import {useThemeUI} from 'theme-ui'
import styled from '@emotion/styled'

/* copy to clipboard UI/UX */
import {CopyToClipboard} from 'react-copy-to-clipboard'
import {ToastContainer, toast, Slide} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

/**
 * You can customize the code syntax style using prism themes
 * custom syntax highlight theme
 * generate your own theme at
 * http://k88hudson.github.io/syntax-highlighting-theme-generator/www/
 * if you do want to use the custom theme,
 * then remove light & dark themes from prism-react-rendered
 */
import {RichText} from 'prismic-reactjs'

const Code = ({data: {primary}}) => {
  const {theme} = useThemeUI()
  const [copied, setCopied] = useState(false)

  /**
   * Toast
   * language of the block copied to clipboard
   * @param {String} lang
   */
  const copyText = (lang) => {
    // remove older toast and copied state
    toast.dismiss()
    setCopied(false)

    // new toast and copied state
    toast.info(`${lang.toUpperCase()} block copied to clipboard`, {
      onOpen: () => {
        setCopied(true)
      },
      onClose: () => {
        setCopied(false)
      },
    })
  }

  // Code blocks sit on the portfolio ink panel in both modes
  // (#28342D light / #161917 dark via the `code` token), bone text.
  const Button = styled.button`
    color: #fbf8f1;
    background: transparent;
    padding: 0.25rem 0.75rem;
    border: 1px solid rgba(251, 248, 241, 0.25);
    border-radius: 999px;
    font-family: ${theme.fonts.body};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: background-color 0.2s ease;
    &:hover {
      background: #c96f52;
      border-color: #c96f52;
    }
  `

  return (
    <Fragment>
      <Highlight
        {...defaultProps}
        theme={dark}
        code={RichText.asText(primary.code)}
        language={primary.lang}>
        {({className, style, tokens, getLineProps, getTokenProps}) => (
          <pre
            className={className}
            style={{
              ...style,
              backgroundColor: theme.colors.code,
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
              marginLeft: primary.type === 'List' ? '2.5rem' : null,
              border: '1px solid rgba(251, 248, 241, 0.1)',
              borderRadius: '1rem',
            }}>
            <div
              className={className}
              style={{
                ...style,
                margin: '-0.25rem auto 0.5rem auto',
                textAlign: 'right',
                color: '#fbf8f1',
                backgroundColor: 'transparent',
              }}>
              <span>{primary.lang.toUpperCase()}</span>
              <CopyToClipboard
                text={primary.code.text}
                onCopy={() => copyText(primary.lang)}
                style={{margin: '0 0.5rem'}}>
                {copied ? <span>Copied</span> : <Button>Copy</Button>}
              </CopyToClipboard>
            </div>
            {tokens.map((line, i) => (
              <div {...getLineProps({line, key: i})}>
                {line.map((token, key) => (
                  <span {...getTokenProps({token, key})} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
      <ToastContainer
        autoClose={2500}
        closeOnClick
        newestOnTop
        pauseOnHover
        transition={Slide}
        draggable
        role='alert'
      />
    </Fragment>
  )
}

export default Code
