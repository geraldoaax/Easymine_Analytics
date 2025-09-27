import socketIOClient from 'socket.io-client'
import { getCookies } from '@/utils/cookies'

const socket = socketIOClient(getCookies('apiUrlRealtime'), {
  autoConnect: false,
})

export default socket
