import { useEffect, useState, useRef } from 'react'
import { useViewMap } from '../MapContext'
import { ModalGoTo } from './components/ModalGoTo'

export const MapCursorPosition = ({ position = { top: 50, right: 10 } }) => {
  const { mapEventListeners, focusOnPosition } = useViewMap()
  const [cursorPosition, setCursorPosition] = useState(null)
  const lastUpdate = useRef(Date.now())
  const [isModalVisible, setIsModalVisible] = useState(false)

  const handleOpenModal = () => setIsModalVisible(true)

  const updateCursorPosition = e => {

    if (Date.now() - lastUpdate.current < 1000) return

    const { lngLat } = e
    const [longitude, latitude] = lngLat
    setCursorPosition({ longitude, latitude })
    lastUpdate.current = Date.now()
  }

  useEffect(() => {
    return mapEventListeners.on('mousemove', e => {
      updateCursorPosition(e)
    })
  }, [mapEventListeners])

  if (!cursorPosition) return null

  return (
    <>
      <div
        style={{
          position: 'absolute',
          ...position,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '5px 10px',
          cursor: 'pointer',
        }}
        onClick={handleOpenModal}
      >
        {`(${cursorPosition.longitude.toFixed(
          6
        )}, ${cursorPosition.latitude.toFixed(6)})`}

      </div>
      <ModalGoTo
        onSubmit={({
          latitude,
          longitude
        }) => focusOnPosition({ latitude, longitude })}
        onVisibityChange={setIsModalVisible}
        visible={isModalVisible}
      />
    </>
  )
}
