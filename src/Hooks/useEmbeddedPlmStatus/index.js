import { useMemo } from 'react'
import { formatMessage } from 'umi'
import { useSelector } from 'dva'

/**
 *
 * @param {number} equipmentId id do equipamento
 * @returns {{isPlmActive:boolean, isPlmOn:boolean, description:string }} [plmAtivo, plmLigado,description] status plm do equipamento
 */
export const useEmbeddedPlmStatus = equipmentId => {
  const equipment = useSelector(state =>
    state.socket.equipmentsRealtime.find(
      item => item.EquipamentoID === equipmentId
    )
  )

  const status = useMemo(() => {
    const isPlmActive = equipment?.PlmAtivo || false
    const isPlmOn = equipment?.PlmLigado || false

    const descriptionId = isPlmActive
      ? isPlmOn
        ? 'plm.status.on'
        : 'plm.status.off'
      : 'plm.status.inactive'

    const description = formatMessage({ id: descriptionId })

    return { isPlmActive, isPlmOn, description }
  }, [equipment])

  return status
}
