import { FullscreenControl } from 'react-map-gl'

export const FullScreenControl = ({ left = 0, top = 46 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        padding: '10px',
        boxShadow: '2px 2px 10px 2px rgba(0,0,0,0.75)',
      }}
    >
      <FullscreenControl />
    </div>
  )
}
