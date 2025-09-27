import { ColorboxProps } from './types'

/**
 * 
 * @param {ColorboxProps} props
 * @returns {JSX.Element}
 */
export const Colorbox = ({ color, backgroundColor }) => {
  return (
    <div
      style={{
        width: 15,
        height: 15,
        marginTop: 5,
        marginLeft: 5,
        marginRight: 5,
        color,
        backgroundColor,
        borderStyle: 'solid',
        borderColor: '#000',
      }}
    />
  )
}
