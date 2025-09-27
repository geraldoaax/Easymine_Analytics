import React, { memo, useEffect, useMemo, useState } from 'react'
import { useSelector } from 'dva'
import { SyncOutlined } from '@ant-design/icons'
import { Tooltip } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'

function SocketView() {
  const isConnected = useSelector(state => state.socket.connected)

  /**
   * @type { pingMs: number, timeStampUnixTime: number}
   * pingMs: -1 if not connected
   * timeStampUnixTime: -1 if not connected
   */
  const kafkaPing = useSelector(state => state.socket.kafkaPing)

  const isKafkaConnected = useMemo(() => {
    if (kafkaPing.pingMs === -1) return false

    const lastPingMs = Date.now() - kafkaPing.timeStampUnixTime
    return lastPingMs < 15 * 60 * 1000 // 15 min without ping, it's disconnected
  }, [kafkaPing])

  if (isConnected && !isKafkaConnected) {
    return (
      <Tooltip
        title={
          formatMessage({
            id: isConnected
              ? 'component.socket.view-status-connected'
              : 'component.socket.view-status-disconnected',
          }) +
          `Kafka is not responding since: ${moment(
            kafkaPing.timeStampUnixTime
          ).format('DD/MM/YYYY HH:mm:ss')}`
        }
      >
        <SyncOutlined style={{ color: '#f0a800' }} />
      </Tooltip>
    )
  }

  return isConnected ? (
    <Tooltip
      title={
        <div>
          {formatMessage({ id: 'component.socket.view-status-connected' })}{' '}
          <br />
          {`KafkaPing: ${kafkaPing.pingMs}ms`}
        </div>
      }
    >
      <SyncOutlined style={{ color: '#00a854' }} />
    </Tooltip>
  ) : (
    <Tooltip
      title={
        <div>
          {formatMessage({ id: 'component.socket.view-status-disconnected' })}{' '}
          <br />
          {`KafkaPing: ${kafkaPing.pingMs}ms`}
        </div>
      }
    >
      <SyncOutlined spin style={{ color: '#f04134' }} />
    </Tooltip>
  )
}

export default memo(SocketView)
