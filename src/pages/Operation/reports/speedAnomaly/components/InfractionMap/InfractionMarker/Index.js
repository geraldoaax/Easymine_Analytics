import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
import React, { useContext, useState } from 'react'
import { Marker } from 'react-map-gl'
import Pin from './Pin/index'

// function isLatitude(lat) {
//   return lat && isFinite(lat) && Math.abs(lat) <= 90
// }

// function isLongitude(lng) {
//   return lng && isFinite(lng) && Math.abs(lng) <= 180
// }

export default function InfractionMarker() {
  const appcontext = useContext(ReportContext)

  const [equipments, setEquipments] = useState([])

  let infraction = []

  infraction = { ...appcontext.infraction }

  function isLatitude(lat) {
    return lat && isFinite(lat) && Math.abs(lat) <= 90
  }

  function isLongitude(lng) {
    return lng && isFinite(lng) && Math.abs(lng) <= 180
  }

  if (
    infraction < 0 ||
    !isLatitude(infraction.Latitude) ||
    !isLongitude(infraction.Longitude)
  ) {
    return null
  }

  // console.log(infraction, 'infractionMap')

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
