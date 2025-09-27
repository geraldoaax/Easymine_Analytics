import { ReportContext } from '../../../Context/ReportContext'
import React, { useContext, useEffect, useState } from 'react'
import InfractionMarker from './InfractionMarker/Index'
import BaseMap from '@/components/Map/BaseMap'
import { isLatitude, isLongitude } from '@/utils/utils'
import styles from './index.less'

export default function InfractionMap() {
  const [infraction, setInfraction] = useState(null)

  const { record } = useContext(ReportContext)

  useEffect(() => {
    if (!record) return

    if (!isLatitude(record.Latitude) || !isLongitude(record.Longitude)) {
      return setInfraction(null)
    }

    setInfraction(_.pick(record, ['Latitude', 'Longitude']))
  }, [record])

  if (!infraction) return null

  return (
    <div className={styles.Margin}>
      <BaseMap
        latitude={infraction.Latitude}
        longitude={infraction.Longitude}
        // zoom={200}
        height={'70vh'}
        width={900}
      >
        <InfractionMarker />
      </BaseMap>
    </div>
  )
}
