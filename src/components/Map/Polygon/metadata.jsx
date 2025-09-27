import React, { useContext } from 'react'
import { Divider, Drawer } from 'antd'
import { formatMessage } from 'umi'

import { MapContext } from '@/components/Map/Context/'
import DestinyForm from '@/components/Map/Forms/Destiny'
import GeralInfoForm from '@/components/Map/Forms/GeralInfoForm'
import SourceForm from '@/components/Map/Forms/Source'
import ContentForm from '@/components/Map/Forms/Content'
import SecurityAreaForm from '@/components/Map/Forms/SecurityArea'
import RefuellingForm from '@/components/Map/Forms/Refuelling'

const padding02 = {
  padding: '0.2rem',
  borderColor: 'white',
}

export default function Metadata(props) {
  const { visible, close, lngLat } = props

  const { polygonName } = useContext(MapContext)

  return (
    <Drawer
      placement="right"
      closable
      onClose={() => close(false)}
      open={visible}
      mask={false}
      zIndex={999}
      width={480}
    >
      <Divider plain style={padding02} className="metadata-divider">
        {formatMessage({ id: 'map.label.generalData' })}
      </Divider>
      <GeralInfoForm lngLat={lngLat} />
      <Divider plain style={padding02} className="metadata-divider">
        {formatMessage({ id: 'map.label.specificData' })}
      </Divider>
      <div>
        {
          {
            source: <SourceForm close={close} />,
            destiny: <DestinyForm close={close} />,
            refuelling: <RefuellingForm close={close} />,
            virtualFence: <ContentForm close={close} />,
            securityArea: <SecurityAreaForm close={close} />,
          }[polygonName]
        }
      </div>
    </Drawer>
  )
}
