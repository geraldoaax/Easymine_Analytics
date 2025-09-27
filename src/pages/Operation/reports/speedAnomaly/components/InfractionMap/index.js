import Map from '@/components/Security/Map'
import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
import React, { useContext, useState } from 'react'
import styles from './index.less'
import InfractionMarker from './InfractionMarker/Index'
export default function InfractionMap() {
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

  // if (
  //   infraction < 0 ||
  //   !isLatitude(infraction.Latitude) ||
  //   !isLongitude(infraction.Longitude)
  // ) {
  //   return null
  // }

  // console.log(infraction, 'infractionMap')

  return (
    <div className={styles.Margin}>
      <Map
        lat={infraction.Latitude}
        lng={infraction.Longitude}
        zoom={150}
        containerWidth="75vh"
        containerHeight="60vh"
      >
        <InfractionMarker />
      </Map>
    </div>
  )
}
