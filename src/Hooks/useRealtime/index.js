import { useState, useEffect } from 'react'
import { useSelector } from 'dva'
import { TRealtime } from '@/types/Realtime'

/**
 * @param {((item:TRealtime)=>TRealtime)|undefined} onMap
 * @param {((item:TRealtime)=>boolean)|undefined} onFilter
 * @returns {TRealtime[]}
 */
export const useRealtime = (onMap, onFilter) => {
  const equipmentsRealtime = useSelector(
    state => state.socket.equipmentsRealtime
  )

  const [equipments, setEquipments] = useState([])

  useEffect(() => {
    if (_.isArray(equipmentsRealtime)) {
      const mappedEquipments = equipmentsRealtime
        .map(equipment => (onMap ? onMap(equipment) : equipment))
        .filter(equipment => (onFilter ? onFilter(equipment) : true))

      if (_.isEqual(mappedEquipments, equipments)) {
        return
      }

      setEquipments(mappedEquipments)
    }
  }, [equipmentsRealtime, onMap, onFilter])

  return equipments
}
