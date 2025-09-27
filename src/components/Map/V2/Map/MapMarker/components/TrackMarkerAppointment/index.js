import { Map } from '@/components/Map/V2/Map'
import { Typography } from 'antd'
import { formatMessage } from 'umi'
import { formatDateTime } from '@/utils/report/tableUtils'

const { Text } = Typography

const Item = ({ labelId, value, unit }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '2px 0',
        color: '#000',
        fontSize: '10px',
        lineHeight: '1.2',
      }}
    >
      <Text style={{ marginRight: '3px' }}>
        {formatMessage({ id: labelId })}:
      </Text>
      <span>
        <Text>{value}</Text>
        {unit && (
          <span style={{ marginLeft: '2px' }}>{<Text>{unit}</Text>}</span>
        )}
      </span>
    </div>
  )
}

const InfoBox = ({ track, occurrence }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '22px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(35,25,51,0.7)',
        color: 'black',
        padding: '4px 6px',
        borderRadius: '3px',
        boxShadow: '0 1px 4px rgba(35,25,51,1)',
        minWidth: '160px',
        zIndex: 100,
        whiteSpace: 'nowrap',
      }}
    >
      {track?.Tag && (
        <Item labelId="map.track.label.equipmet" value={track.Tag} />
      )}
      <Item labelId="map.track.label.occurrence" value={occurrence} />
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

export const TrackMarkerAppointment = ({
  track,
  color = 'red',
  occurrence = '',
}) => {
  if (!track) return null

  return (
    <Map.Marker
      longitude={_.get(track, 'Longitude')}
      latitude={_.get(track, 'Latitude')}
    >
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: color,
            border: '2px solid white',
          }}
        />
        <InfoBox track={track} occurrence={occurrence} />
      </div>
    </Map.Marker>
  )
}
