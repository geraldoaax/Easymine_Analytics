import { useMemo } from 'react'
import { useSelector } from 'dva'

/**
 *
 * @param {number} equipmentId id do equipamento
 * @returns {string} versão do equipamento
 */
export const useEquipamentVersion = equipmentId => {
  const equipment = useSelector(state =>
    state.socket.equipmentsRealtime.find(
      item => item.EquipamentoID === equipmentId
    )
  )

  const version = useMemo(() => {
    return equipment?.Versao || ''
  }, [equipment])

  return version
}

