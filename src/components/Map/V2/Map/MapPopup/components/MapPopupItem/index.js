import React from 'react'
import { formatMessage } from 'umi'
import { usePopupMap } from '../../Context'

export const MapPopupItem = ({ name, labelId, unit }) => {
  const { payload } = usePopupMap()
  const value = payload[name]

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
      <strong
        style={{
          marginRight: '10px',
        }}
      >
        {formatMessage({ id: labelId })}:
      </strong>
      <span>
        {value}
        {unit && <span style={{ marginLeft: '5px' }}>{unit}</span>}
      </span>
    </div>
  )
}
