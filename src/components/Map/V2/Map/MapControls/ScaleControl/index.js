import { ScaleControl as InternalScaleControl } from 'react-map-gl'

export const ScaleControl = ({ left = 0, bottom = 26 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left,
        padding: '10px',
        boxShadow: '2px 2px 10px 2px rgba(0,0,0,0.75)',
      }}
    >
      <InternalScaleControl />
    </div>
  )
}
