import React from 'react'
import TextExtraction from './lib/TextExtraction'

export const PATTERNS = {
  /**
   * Segments/Features:
   *  - http/https support https?
   *  - auto-detecting loose domains if preceded by `www.`
   *  - Localized & Long top-level domains \.(xn--)?[a-z0-9-]{2,20}\b
   *  - Allowed query parameters & values, it's two blocks of matchers
   *    ([-a-zA-Z0-9@:%_\+,.~#?&\/=]*[-a-zA-Z0-9@:%_\+~#?&\/=])*
   *    - First block is [-a-zA-Z0-9@:%_\+\[\],.~#?&\/=]* -- this matches parameter names & values (including commas, dots, opening & closing brackets)
   *    - The first block must be followed by a closing block [-a-zA-Z0-9@:%_\+\]~#?&\/=] -- this doesn't match commas, dots, and opening brackets
   */
  url: /(https?:\/\/|www\.)[-a-zA-Z0-9@:%._\+~#=]{1,256}\.(xn--)?[a-z0-9-]{2,20}\b([-a-zA-Z0-9@:%_\+\[\],.~#?&\/=]*[-a-zA-Z0-9@:%_\+\]~#?&\/=])*/i,
  phone: /[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,7}/,
  email: /\S+@\S+\.\S+/,
}

export const ParsedText = ({ children, parse, childrenProps, ...props }) => {
  const getPatterns = () => {
    return parse.map(option => {
      const { type, ...patternOption } = option
      if (type) {
        if (!PATTERNS[type]) {
          throw new Error(`${option.type} is not a supported type`)
        }
        patternOption.pattern = PATTERNS[type]
      }

      return patternOption
    })
  }

  const getParsedText = () => {
    if (!parse) {
      return children
    }
    if (typeof children !== 'string') {
      return children
    }

    const textExtraction = new TextExtraction(children, getPatterns())

    return textExtraction.parse().map((extProps, index) => {
      const { style, remainder } = extProps
      const { children: text } = extProps

      console.log('extProps', extProps)
      return (
        <span
          key={`parsedText-${index}`}
          style={style}
          {...childrenProps}
          {...remainder}
        >
          {text}
        </span>
      )
    })
  }

  return <span {...props}>{getParsedText()}</span>
}
