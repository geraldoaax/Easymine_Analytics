const renderTextBold = (matchingString, matches) => {
  let pattern = /\*([\w\s\-\d\/:\"]+)\*/
  let match = matchingString.match(pattern)
  return ` ${match[1]} `
}

const renderTextItalic = (matchingString, matches) => {
  let pattern = /\*\*([\w\s-\d\/:\"]+)\*\*/
  let match = matchingString.match(pattern)
  return ` ${match[1]} `
}

const renderTextHighlight = (matchingString, matches) => {
  let pattern = /\|([\w\s-\d\/:\"]+)\|*/
  let match = matchingString.match(pattern)
  return ` ${match[1]} `
}

export const parsePatterns = [
  {
    pattern: /#(\w+)/,
    style: {
      textDecorationLine: 'underline',
      color: 'orange',
      fontWeight: 'bold',
    },
  },
  {
    pattern: /\*\*([\w\s-\d\/:\"]+)\*\*/,
    style: { fontStyle: 'italic' },
    renderText: renderTextItalic,
  },
  {
    pattern: /\s+\*([\w\s\-\d\/:\"]+)\*\s+/,
    style: { fontWeight: 'bold' },
    renderText: renderTextBold,
  },

  {
    pattern: /\|([\w\s-\d\/:\"]+)\|*/,
    style: { fontWeight: 'bold', color: 'cyan' },
    renderText: renderTextHighlight,
  },
]
