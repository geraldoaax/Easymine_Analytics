import { useSelector } from 'dva'

const selector = equipmentId => state =>
  _.get(state, 'socket.equipmentsRealtime', []).find(item => {
    return item.EquipamentoID === equipmentId
  })?.AceitoEmbarcado || false

export const useEmbeddedOperationAccepted = equipmentId =>
  useSelector(selector(equipmentId))
