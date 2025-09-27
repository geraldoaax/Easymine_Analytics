import { createContext, useState } from 'react'
import { Form, notification } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'

import { getOperationalIndexData, getEquipmentsData } from '../services/api'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'

export const EquipmentContext = createContext()

const emptyData = {
  filterOptions: {
    fleet: [],
    shift: [],
  },
  transport: {},
  cargo: {},
  infra: {},
}

const MovementsProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [shiftFilterData, setShiftFilterData] = useState([])
  const [transportData, setTransportData] = useState({})
  const [cargoData, setCargoData] = useState({})
  const [infraData, setInfraData] = useState({})
  const [filtersForm] = Form.useForm()

  const Search = async ({ dateStart, dateEnd, shiftID = -1 }) => {
    setLoading(true)
    try {
      const resultOperationalIndex = await getOperationalIndexData({
        dateStart,
        dateEnd,
        shiftID,
      })
      if (
        !resultOperationalIndex ||
        !resultOperationalIndex.transport ||
        !resultOperationalIndex.cargo ||
        !resultOperationalIndex.infra ||
        !resultOperationalIndex.filterOptions
      ) {
        resetData()
        return
      }
      const resultEquipments = await getEquipmentsData({
        dateStart,
        dateEnd,
        shiftID,
      })
      if (
        !resultEquipments ||
        !resultEquipments.transport ||
        !resultEquipments.cargo
      ) {
        resetData()
        return
      }

      if (shiftID === -1) {
        setShiftFilterData(resultOperationalIndex.filterOptions.shift)
      }
      setTransportData({
        operationalIndex: resultOperationalIndex.transport.operationalIndices,
        timeCategories: resultOperationalIndex.transport.timeCategories,
        causesOfDelay: resultOperationalIndex.transport.causesOfDelay,
        averageTimeAndSpeed: resultEquipments.transport.averageTimeAndSpeed,
        cyclesBySpecification: resultEquipments.transport.cyclesBySpecification,
        avgDmtByMaterial: resultEquipments.transport.avgDmtByMaterial,
        tonsByMaterial: resultEquipments.transport.tonsByMaterial,
        tripsByEquipments: resultEquipments.transport.tripsByEquipments,
        tonsByEquipments: resultEquipments.transport.tonsByEquipments,
      })
      setCargoData({
        operationalIndex: resultOperationalIndex.cargo.operationalIndices,
        timeCategories: resultOperationalIndex.cargo.timeCategories,
        causesOfDelay: resultOperationalIndex.cargo.causesOfDelay,
        tripsAndMass: resultEquipments.cargo.tripsAndMass,
        equipments: resultEquipments.cargo.equipments,
        loadingQueuePerShift: resultEquipments.cargo.loadingQueuePerShift,
        tonsBySpecificationMaterial:
          resultEquipments.cargo.tonsBySpecificationMaterial,
        productivity: resultEquipments.cargo.productivity,
        effectiveProductivity: resultEquipments.cargo.effectiveProductivity,
      })
      setInfraData({
        operationalIndex: resultOperationalIndex.infra.operationalIndices,
        timeCategories: resultOperationalIndex.infra.timeCategories,
        causesOfDelay: resultOperationalIndex.infra.causesOfDelay,
      })
    } catch (error) {
      resetData()
      notification.error({
        description: formatMessage({
          id: 'dashboard.filter.submit.error',
        }),
      })
    } finally {
      setLoading(false)
    }
  }

  const resetData = () => {
    setTransportData(prev => (!prev ? null : emptyData.transport))
    setCargoData(prev => (!prev ? null : emptyData.cargo))
    setInfraData(prev => (!prev ? null : emptyData.infra))
  }

  const formatDate = date => {
    return moment(String(date).replace('Z', '')).format(getDefaultDateFormat())
  }

  return (
    <EquipmentContext.Provider
      value={{
        loading,
        Search,
        resetData,
        shiftFilterData,
        transportData,
        cargoData,
        infraData,
        filtersForm,
        formatDate,
      }}
    >
      {children}
    </EquipmentContext.Provider>
  )
}

export default MovementsProvider
