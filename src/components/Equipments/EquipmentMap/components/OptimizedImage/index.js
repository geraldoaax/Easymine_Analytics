import { Image } from 'antd'
import { memo } from 'react'

export const OptimizedImage = memo(
  ({ src, alt, direction }) => {
    return (
      <Image
        src={src}
        preview={false}
        style={{
          transform: `rotate(${direction || 0}deg) `,
          animation: 'spin 4s linear infinite',
          filter: 'drop-shadow(5px 5px 5px #222)',
          opacity: 0.8,
        }}
        alt={alt}
        width={23}
      />
    )
  },
  (prevProps, nextProps) => {
    return _.isEqual(prevProps, nextProps)
  }
)
