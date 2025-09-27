import { useEffect, useState } from 'react'
import { useViewMap } from '../../../MapContext'
import { MapPopup } from '../..'
import moment from 'moment'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

const getProperties = e => {
  if (e.features.length > 0) {
    const featuresArray = e.features.filter(e => {
      if (e.layer.id == 'points-layer') return true
      else return false
    })

    const data = _.get(featuresArray, '[0].properties.Data')

    const dateTime = data
      ? moment(data, 'DD/MM/YYYY HH:mm:ss').format(getDefaultDateTimeFormat())
      : ''

    return {
      dateTime,
      speed: _.get(featuresArray, '[0].properties.Velocidade'),
      operator: _.get(featuresArray, '[0].properties.Operador'),
      front: _.get(featuresArray, '[0].properties.Frente'),
      occurrenceType: _.get(featuresArray, '[0].properties.OcorrenciaTipo'),
      longitude: _.get(e.lngLat, '[0]'),
      latitude: _.get(e.lngLat, '[1]'),
    }
  }
}

export const TrackerPopup = ({ children, ...props }) => {
  const {
    isPopupVisible,
    hidePopup,
    showPopup,
    mapRef,
    mapEventListeners,
  } = useViewMap()
  const [payload, setPayload] = useState()

  const handleVisibleChange = visible => {
    if (visible) showPopup()
    else hidePopup()
  }

  const handleMapClick = e => {
    const properties = getProperties(e)
    console.log('properties', properties)
    if (
      properties &&
      Object.keys(properties).length > 0 &&
      _.get(properties, 'dateTime') !== undefined
    ) {
      setPayload(properties)
      showPopup()
    }
  }

  useEffect(() => {
    if (!mapEventListeners) return
    if (!mapRef.current) return

    mapEventListeners.on('click', handleMapClick)
  }, [mapEventListeners, mapRef])

  return (
    <MapPopup
      visible={isPopupVisible}
      onVisibleChange={handleVisibleChange}
      payload={payload}
      {...props}
    >
      {children}
    </MapPopup>
  )
}
