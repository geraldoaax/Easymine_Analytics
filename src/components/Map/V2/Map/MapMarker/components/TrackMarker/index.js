import { useState } from 'react'
import { Map } from '@/components/Map/V2/Map'
import { Popover, Typography } from 'antd'
import { formatMessage } from 'umi'
import { formatDateTime } from '@/utils/report/tableUtils'

const { Text } = Typography

const Item = ({ labelId, value, unit }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '5px 0',
        color: '#000',
        fontSize: '21px',
      }}
    >
      <Text
        style={{
          marginRight: '10px',
        }}
      >
        {formatMessage({ id: labelId })}:
      </Text>
      <span>
        <Text>{value}</Text>
        {unit && (
          <span style={{ marginLeft: '5px' }}>{<Text>{unit}</Text>}</span>
        )}
      </span>
    </div>
  )
}

const Info = ({ track, onClick }) => {
  return (
    <div onClick={onClick}>
      {track?.Tag && (
        <Item labelId="map.track.label.equipmet" value={track.Tag} />
      )}
      <Item labelId="map.track.label.front" value={track.Frente} />
      <Item
        labelId="map.track.label.speed"
        value={track.Velocidade}
        unit="km/h"
      />
      <Item labelId="map.track.label.operator" value={track.Operador} />
      <Item
        labelId="map.track.label.date"
        value={formatDateTime(track.Data, 'DD/MM/YYYY HH:mm:ss', true)}
      />
    </div>
  )
}

export const TrackMarker = ({ track, color = 'red' }) => {
  const [open, setOpen] = useState(false)

  const hide = () => {
    setOpen(false)
  }

  const handleOpenChange = newOpen => {
    setOpen(newOpen)
  }

  if (!track) return null

  return (
    <Map.Marker
      longitude={_.get(track, 'Longitude')}
      latitude={_.get(track, 'Latitude')}
    >
      <Popover
        content={<Info track={track} onClick={hide} />}
        title={_.get(track, 'OcorrenciaTipo')}
        // trigger="click"
        open={open}
        onOpenChange={handleOpenChange}
      >
        <div
          style={{
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: color,
            border: '2px solid white',
          }}
        />
      </Popover>
    </Map.Marker>
  )
}
