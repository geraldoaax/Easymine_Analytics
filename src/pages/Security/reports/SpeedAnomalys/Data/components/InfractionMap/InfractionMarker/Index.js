import React, { useContext, useEffect, useState } from 'react'
import { Marker } from 'react-map-gl'
import { ReportContext } from '../../../../Context/ReportContext'
import Pin from './Pin/index'
import { isLatitude, isLongitude } from '@/utils/utils'

export default function InfractionMarker() {
  const { record } = useContext(ReportContext)
  const [infraction, setInfraction] = useState(null)

  useEffect(() => {
    if (!record) return
    if (!isLatitude(record.Latitude) || !isLongitude(record.Longitude)) {
      return setInfraction(null)
    }

    setInfraction(_.pick(record, ['Latitude', 'Longitude', 'InfracaoID']))
  }, [record])

  if (!infraction) return null

  return (
    <Marker
      key={`marker-${infraction.InfracaoID}`}
      latitude={infraction.Latitude}
      longitude={infraction.Longitude}
      offsetLeft={-20}
      offsetTop={-10}
      anchor="bottom"
    >
      <Pin />
    </Marker>
  )
}
