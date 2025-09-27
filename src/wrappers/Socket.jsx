import React, { useEffect, useCallback } from 'react'
import { useSelector, useDispatch } from 'dva'
import socketIOClient from 'socket.io-client'

import socket from '@/services/socket'

const SocketWrapper = ({ children }) => {
  const dispatch = useDispatch()

  const onConnect = useCallback(() => {
    dispatch({ type: 'socket/setConnected', payload: true })
  }, [])

  const onDisconnect = useCallback(() => {
    dispatch({ type: 'socket/setConnected', payload: false })
  }, [])

  const onEquipmentsRealtime = useCallback(value => {
    dispatch({ type: 'socket/setEquipmentsRealtime', payload: value })
  }, [])

  const onKafkaPing = useCallback(value => {
    dispatch({ type: 'socket/setKafkaPing', payload: value })
  }, [])

  const onEquipmentsLoadTerminalIndices = useCallback(value => {
    dispatch({ type: 'socket/setEquipmentsLoadTerminalIndices', payload: value })
  }, [])

  const onEquipmentsLoadTerminalStates = useCallback(value => {
    dispatch({ type: 'socket/setEquipmentsLoadTerminalStates', payload: value })
  }, [])


  useEffect(() => {
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on('EQUIPMENTS', onEquipmentsRealtime)
    socket.on('LOAD_TERMINAL_INDICES', onEquipmentsLoadTerminalIndices)
    socket.on('LOAD_TERMINAL_STATES', onEquipmentsLoadTerminalStates)
    socket.on('KAFKA_PING', onKafkaPing)
    socket.connect()

    return () => {
      socket.removeListener('connect', onConnect)
      socket.removeListener('disconnect', onDisconnect)
      socket.removeListener('EQUIPMENTS', onEquipmentsRealtime)
      socket.removeListener('KAFKA_PING', onKafkaPing)
      socket.disconnect()
    }
  }, [])

  return children
}

export default SocketWrapper
