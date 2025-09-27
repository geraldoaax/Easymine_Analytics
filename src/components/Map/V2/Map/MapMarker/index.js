import React from 'react'
import { Marker as InternalMarker } from 'react-map-gl'

export const MapMarker = ({
  index,
  context,
  latitude,
  longitude,
  onClick,
  children,
  ...props
}) => {
  if (!latitude || !longitude) return null

  return (
    <InternalMarker longitude={longitude} latitude={latitude} {...props}>
      <div
        className="marker"
        onClick={() => onClick && onClick(index, context)}
      >
        {children}
      </div>
    </InternalMarker>
  )
}
