import { Popup } from 'react-map-gl'
import { MapPopupContext } from './Context'

export const MapPopup = ({
  payload,
  visible,
  onVisibleChange,
  children,
  ...props
}) => {
  const handleClose = () => {
    onVisibleChange && onVisibleChange(false)
  }

  if (!payload || !visible) return null

  return (
    <MapPopupContext.Provider value={{ payload }}>
      <Popup
        latitude={payload.latitude}
        longitude={payload.longitude}
        closeButton={true}
        closeOnClick={true}
        onClose={handleClose}
        anchor="top"
      >
        <div
          style={{
            padding: '10px',
            borderRadius: '5px',
            border: '1px solid #000',
          }}
        >
          {children}
        </div>
      </Popup>
    </MapPopupContext.Provider>
  )
}
